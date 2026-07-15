import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { auth, db } from '../firebase';
import { useAuth } from '../AuthContext';
import { signInAnonymously } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { CheckCircle2, Truck, Lock } from 'lucide-react';
import { SHIPPING_FEE } from '../constants.tsx';

// ─── Email config ────────────────────────────────────────────────────────────
// VITE_RESEND_API_KEY will be visible in the compiled JS bundle.
// Create a Resend key with send-only permissions (no domain / key management)
// to limit blast radius if it is ever extracted from the bundle.
const RESEND_KEY  = import.meta.env.VITE_RESEND_API_KEY  || '';
const OWNER_EMAIL = import.meta.env.VITE_OWNER_EMAIL      || '';
const EMAIL_FROM  = import.meta.env.VITE_EMAIL_FROM       || 'onboarding@resend.dev';

interface OrderEmailPayload {
  firebaseOrderId: string;
  paypalOrderId:   string;
  paypalCaptureId: string;
  subtotal:        number;
  total:           number;
  customerInfo: {
    firstName:  string;
    lastName:   string;
    email:      string;
    phone:      string;
    address:    string;
    city:       string;
    postalCode: string;
    country:    string;
  };
  items: Array<{
    name:      string;
    color:     string;
    quantity:  number;
    unitPrice: number;
    lineTotal: number;
  }>;
}

