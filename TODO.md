# Makary Collection — TODO / Checklist

_Last updated after live-site verification._

## ✅ Done & verified live (work-sigma-cyan.vercel.app)
- [x] All prices in EUR (€) across the whole site
- [x] Secure checkout (client-side PayPal; orders locked to `pending_verification`, only admin advances status)
- [x] Guest checkout — no login wall (anonymous Firebase auth behind the scenes)
- [x] Flat €5 shipping (Germany) — charged in PayPal, shown in cart + checkout, stored in order
- [x] Order emails via Resend → admin@example.com (items, colors, shipping address, PayPal IDs, "Manage Order" button)
- [x] Selected color saved on every order item (Firestore + email + admin)
- [x] Products theta (€13.99) and shawl (€13.99) added with photos
- [x] Per-type color palettes (Jersey / Chiffon / Crepe)
- [x] Admin account = admin@example.com (rules + admins doc + env)
- [x] Admin sign-in fixed (explicit popup button)
- [x] Admin order buttons: Mark as Paid → Shipped → Delivered
- [x] Admin dashboard shows REAL stats (revenue, orders, avg value, customers) — no more fake numbers
- [x] Live PayPal client ID configured (SDK confirmed loading from www.paypal.com, EUR)
- [x] vercel.json SPA rewrite deployed — direct links (/product/4, /admin, refresh) no longer 404
- [x] Multi-item cart math verified correct

## 🔴 Do next — needs YOUR login (I can't do these)
- [ ] Sign in to `/admin` with admin@example.com → confirm the panel opens
  - [ ] If red error `auth/unauthorized-domain`: Firebase Console → Authentication → Settings → Authorized domains → add `work-sigma-cyan.vercel.app`
- [ ] One REAL test purchase on the live site (own PayPal, cheapest item):
  confirmation page → order shows in admin ("awaiting check") → email arrives → money in PayPal →
  Mark as Paid works → then refund yourself from PayPal dashboard

## 🔴 Legal — required before real customers (Germany / Abmahnung risk)
- [ ] Impressum (company name, address, contact, responsible person)
- [ ] Datenschutzerklärung (privacy policy, GDPR)
- [ ] Widerrufsbelehrung (14-day right of withdrawal)
- [ ] AGB (terms & conditions)
- [ ] Wire footer links (/privacy, /terms, …) to these pages
  _(I can build these with template text — just ask.)_

## 🟠 Should do soon
- [ ] Fix or remove dead links: /wishlist, /shipping, /returns, /care,
      /products/Bestsellers, "Silk Collection", "Chiffon Series"
- [ ] Delete old sandbox test orders from Firestore so dashboard starts clean
- [ ] Add a catch-all 404 route in the app (unknown URLs render blank right now)
- [ ] Commit + push current changes to GitHub (TODO.md, Admin.tsx, Profile.tsx, vercel.json)

## 🟡 Nice to have later
- [ ] Customer order-confirmation email (needs a verified domain in Resend)
- [ ] Verify own domain in Resend → send from orders@yourdomain instead of onboarding@resend.dev
- [ ] Make admin Products tab Edit/Delete buttons functional (products live in src/constants.tsx)
- [ ] Stock quantity tracking (currently just a true/false inStock flag)
- [ ] Rename "shawl" if a better name is chosen (constants.tsx + Firestore products/5)
- [ ] Code-split the JS bundle (960 kB — Vite warns; would speed first load)
- [ ] Custom domain instead of work-sigma-cyan.vercel.app
- [ ] Delete unused DRAFT_firestore.rules (mentions old admin email, no effect)
