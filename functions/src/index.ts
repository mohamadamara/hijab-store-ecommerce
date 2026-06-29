import {setGlobalOptions} from "firebase-functions";
import {onRequest, HttpsError} from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import {initializeApp} from "firebase-admin/app";
import {getFirestore, FieldValue} from "firebase-admin/firestore";

setGlobalOptions({maxInstances: 10});
initializeApp();

const db = getFirestore();

// Origins permitted to call these endpoints.
// The v2 onRequest `cors` option handles OPTIONS preflight automatically —
// no manual cors middleware or OPTIONS check needed.
const ALLOWED_ORIGINS = [
  "https://work-b9fy74tsj-amara1.vercel.app",
  "https://work-kl1nmcts9-amara1.vercel.app",
  "https://work-sigma-cyan.vercel.app",
  "http://localhost:3000",
  "http://localhost:5173",
];

type CartInputItem = {
  productId?: string;
  quantity?: number;
};

type FirestoreProduct = {
  name?: string;
  price?: number;
  inStock?: boolean;
};

const PAYPAL_ENV = process.env.PAYPAL_ENV || "sandbox";
const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET;

function getPayPalBaseUrl() {
  return PAYPAL_ENV === "live" ?
    "https://api-m.paypal.com" :
    "https://api-m.sandbox.paypal.com";
}

function ensurePayPalSecrets() {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
    throw new HttpsError(
      "failed-precondition",
      "Missing PayPal credentials. Set PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET."
    );
  }
}

