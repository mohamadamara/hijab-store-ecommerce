# Firebase Security Specification - Makary Collection

## 1. Data Invariants
- An order must belong to a user and have a valid total matching the items.
- A review must be linked to a product and an authenticated user.
- User roles (admin) can only be set via administrative processes, not by the user themselves.
- Orders are immutable once delivered, except for status updates by admins.
- PII (customer info in orders) must only be accessible by the order owner or admins.

## 2. The "Dirty Dozen" Payloads (Denial Expected)

1. **Self-Promotion**: User tries to create their profile with `role: "admin"`.
2. **Order Hijack**: User tries to read another user's order.
3. **Price Manipulation**: User tries to create an order with `total: 0.01` for a $500 cart.
4. **Product Sabotage**: Unauthorized user tries to update product `inStock` status.
5. **ID Poisoning**: Creating an order with a 2KB junk string as `orderId`.
6. **Review Spoofing**: User tries to post a review as another user (`userId` mismatch).
7. **Negative Rating**: Review with `rating: -5`.
8. **Shadow Update**: Updating an order to add `isRefunded: true` when not permitted.
9. **PII Leak**: Non-admin user tries to list all orders and their customer info.
10. **Timestamp Fraud**: Creating an order with a future `createdAt` date.
11. **System Field Injection**: Adding `aiExtractionNotes` to a product.
12. **Orphaned Review**: Creating a review for a non-existent product ID.

## 3. Test Runner (Draft Logic)
The `firestore.rules.test.ts` will verify these scenarios using the Firebase Rules Emulator.
