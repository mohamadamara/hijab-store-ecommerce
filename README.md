# Hijab Store (Vite + React + Firebase + PayPal)

This project uses:
- **Frontend:** Vite + React + TypeScript
- **Backend:** Firebase Cloud Functions (TypeScript)
- **Database/Auth:** Firestore + Firebase Auth
- **Payments:** PayPal (server-side order create/capture)

---

## 1) Environment Variables

### Frontend (`.env` at project root)

Create a root `.env` file:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id_optional
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
```

> Vite only exposes variables prefixed with `VITE_` to the frontend.

### Backend (`functions/.env` for local emulation/development)

Create `functions/.env`:

```env
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret
PAYPAL_ENV=sandbox
```

For production, use Firebase runtime config/secrets (recommended) instead of plain `.env` files.

---

## 2) `.env.example` Templates

Keep only placeholder examples in git:
- `.env.example` (frontend placeholders)
- `functions/.env.example` (backend placeholders)

Never commit real secret values.

---

## 3) Git Security

`.gitignore` is configured to ignore:
- root env files (`.env`, `.env.local`, etc.)
- functions env files (`functions/.env`, `functions/.env.local`, etc.)

and to allow only:
- `!.env.example`
- `!functions/.env.example`

If secrets were committed in old history, rotate keys immediately and rewrite git history before continuing.

---

## 4) Local Development

### Install dependencies
```bash
npm install
npm --prefix functions install
```

### Run frontend
```bash
npm run dev
```

### Build checks
```bash
npm run lint
npm run build
npm --prefix functions run build
```

---

## 5) Deploy Guidance

### Firestore Rules
Deploy rules:
```bash
firebase deploy --only firestore:rules
```

### Functions
Deploy functions:
```bash
firebase deploy --only functions
```

Use Firebase Secret Manager / secure runtime env injection in production for:
- `PAYPAL_CLIENT_ID`
- `PAYPAL_CLIENT_SECRET`
- `PAYPAL_ENV`

---

## 6) Security Notes Implemented

- Firebase frontend config now comes from `import.meta.env` (no hardcoded config in source).
- PayPal client ID in frontend uses `import.meta.env.VITE_PAYPAL_CLIENT_ID`.
- Cloud Functions read PayPal secrets from server env (`process.env`), never from frontend.
- Firestore rules prevent client-side order status mutation (`update/delete` blocked for orders).
- Capture flow validates ownership, order state, amount, and currency server-side.

---

## 7) Manual Verification Checklist

1. Confirm checkout can create PayPal order and capture successfully.
2. Confirm unauthenticated callable requests are rejected.
3. Confirm users cannot access/modify other users’ orders.
4. Confirm client cannot write `paid` status directly to orders.
5. Confirm builds pass after setting env values.

