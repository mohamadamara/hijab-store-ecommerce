import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { addDoc, collection, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { useAuth } from '../AuthContext';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import { CheckCircle2, ShieldCheck, Truck, ArrowRight } from 'lucide-react';

export const Checkout: React.FC = () => {
  console.log('PayPal Client ID:', import.meta.env.VITE_PAYPAL_CLIENT_ID);
  console.log('PayPal loaded:', !!window.paypal);
  const { cart, cartTotal, clearCart } = useCart();
  const { user, loading, signInWithGoogle } = useAuth();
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
    phone: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateShipping = () => {
    return Boolean(
      formData.firstName.trim() &&
      formData.lastName.trim() &&
      formData.email.trim() &&
      formData.address.trim() &&
      formData.city.trim() &&
      formData.postalCode.trim() &&
      formData.phone.trim()
    );
  };

  const getFriendlyCheckoutError = (error: unknown, fallback: string) => {
    const rawMessage =
      (error as { message?: string })?.message ||
      (error as { details?: { message?: string } })?.details?.message ||
      fallback;

    const normalized = String(rawMessage).toLowerCase();

    if (normalized.includes('cors')) {
      return 'We could not reach the payment server. Please try again in a moment.';
    }
    if (normalized.includes('network')) {
      return 'Network issue detected. Please check your internet connection and try again.';
    }
    if (normalized.includes('timeout')) {
      return 'The request timed out. Please try again.';
    }

    return String(rawMessage || fallback);
  };

  const ensureOrderCreated = async (paypalOrderId?: string) => {
    if (orderContext) return orderContext;
    if (!validateShipping()) {
      throw new Error('Please complete shipping and phone details before payment.');
    }

    if (!auth.currentUser?.uid) {
      throw new Error('Please sign in before checkout.');
    }

    if (!paypalOrderId) {
      throw new Error('Missing PayPal order ID. Please try again.');
    }

    const orderRef = await addDoc(collection(db, 'orders'), {
      userId: auth.currentUser.uid,
      items: cart.map(item => ({
        productId: item.id,
        quantity: item.quantity
      })),
      status: 'pending',
      paymentMethod: 'paypal',
      createdAt: serverTimestamp(),
      total: Number(cartTotal),
      customerInfo: {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        country: formData.country.trim(),
        postalCode: formData.postalCode.trim(),
        phone: formData.phone.trim()
      }
    });

    const data = { firebaseOrderId: orderRef.id, paypalOrderId };
    setOrderContext(data);
    return data;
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
        <div className="mb-16 text-center text-dark">
          <h1 className="text-4xl md:text-5xl font-display italic text-primary">Finalize Your Order</h1>
          <p className="text-accent mt-4 font-light tracking-widest text-[10px] uppercase">Secure Elegant Checkout</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Left Column: Form */}
          <div className="space-y-16">
            {/* Contact Info */}
            <section>
              <h2 className="text-xl font-display uppercase tracking-widest mb-10 border-b border-primary/20 pb-4 text-primary">Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Email Address</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Phone Number</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field w-full"
                    placeholder="+44 7000 000000"
                  />
                </div>
              </div>
            </section>

            {/* Shipping Info */}
            <section>
              <h2 className="text-xl font-display uppercase tracking-widest mb-10 border-b border-primary/20 pb-4 text-primary">Shipping Destination</h2>
              <div className="grid grid-cols-2 gap-8">
                <div className="col-span-1">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">First Name</label>
                  <input required name="firstName" value={formData.firstName} onChange={handleInputChange} className="input-field w-full" />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Last Name</label>
                  <input required name="lastName" value={formData.lastName} onChange={handleInputChange} className="input-field w-full" />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Address</label>
                  <input required name="address" value={formData.address} onChange={handleInputChange} className="input-field w-full" />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">City</label>
                  <input required name="city" value={formData.city} onChange={handleInputChange} className="input-field w-full" />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Postal Code</label>
                  <input required name="postalCode" value={formData.postalCode} onChange={handleInputChange} className="input-field w-full" />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section>
              <h2 className="text-xl font-display uppercase tracking-widest mb-10 border-b border-primary/20 pb-4 text-primary">Payment Method</h2>
              <div className="p-8 border border-primary/20 rounded-xl bg-white/70">
                <p className="text-[10px] uppercase tracking-widest font-bold mb-2">PayPal</p>
                <p className="text-[10px] text-muted italic">Secure checkout powered by PayPal</p>
                {!validateShipping() && (
                  <p className="mt-4 text-[10px] uppercase tracking-widest text-amber-700">
                    Fill shipping details first to enable payment.
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Summary */}
          <div>
            <div className="bg-white/95 border border-primary/15 p-10 lg:sticky lg:top-32 shadow-sm rounded-2xl">
              <h2 className="text-xl font-display uppercase tracking-widest mb-10 border-b border-primary/20 pb-4 text-primary">Order Review</h2>

              <div className="max-h-96 overflow-y-auto pr-4 mb-10 space-y-8 scrollbar-thin">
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

              <div className="space-y-4 mb-10 pt-10 border-t border-primary/20">
                <div className="flex justify-between text-sm tracking-widest text-muted">
                  <span>Subtotal</span>
                  <span>${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm tracking-widest text-muted">
                  <span>Standard Shipping</span>
                  <span className="text-primary font-medium tracking-normal italic uppercase text-[9px]">Complementary</span>
                </div>
                <div className="flex justify-between font-display text-3xl pt-8 border-t border-primary/20">
                  <span>Payable</span>
                  <span className="text-primary">${cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-4">
                {!loading && !user && (
                  <div className="p-6 border border-primary/20 rounded-xl bg-white">
                    <p className="text-sm font-medium text-primary mb-2">
                      One last step - sign in to complete your order
                    </p>
                    <p className="text-xs text-muted mb-4">
                      Please sign in with Google to securely save and complete your PayPal payment.
                    </p>
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          setCheckoutError('');
                          await signInWithGoogle('popup');
                        } catch (error) {
                          const message = getFriendlyCheckoutError(error, 'Google sign-in failed. Please try again.');
                          setCheckoutError(message);
                        }
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-primary/25 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/5 transition"
                    >
                      Sign in with Google
                    </button>
                  </div>
                )}

                {!loading && user && (
                  <div className="p-4 border border-primary/20 rounded-xl bg-white">
                    <p className="text-xs text-muted mb-3">
                      Signed in as <span className="font-medium text-primary">{user.email}</span>
                    </p>
                    <PayPalScriptProvider
                      options={{
                        clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || '',
                        currency: 'USD',
                        intent: 'capture'
                      }}
                    >
                      {!import.meta.env.VITE_PAYPAL_CLIENT_ID && (
                        <p className="text-xs text-red-700 border border-red-200 bg-red-50 p-3 rounded-lg mb-3">
                          Missing VITE_PAYPAL_CLIENT_ID in root .env. Restart dev server after setting it.
                        </p>
                      )}
                      <PayPalButtons
                        style={{ layout: 'vertical', shape: 'pill' }}
                        disabled={isSubmitting || !validateShipping() || !cart.length}
                        createOrder={async (_data, actions) => {
                          try {
                            setCheckoutError('');
                            setIsSubmitting(true);

                            if (!validateShipping()) {
                              throw new Error('Please complete shipping and phone details before payment.');
                            }

                            if (!actions.order) {
                              throw new Error('PayPal order service unavailable. Please refresh and try again.');
                            }

                            const paypalOrderId = await actions.order.create({
                              intent: 'CAPTURE',
                              purchase_units: [
                                {
                                  amount: {
                                    currency_code: 'USD',
                                    value: cartTotal.toFixed(2)
                                  }
                                }
                              ]
                            });

                            await ensureOrderCreated(paypalOrderId);
                            return paypalOrderId;
                          } catch (error) {
                            const message = getFriendlyCheckoutError(error, 'Unable to start PayPal checkout.');
                            setCheckoutError(message);
                            throw error;
                          } finally {
                            setIsSubmitting(false);
                          }
                        }}
                        onApprove={async (_data, actions) => {
                          try {
                            setCheckoutError('');
                            setIsSubmitting(true);

                            if (!actions.order) {
                              throw new Error('PayPal capture service unavailable. Please try again.');
                            }

                            const captureData = await actions.order.capture();
                            const paypalOrderId = String(captureData?.id || orderContext?.paypalOrderId || '').trim();
                            const paypalCaptureId =
                              captureData?.purchase_units?.[0]?.payments?.captures?.[0]?.id || null;

                            const current = orderContext || await ensureOrderCreated(paypalOrderId);

                            await updateDoc(doc(db, 'orders', current.firebaseOrderId), {
                              status: 'paid',
                              paypalOrderId,
                              paypalCaptureId,
                              paypalTransactionId: paypalCaptureId,
                              updatedAt: serverTimestamp()
                            });

                            clearCart();
                            navigate('/confirmation', {
                              state: { orderId: current.firebaseOrderId, method: 'paypal' }
                            });
                          } catch (error) {
                            const message = getFriendlyCheckoutError(error, 'Payment capture failed.');
                            setCheckoutError(message);
                          } finally {
                            setIsSubmitting(false);
                          }
                        }}
                        onError={(error) => {
                          const message = getFriendlyCheckoutError(error, 'PayPal error occurred.');
                          setCheckoutError(message);
                        }}
                        onClick={async () => {
                          try {
                            setCheckoutError('');
                          } catch {
                            // no-op
                          }
                        }}
                      />
                    </PayPalScriptProvider>
                  </div>
                )}

                {checkoutError && (
                  <p className="text-xs text-red-700 border border-red-200 bg-red-50 p-3 rounded-lg">
                    {checkoutError}
                  </p>
                )}
              </div>

              <div className="mt-8 space-y-6 pt-6 bg-gradient-to-r from-secondary/40 to-rose-light/20 p-6 rounded-xl border border-primary/10">
                 <div className="flex items-center space-x-4">
                    <CheckCircle2 size={16} className="text-green-500" />
                    <span className="text-[9px] uppercase tracking-widest text-muted">Money-back Guarantee</span>
                 </div>
                 <div className="flex items-center space-x-4">
                    <Truck size={16} className="text-accent" />
                    <span className="text-[9px] uppercase tracking-widest text-muted">Insured Courier Shipping</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
