# Makary Collection — TODO / Checklist

## ✅ Done
- [x] Update all price displays from USD ($) to EUR (€) across the site
- [x] Secure checkout flow (client-side PayPal + orders locked to `pending_verification`, only admin can advance status)
- [x] Guest checkout — no login wall, anonymous Firebase auth behind the scenes
- [x] Flat €5 shipping fee (Germany) — charged in PayPal, shown in cart/checkout, stored in order
- [x] Order emails via Resend → admin@example.com (items + colors, shipping address, PayPal IDs, "Manage Order" button)
- [x] Selected color saved with every order item (Firestore + email + admin panel)
- [x] Products: theta (€13.99, White/Black) and shawl (€13.99, 6 colors) added with photos
- [x] Color palettes per hijab type (Jersey / Chiffon / Crepe)
- [x] Admin account switched to admin@example.com (rules + admins doc + env)
- [x] Admin sign-in fixed (explicit popup button instead of silent redirect)
- [x] Admin order workflow buttons: Mark as Paid → Shipped → Delivered
- [x] Admin dashboard shows real stats (revenue, orders, avg value, customers)
- [x] Live PayPal client ID configured, sandbox tested end-to-end
- [x] vercel.json SPA rewrite (fixes 404 on direct links like /product/4 and /admin)

## 🔴 Do next (before real customers)

- [ ] **Redeploy to Vercel** with the vercel.json fix: `npx vercel --prod`
- [ ] **Verify live site after redeploy:**
  - [ ] `work-sigma-cyan.vercel.app/product/4` opens directly (no 404)
  - [ ] `/admin` → Sign in with Google (admin@example.com) → panel opens
  - [ ] If sign-in shows `auth/unauthorized-domain`: add `work-sigma-cyan.vercel.app` in Firebase Console → Authentication → Settings → Authorized domains
- [ ] **One real end-to-end test purchase** on the live site (cheapest item, own PayPal):
  confirmation page → order in admin ("awaiting check") → email arrives → money in PayPal →
  Mark as Paid works → refund yourself from PayPal dashboard
- [ ] **Legal pages (required for selling in Germany — Abmahnung risk):**
  - [ ] Impressum (company name, address, contact, responsible person)
  - [ ] Datenschutzerklärung (privacy policy, GDPR)
  - [ ] Widerrufsbelehrung (14-day right of withdrawal for consumers)
  - [ ] AGB (terms & conditions)
  - [ ] Wire footer links (/privacy, /terms, …) to these pages

## 🟠 Should do soon

- [ ] Fix or remove dead footer/navbar links: /wishlist, /shipping, /returns, /care,
      /products/Bestsellers, "Silk Collection", "Chiffon Series" category links
- [ ] Delete old sandbox test orders from Firestore so dashboard stats start clean
- [ ] Add a catch-all 404 route in the app (unknown URLs currently render a blank page)
- [ ] Cookie/consent banner if any analytics get enabled (GDPR)

## 🟡 Nice to have later

- [ ] Customer order-confirmation email (currently only the owner gets an email;
      needs a verified domain in Resend to send to arbitrary customer addresses)
- [ ] Verify own domain in Resend → send from orders@yourdomain instead of onboarding@resend.dev
- [ ] Make admin Products tab Edit/Delete buttons functional (products currently live in
      src/constants.tsx — code change needed for product edits)
- [ ] Stock quantity tracking (currently only a true/false inStock flag)
- [ ] Real product photo for any product still using placeholder images
- [ ] Rename "shawl" product if a better name is chosen (constants.tsx + Firestore products/5)
- [ ] Code-split the JS bundle (960 kB — Vite warns; dynamic imports would speed first load)
- [ ] Custom domain for the shop instead of work-sigma-cyan.vercel.app
- [ ] Delete unused DRAFT_firestore.rules (still mentions old admin email, has no effect)