async function getPayPalAccessToken(): Promise<string> {
  ensurePayPalSecrets();
  const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString("base64");

  const response = await fetch(`${getPayPalBaseUrl()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  if (!response.ok) {
    const text = await response.text();
    logger.error("PayPal token request failed", {status: response.status, text});
    throw new HttpsError("internal", "Failed to authenticate with PayPal.");
  }

  const data = await response.json() as {access_token?: string};
  if (!data.access_token) {
    throw new HttpsError("internal", "PayPal access token missing.");
  }
  return data.access_token;
}

async function calculateTrustedOrder(items: CartInputItem[]) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new HttpsError("invalid-argument", "Cart items are required.");
  }

  const normalized: Array<{productId: string; quantity: number}> = items.map((item) => {
    const productId = String(item.productId || "").trim();
    const quantity = Number(item.quantity || 0);
    if (!productId || !Number.isInteger(quantity) || quantity <= 0) {
      throw new HttpsError(
        "invalid-argument",
        "Each item must include valid productId and positive integer quantity."
      );
    }
    return {productId, quantity};
  });

  const deduped = new Map<string, number>();
  for (const item of normalized) {
    deduped.set(item.productId, (deduped.get(item.productId) || 0) + item.quantity);
  }

  let total = 0;
  const trustedItems: Array<{
    productId: string;
    name: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }> = [];

  for (const [productId, quantity] of deduped.entries()) {
    const productSnap = await db.collection("products").doc(productId).get();
    if (!productSnap.exists) {
      throw new HttpsError("invalid-argument", `Product not found: ${productId}`);
    }

    const product = productSnap.data() as FirestoreProduct;
    if (!product || typeof product.price !== "number" || !Number.isFinite(product.price)) {
      throw new HttpsError(
        "failed-precondition",
        `Product ${productId} is missing valid numeric price in Firestore.`
      );
    }

    if (product.inStock === false) {
      throw new HttpsError("failed-precondition", `Product ${productId} is out of stock.`);
    }

    const unitPrice = Number(product.price);
    const lineTotal = unitPrice * quantity;
    total += lineTotal;

    trustedItems.push({
      productId,
      name: String(product.name || productId),
      unitPrice,
      quantity,
      lineTotal,
    });
  }

  return {
    currency: "USD",
    total: Number(total.toFixed(2)),
    trustedItems,
  };
}

async function createPayPalOrderInternal(data: any) {
  const cartItems = (data?.items || []) as CartInputItem[];
  const customerInfoInput = data?.customerInfo || {};
  // Accept uid from an authenticated session; null for guest orders
  const resolvedUid = String(data?.uid || "").trim() || null;

  const {total, currency, trustedItems} = await calculateTrustedOrder(cartItems);
  const accessToken = await getPayPalAccessToken();

  const paypalResp = await fetch(`${getPayPalBaseUrl()}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [{
        amount: {
          currency_code: currency,
          value: total.toFixed(2),
        },
      }],
    }),
  });

  if (!paypalResp.ok) {
    const text = await paypalResp.text();
    logger.error("PayPal create order failed", {status: paypalResp.status, text});
    throw new HttpsError("internal", "Failed to create PayPal order.");
  }

  const paypalData = await paypalResp.json() as {id?: string; status?: string};
  if (!paypalData.id) {
    throw new HttpsError("internal", "PayPal order ID missing.");
  }

  const orderRef = await db.collection("orders").add({
    userId: resolvedUid,
    items: trustedItems,
    total,
    amount: total,
    currency,
    status: "created",
    customerInfo: {
      name: String(customerInfoInput.name || "").trim() || "Guest",
      email: String(customerInfoInput.email || "").trim() || null,
      phone: String(customerInfoInput.phone || "").trim() || null,
      address: String(customerInfoInput.address || "").trim() || null,
    },
    paypalOrderId: paypalData.id,
    paypalTransactionId: null,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  return {
    firebaseOrderId: orderRef.id,
    paypalOrderId: paypalData.id,
  };
}

async function capturePayPalOrderInternal(data: any) {
  const firebaseOrderId = String(data?.firebaseOrderId || "").trim();
  const paypalOrderId = String(data?.paypalOrderId || "").trim();

  if (!firebaseOrderId || !paypalOrderId) {
    throw new HttpsError("invalid-argument", "firebaseOrderId and paypalOrderId are required.");
  }

  const orderRef = db.collection("orders").doc(firebaseOrderId);
  const orderSnap = await orderRef.get();

  if (!orderSnap.exists) {
    throw new HttpsError("not-found", "Order not found.");
  }

  const order = orderSnap.data() as {
    userId: string | null;
    amount: number;
    total?: number;
    currency: string;
    paypalOrderId: string;
    status: string;
    paypalCaptureId?: string | null;
    customerInfo?: {
      name?: string | null;
      email?: string | null;
      phone?: string | null;
      address?: string | null;
    };
  };

  if (order.paypalOrderId !== paypalOrderId) {
    throw new HttpsError("invalid-argument", "PayPal order ID mismatch.");
  }

  // Idempotent: already captured
  if (order.status === "paid" || order.paypalCaptureId) {
    return {
      success: true,
      firebaseOrderId,
      paypalOrderId,
      paypalCaptureId: order.paypalCaptureId || null,
      idempotent: true,
    };
  }

  if (order.status !== "created") {
    throw new HttpsError(
      "failed-precondition",
      `Order is not capturable from status: ${order.status || "unknown"}`
    );
  }

  const accessToken = await getPayPalAccessToken();
  const captureResp = await fetch(
    `${getPayPalBaseUrl()}/v2/checkout/orders/${paypalOrderId}/capture`,
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!captureResp.ok) {
    const text = await captureResp.text();
    logger.error("PayPal capture failed", {status: captureResp.status, text});
    throw new HttpsError("internal", "Failed to capture PayPal order.");
  }

  const captureData = await captureResp.json() as {
    status?: string;
    purchase_units?: Array<{
      payments?: {
        captures?: Array<{
          id?: string;
          amount?: {value?: string; currency_code?: string};
        }>;
      };
    }>;
  };

  const captureStatus = captureData.status;
  const capture = captureData.purchase_units?.[0]?.payments?.captures?.[0];
  const paidValue = Number(capture?.amount?.value || 0);
  const paidCurrency = String(capture?.amount?.currency_code || "");

  if (captureStatus !== "COMPLETED") {
    throw new HttpsError(
      "failed-precondition",
      `PayPal capture not completed: ${captureStatus || "unknown"}`
    );
  }

  const trustedAmount = Number((order.total ?? order.amount).toFixed(2));
  if (trustedAmount !== Number(paidValue.toFixed(2))) {
    throw new HttpsError("failed-precondition", "Paid amount does not match order amount.");
  }

  if ((order.currency || "").toUpperCase() !== paidCurrency.toUpperCase()) {
    throw new HttpsError("failed-precondition", "Paid currency does not match order currency.");
  }

  const payerName =
    ((captureData as any)?.payer?.name?.given_name &&
      (captureData as any)?.payer?.name?.surname) ?
      `${(captureData as any).payer.name.given_name} ${(captureData as any).payer.name.surname}`.trim() :
      String((captureData as any)?.payer?.name?.given_name || order.customerInfo?.name || "Guest");
  const payerEmail = String(
    (captureData as any)?.payer?.email_address || order.customerInfo?.email || ""
  );

  await orderRef.update({
    status: "paid",
    total: order.total ?? order.amount,
    amount: order.total ?? order.amount,
    customerInfo: {
      name: payerName || "Guest",
      email: payerEmail || null,
      phone: order.customerInfo?.phone || null,
      address: order.customerInfo?.address || null,
    },
    paypalCaptureId: capture?.id || null,
    paypalTransactionId: capture?.id || null,
    paypalCaptureData: captureData,
    updatedAt: FieldValue.serverTimestamp(),
  });

  return {
    success: true,
    firebaseOrderId,
    paypalOrderId,
    paypalCaptureId: capture?.id || null,
  };
}

function sendHttpError(res: any, error: unknown) {
  if (error instanceof HttpsError) {
    res.status(400).json({error: error.message, code: error.code});
    return;
  }
  const message = error instanceof Error ? error.message : "Unexpected server error.";
  res.status(500).json({error: message});
}

// v2 onRequest with built-in cors handles OPTIONS preflight automatically.
// No manual cors middleware, no manual OPTIONS check needed.
export const createPayPalOrder = onRequest(
  {cors: ALLOWED_ORIGINS},
  async (req, res) => {
    if (req.method !== "POST") {
      res.status(405).json({error: "Method Not Allowed"});
      return;
    }
    try {
      const result = await createPayPalOrderInternal(req.body || {});
      res.status(200).json(result);
    } catch (error) {
      sendHttpError(res, error);
    }
  }
);

export const capturePayPalOrder = onRequest(
  {cors: ALLOWED_ORIGINS},
  async (req, res) => {
    if (req.method !== "POST") {
      res.status(405).json({error: "Method Not Allowed"});
      return;
    }
    try {
      const result = await capturePayPalOrderInternal(req.body || {});
      res.status(200).json(result);
    } catch (error) {
      sendHttpError(res, error);
    }
  }
);
