import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { auth } from '../firebase';
import { useAuth } from '../AuthContext';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { CheckCircle2, Truck, Lock } from 'lucide-react';

const FUNCTIONS_BASE =
  import.meta.env.VITE_FUNCTIONS_BASE_URL ||
  'https://us-central1-hijap-store.cloudfunctions.net';

export const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderContext, setOrderContext] = useState<{ firebaseOrderId: string; paypalOrderId: string } | null>(null);
  const [checkoutError, setCheckoutError] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    country: 'United Kingdom',
    postalCode: '',
    phone: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    // Reset stale order context when the user edits the form after a PayPal order was started
    if (orderContext) setOrderContext(null);
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isFormValid = useMemo(() => Boolean(
    formData.firstName.trim() &&
    formData.lastName.trim() &&
    formData.email.trim() &&
    formData.address.trim() &&
    formData.city.trim() &&
    formData.postalCode.trim() &&
    formData.phone.trim()
  ), [formData]);

  const getFriendlyError = (error: unknown, fallback: string) => {
    const raw =
      (error as { message?: string })?.message ||
      (error as { details?: { message?: string } })?.details?.message ||
      fallback;
    const msg = String(raw).toLowerCase();
    if (msg.includes('cors')) return 'Could not reach the payment server. Please try again in a moment.';
    if (msg.includes('network')) return 'Network issue — check your connection and try again.';
    if (msg.includes('timeout')) return 'The request timed out. Please try again.';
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
                      <p className="text-sm font-light text-primary">${(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-4 mb-10 pt-10 border-t border-primary/20">
                <div className="flex justify-between text-sm tracking-widest text-muted">
                  <span>Subtotal</span>
                  <span>${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm tracking-widest text-muted">
                  <span>Standard Shipping</span>
                  <span className="text-primary font-medium tracking-normal italic uppercase text-[9px]">Complimentary</span>
                </div>
                <div className="flex justify-between font-display text-3xl pt-8 border-t border-primary/20">
                  <span>Payable</span>
                  <span className="text-primary">${cartTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* ── Payment section ── */}
              <div className="space-y-4">

                {/* Form-completion hint */}
                {!isFormValid && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
                    <Lock size={14} className="text-amber-600 mt-0.5 shrink-0" />
                    <p className="text-[10px] uppercase tracking-widest text-amber-700 leading-relaxed">
                      Fill in your contact &amp; shipping details above to unlock payment.
                    </p>
                  </div>
                )}

                {/* Optional: signed-in badge — purely informational, never blocks */}
                {user && (
                  <p className="text-[10px] text-muted text-center">
                    Signed in as <span className="font-medium text-primary">{user.email}</span>
                  </p>
                )}

                {/* PayPal buttons — always rendered, disabled until form is valid.
                    Re-keyed on validity transition so the SDK re-initialises cleanly. */}
                <div
                  className={`transition-opacity duration-300 ${isFormValid ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}
                  aria-disabled={!isFormValid}
                >
                  <PayPalScriptProvider
                    options={{
                      clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || '',
                      currency: 'USD',
                      intent: 'capture',
                    }}
                  >
                    {!import.meta.env.VITE_PAYPAL_CLIENT_ID && (
                      <p className="text-xs text-red-700 border border-red-200 bg-red-50 p-3 rounded-lg mb-3">
                        Missing VITE_PAYPAL_CLIENT_ID — restart the dev server after adding it to .env.
                      </p>
                    )}

                    <PayPalButtons
                      key={isFormValid ? 'form-ready' : 'form-incomplete'}
                      style={{ layout: 'vertical', shape: 'pill' }}
                      disabled={isSubmitting || !isFormValid || !cart.length}
                      createOrder={async () => {
                        try {
                          setCheckoutError('');
                          setIsSubmitting(true);

                          const response = await fetch(`${FUNCTIONS_BASE}/createPayPalOrder`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              items: cart.map(item => ({
                                productId: item.id,
                                quantity: item.quantity,
                              })),
                              // Pass uid if logged in — backend accepts null for guest orders
                              uid: auth.currentUser?.uid ?? null,
                              customerInfo: {
                                name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
                                email: formData.email.trim(),
                                phone: formData.phone.trim(),
                                address: `${formData.address.trim()}, ${formData.city.trim()}, ${formData.postalCode.trim()}, ${formData.country.trim()}`,
                              },
                            }),
                          });

                          if (!response.ok) {
                            const err = await response.json().catch(() => ({})) as { error?: string };
                            throw new Error(err.error || 'Failed to create order. Please try again.');
                          }

                          const data = await response.json() as { firebaseOrderId: string; paypalOrderId: string };
                          setOrderContext(data);
                          return data.paypalOrderId;
                        } catch (error) {
                          setCheckoutError(getFriendlyError(error, 'Unable to start PayPal checkout.'));
                          throw error;
                        } finally {
                          setIsSubmitting(false);
                        }
                      }}
                      onApprove={async () => {
                        try {
                          setCheckoutError('');
                          setIsSubmitting(true);

                          if (!orderContext) {
                            throw new Error('Order context missing — please refresh and try again.');
                          }

                          const response = await fetch(`${FUNCTIONS_BASE}/capturePayPalOrder`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              firebaseOrderId: orderContext.firebaseOrderId,
                              paypalOrderId: orderContext.paypalOrderId,
                            }),
                          });

                          if (!response.ok) {
                            const err = await response.json().catch(() => ({})) as { error?: string };
                            throw new Error(err.error || 'Payment capture failed. Please contact support.');
                          }

                          clearCart();
                          navigate('/confirmation', {
                            state: { orderId: orderContext.firebaseOrderId, method: 'paypal' },
                          });
                        } catch (error) {
                          setCheckoutError(getFriendlyError(error, 'Payment capture failed.'));
                        } finally {
                          setIsSubmitting(false);
                        }
                      }}
                      onError={(error) => {
                        setCheckoutError(getFriendlyError(error, 'A PayPal error occurred. Please try again.'));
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
                  <span className="text-[9px] uppercase tracking-widest text-muted">Secure Server-Verified Payment</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