// Fire-and-forget — never throws; a failed email never blocks order confirmation.
async function sendOwnerNotification(order: OrderEmailPayload): Promise<void> {
  if (!RESEND_KEY || !OWNER_EMAIL) {
    console.warn('[Email] VITE_RESEND_API_KEY or VITE_OWNER_EMAIL not set — skipping notification.');
    return;
  }

  const rows = order.items
    .map(
      item => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #f0e6ee;">${item.name}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #f0e6ee;text-align:center;">${item.color}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #f0e6ee;text-align:center;">${item.quantity}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #f0e6ee;text-align:right;">€${item.unitPrice.toFixed(2)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #f0e6ee;text-align:right;">€${item.lineTotal.toFixed(2)}</td>
      </tr>`
    )
    .join('');

  const html = `
<div style="font-family:Georgia,serif;max-width:620px;margin:0 auto;color:#2c1a1a;">
  <h2 style="color:#8B4B6B;border-bottom:2px solid #f0e6ee;padding-bottom:12px;">
    New Order — Manual PayPal Verification Required
  </h2>

  <div style="background:#fff8fb;border:1px solid #f0d0df;border-radius:8px;padding:16px;margin-bottom:20px;">
    <h3 style="margin:0 0 8px;color:#8B4B6B;">PayPal References</h3>
    <p style="margin:4px 0;"><strong>Order ID:</strong> ${order.paypalOrderId}</p>
    <p style="margin:4px 0;"><strong>Capture/Transaction ID:</strong> ${order.paypalCaptureId}</p>
    <p style="margin:4px 0;"><strong>Firebase Order ID:</strong> ${order.firebaseOrderId}</p>
    <p style="margin:10px 0 0;color:#c0392b;font-weight:bold;">
      ⚠️ Search the Order ID or Capture ID in your PayPal dashboard and confirm the amount
      matches <strong>€${order.total.toFixed(2)}</strong> before fulfilling this order.
    </p>
  </div>

  <h3 style="color:#8B4B6B;">Customer Details</h3>
  <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
    <tr><td style="padding:4px 8px;color:#666;width:130px;">Name</td><td style="padding:4px 8px;font-weight:bold;">${order.customerInfo.firstName} ${order.customerInfo.lastName}</td></tr>
    <tr><td style="padding:4px 8px;color:#666;">Email</td><td style="padding:4px 8px;"><a href="mailto:${order.customerInfo.email}">${order.customerInfo.email}</a></td></tr>
    <tr><td style="padding:4px 8px;color:#666;">Phone</td><td style="padding:4px 8px;"><a href="tel:${order.customerInfo.phone}">${order.customerInfo.phone}</a></td></tr>
  </table>

  <h3 style="color:#8B4B6B;">📦 Shipping Address</h3>
  <div style="background:#f8f6f2;border:1px solid #e5ddd0;border-radius:8px;padding:16px;margin-bottom:20px;line-height:1.7;">
    <strong>${order.customerInfo.firstName} ${order.customerInfo.lastName}</strong><br/>
    ${order.customerInfo.address}<br/>
    ${order.customerInfo.postalCode} ${order.customerInfo.city}<br/>
    ${order.customerInfo.country}
  </div>

  <h3 style="color:#8B4B6B;">Order Breakdown</h3>
  <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
    <thead>
      <tr style="background:#f0e6ee;">
        <th style="padding:8px 12px;text-align:left;">Item</th>
        <th style="padding:8px 12px;text-align:center;">Color</th>
        <th style="padding:8px 12px;text-align:center;">Qty</th>
        <th style="padding:8px 12px;text-align:right;">Unit</th>
        <th style="padding:8px 12px;text-align:right;">Subtotal</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
    <tfoot>
      <tr>
        <td colspan="4" style="padding:8px 12px;text-align:right;color:#666;">Subtotal:</td>
        <td style="padding:8px 12px;text-align:right;">€${order.subtotal.toFixed(2)}</td>
      </tr>
      <tr>
        <td colspan="4" style="padding:8px 12px;text-align:right;color:#666;">Shipping:</td>
        <td style="padding:8px 12px;text-align:right;">€${(order.total - order.subtotal).toFixed(2)}</td>
      </tr>
      <tr>
        <td colspan="4" style="padding:12px;text-align:right;font-weight:bold;font-size:18px;color:#8B4B6B;">Total Paid:</td>
        <td style="padding:12px;text-align:right;font-weight:bold;font-size:18px;color:#8B4B6B;">€${order.total.toFixed(2)}</td>
      </tr>
    </tfoot>
  </table>

  <div style="text-align:center;margin:24px 0;">
    <a href="${window.location.origin}/admin"
       style="display:inline-block;background:#8B4B6B;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-weight:bold;font-size:15px;">
      Manage Order in Admin Panel →
    </a>
  </div>

  <p style="color:#999;font-size:11px;">
    This order is saved as <em>pending_verification</em> in Firebase.
    After confirming payment in PayPal, click the button above, sign in with admin@example.com,
    and press <strong>Mark as Paid</strong> before shipping.
  </p>
</div>`;

  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from:    EMAIL_FROM,
        to:      OWNER_EMAIL,
        subject: `New Order €${order.total.toFixed(2)} — ${order.customerInfo.name} [verify before shipping]`,
        html,
      }),
    });
    if (!resp.ok) {
      const txt = await resp.text().catch(() => '');
      console.error('[Email] Resend API error:', resp.status, txt);
    }
  } catch (err) {
    console.error('[Email] Failed to send owner notification:', err);
  }
}

// ─── Component ───────────────────────────────────────────────────────────────

export const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const orderTotal = cartTotal + SHIPPING_FEE;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutError, setCheckoutError]  = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName:  '',
    email:     '',
    address:   '',
    city:      '',
    country:   'United Kingdom',
    postalCode:'',
    phone:     '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isFormValid = useMemo(() => Boolean(
    formData.firstName.trim() &&
    formData.lastName.trim()  &&
    formData.email.trim()     &&
    formData.address.trim()   &&
    formData.city.trim()      &&
    formData.postalCode.trim()&&
    formData.phone.trim()
  ), [formData]);

  const getFriendlyError = (error: unknown, fallback: string) => {
    const raw = (error as { message?: string })?.message || fallback;
    const msg = String(raw).toLowerCase();
    if (msg.includes('network') || msg.includes('failed to fetch'))
      return 'Network issue — check your connection and try again.';
    return String(raw || fallback);
  };

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h2 className="text-3xl font-display mb-6">Bag is empty</h2>
        <Link to="/products" className="text-primary underline">Back to shop</Link>
      </div>
    );
  }

  // Structured customer details — stored in Firestore and shown in the order email
  const customerDetails = {
    firstName:  formData.firstName.trim(),
    lastName:   formData.lastName.trim(),
    name:       `${formData.firstName.trim()} ${formData.lastName.trim()}`,
    email:      formData.email.trim(),
    phone:      formData.phone.trim(),
    address:    formData.address.trim(),
    city:       formData.city.trim(),
    postalCode: formData.postalCode.trim(),
    country:    formData.country.trim(),
  };

  return (
    <div className="pt-32 pb-24 bg-gradient-to-b from-secondary via-rose-light/10 to-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-display italic text-primary">Finalize Your Order</h1>
          <p className="text-accent mt-4 font-light tracking-widest text-[10px] uppercase">Secure Elegant Checkout</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">

          {/* ── Left: Form ── */}
          <div className="space-y-16">

            {/* Contact */}
            <section>
              <h2 className="text-xl font-display uppercase tracking-widest mb-10 border-b border-primary/20 pb-4 text-primary">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    placeholder="+44 7000 000000"
                    autoComplete="tel"
                  />
                </div>
              </div>
            </section>

            {/* Shipping */}
            <section>
              <h2 className="text-xl font-display uppercase tracking-widest mb-10 border-b border-primary/20 pb-4 text-primary">
                Shipping Destination
              </h2>
              <div className="grid grid-cols-2 gap-8">
                <div className="col-span-1">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">First Name</label>
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    autoComplete="given-name"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Last Name</label>
                  <input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    autoComplete="family-name"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Address</label>
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    autoComplete="street-address"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">City</label>
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    autoComplete="address-level2"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Postal Code</label>
                  <input
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    autoComplete="postal-code"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Country</label>
                  <input
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    autoComplete="country-name"
                  />
                </div>
              </div>
            </section>

          </div>

          {/* ── Right: Summary + Payment ── */}
          <div>
            <div className="bg-white/95 border border-primary/15 p-10 lg:sticky lg:top-32 shadow-sm rounded-2xl">

              <h2 className="text-xl font-display uppercase tracking-widest mb-10 border-b border-primary/20 pb-4 text-primary">
                Order Review
              </h2>

              {/* Cart items */}
              <div className="max-h-72 overflow-y-auto pr-4 mb-10 space-y-8 scrollbar-thin">
                {cart.map(item => (
                  <div key={`${item.id}-${item.selectedColor.name}`} className="flex gap-6">
                    <div className="w-16 h-20 shrink-0 border border-rose-light/5">
                      <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-[10px] uppercase tracking-widest font-bold text-accent mb-1">{item.name}</p>
                      <p className="text-[9px] text-muted italic mb-2">{item.selectedColor.name} × {item.quantity}</p>
                      <p className="text-sm font-light text-primary">€{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-4 mb-10 pt-10 border-t border-primary/20">
                <div className="flex justify-between text-sm tracking-widest text-muted">
                  <span>Subtotal</span>
                  <span>€{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm tracking-widest text-muted">
                  <span>Standard Shipping (Germany)</span>
                  <span>€{SHIPPING_FEE.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-display text-3xl pt-8 border-t border-primary/20">
                  <span>Payable</span>
                  <span className="text-primary">€{orderTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* ── Payment ── */}
              <div className="space-y-4">

                {!isFormValid && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
                    <Lock size={14} className="text-amber-600 mt-0.5 shrink-0" />
                    <p className="text-[10px] uppercase tracking-widest text-amber-700 leading-relaxed">
                      Fill in your contact &amp; shipping details above to unlock payment.
                    </p>
                  </div>
                )}

                {user && (
                  <p className="text-[10px] text-muted text-center">
                    Signed in as <span className="font-medium text-primary">{user.email}</span>
                  </p>
                )}

                {/* PayPal buttons fade in once the form is valid.
                    Re-keyed on validity change so the SDK re-initialises cleanly. */}
                <div
                  className={`transition-opacity duration-300 ${isFormValid ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}
                  aria-disabled={!isFormValid}
                >
                  <PayPalScriptProvider
                    options={{
                      clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || '',
                      currency: 'EUR',
                      intent:   'capture',
                    }}
                  >
                    {!import.meta.env.VITE_PAYPAL_CLIENT_ID && (
                      <p className="text-xs text-red-700 border border-red-200 bg-red-50 p-3 rounded-lg mb-3">
                        Missing VITE_PAYPAL_CLIENT_ID — add it to .env and restart the dev server.
                      </p>
                    )}

                    <PayPalButtons
                      key={isFormValid ? 'ready' : 'locked'}
                      style={{ layout: 'vertical', shape: 'pill' }}
                      disabled={isSubmitting || !isFormValid || !cart.length}

                      // ── Step 1: open PayPal checkout with the cart total ──────
                      createOrder={async (_data, actions) => {
                        setCheckoutError('');
                        const paypalOrderId = await actions.order.create({
                          intent: 'CAPTURE',
                          purchase_units: [{
                            amount: {
                              currency_code: 'EUR',
                              value: orderTotal.toFixed(2),
                            },
                          }],
                        });
                        return paypalOrderId;
                      }}

                      // ── Step 2: customer approved — capture, save, notify ─────
                      onApprove={async (_data, actions) => {
                        try {
                          setCheckoutError('');
                          setIsSubmitting(true);

                          // Capture the payment through PayPal's client SDK
                          const captureData = await actions.order!.capture();
                          const paypalOrderId   = String(captureData?.id || '').trim();
                          const paypalCaptureId = String(
                            captureData?.purchase_units?.[0]?.payments?.captures?.[0]?.id || ''
                          ).trim();

                          // Ensure every guest has a Firebase uid before writing to Firestore.
                          // signInAnonymously is a no-op if the user is already authenticated.
                          if (!auth.currentUser) {
                            await signInAnonymously(auth);
                          }
                          const uid = auth.currentUser!.uid;

                          // Build the cart snapshot for Firestore + email
                          const orderItems = cart.map(item => ({
                            productId: item.id,
                            name:      item.name,
                            color:     item.selectedColor?.name || '-',
                            quantity:  item.quantity,
                            unitPrice: item.price,
                            lineTotal: item.price * item.quantity,
                          }));

                          // Persist the order — status is locked to 'pending_verification'
                          // by Firestore rules; only an admin can advance it to 'paid'.
                          const orderRef = await addDoc(collection(db, 'orders'), {
                            userId:        uid,
                            items:         orderItems,
                            subtotal:      cartTotal,
                            shippingFee:   SHIPPING_FEE,
                            total:         orderTotal,
                            status:        'pending_verification',
                            paymentMethod: 'paypal',
                            customerInfo: customerDetails,
                            paypalOrderId,
                            paypalCaptureId,
                            paypalTransactionId: paypalCaptureId,
                            createdAt: serverTimestamp(),
                            updatedAt: serverTimestamp(),
                          });

                          // Send owner notification — fire-and-forget, never blocks the user
                          void sendOwnerNotification({
                            firebaseOrderId: orderRef.id,
                            paypalOrderId,
                            paypalCaptureId,
                            subtotal: cartTotal,
                            total: orderTotal,
                            customerInfo: customerDetails,
                            items: orderItems,
                          });

                          clearCart();
                          navigate('/confirmation', {
                            state: { orderId: orderRef.id, method: 'paypal' },
                          });
                        } catch (error) {
                          setCheckoutError(getFriendlyError(error, 'Payment capture failed. Please contact support.'));
                        } finally {
                          setIsSubmitting(false);
                        }
                      }}

                      onError={(err) => {
                        setCheckoutError(getFriendlyError(err, 'A PayPal error occurred. Please try again.'));
                      }}

                      onClick={() => setCheckoutError('')}
                    />
                  </PayPalScriptProvider>
                </div>

                {checkoutError && (
                  <p className="text-xs text-red-700 border border-red-200 bg-red-50 p-3 rounded-lg">
                    {checkoutError}
                  </p>
                )}
              </div>

              {/* Trust badges */}
              <div className="mt-8 space-y-4 pt-6 bg-gradient-to-r from-secondary/40 to-rose-light/20 p-6 rounded-xl border border-primary/10">
                <div className="flex items-center gap-4">
                  <CheckCircle2 size={14} className="text-green-500 shrink-0" />
                  <span className="text-[9px] uppercase tracking-widest text-muted">Money-back Guarantee</span>
                </div>
                <div className="flex items-center gap-4">
                  <Truck size={14} className="text-accent shrink-0" />
                  <span className="text-[9px] uppercase tracking-widest text-muted">Insured Courier Shipping</span>
                </div>
                <div className="flex items-center gap-4">
                  <Lock size={14} className="text-primary/50 shrink-0" />
                  <span className="text-[9px] uppercase tracking-widest text-muted">PayPal Buyer Protection</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
