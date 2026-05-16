import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { handleFirestoreError, OperationType } from '../firestoreUtils';
import { motion } from 'motion/react';
import { ChevronLeft, CreditCard, Landmark, CheckCircle2, ShieldCheck, Truck, ArrowRight, LogIn } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank_transfer'>('card');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: 'United Kingdom',
    postalCode: '',
    phone: ''
  });

  useEffect(() => {
    if (user && user.displayName) {
      const names = user.displayName.split(' ');
      setFormData(prev => ({
        ...prev,
        firstName: names[0] || '',
        lastName: names.slice(1).join(' ') || ''
      }));
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    const orderData = {
      userId: user.uid,
      items: cart,
      total: cartTotal,
      status: 'pending',
      paymentMethod,
      customerInfo: {
        name: `${formData.firstName} ${formData.lastName}`,
        email: user.email,
        phone: formData.phone,
        address: `${formData.address}, ${formData.city}, ${formData.postalCode}, ${formData.country}`
      },
      createdAt: serverTimestamp()
    };

    try {
      const docRef = await addDoc(collection(db, 'orders'), orderData);
      clearCart();
      navigate('/confirmation', { state: { orderId: docRef.id, method: paymentMethod } });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'orders');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="pt-40 pb-24 text-center px-6 min-h-screen bg-gradient-to-br from-secondary via-rose-light/20 to-secondary flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full bg-white/95 p-12 border border-primary/15 shadow-xl rounded-2xl">
          <div className="w-20 h-20 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-8 ring-2 ring-primary/10">
            <LogIn size={32} className="text-primary" strokeWidth={1} />
          </div>
          <h2 className="text-3xl font-display italic mb-6">Authenticity Required</h2>
          <p className="text-muted font-light mb-10 leading-relaxed italic text-sm">
            Please sign in to complete your purchase and enjoy a personalized shopping experience.
          </p>
          <button onClick={signInWithGoogle} className="btn-primary w-full py-4 flex items-center justify-center space-x-3">
             <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/action/google.svg" className="w-5 h-5 bg-white rounded-full p-0.5" alt="Google" />
             <span>Continue with Google</span>
          </button>
          <Link to="/cart" className="block mt-8 text-[10px] uppercase tracking-widest text-muted hover:text-primary">Back to Bag</Link>
        </motion.div>
      </div>
    );
  }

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

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Left Column: Form */}
          <div className="space-y-16">
            {/* Contact Info */}
            <section>
              <h2 className="text-xl font-display uppercase tracking-widest mb-10 border-b border-primary/20 pb-4 text-primary">Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Email Address</label>
                  <input 
                    disabled 
                    type="email" 
                    value={user.email || ''}
                    className="input-field w-full bg-secondary/40 text-muted opacity-90 border-primary/20" 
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div 
                  onClick={() => setPaymentMethod('card')}
                  className={`p-8 border cursor-pointer transition-all flex flex-col items-center space-y-6 rounded-xl ${paymentMethod === 'card' ? 'border-primary bg-primary/5 shadow-xl' : 'border-rose-light/20 bg-white/70 hover:bg-white'}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${paymentMethod === 'card' ? 'bg-primary text-white' : 'bg-rose-light/10 text-muted'}`}>
                    <CreditCard size={24} strokeWidth={1.2} />
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase tracking-widest font-bold mb-2">Credit / Debit Card</p>
                    <p className="text-[10px] text-muted italic">Instant and Secure Online Payment</p>
                  </div>
                </div>

                <div 
                  onClick={() => setPaymentMethod('bank_transfer')}
                  className={`p-8 border cursor-pointer transition-all flex flex-col items-center space-y-6 rounded-xl ${paymentMethod === 'bank_transfer' ? 'border-primary bg-primary/5 shadow-xl' : 'border-rose-light/20 bg-white/70 hover:bg-white'}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${paymentMethod === 'bank_transfer' ? 'bg-primary text-white' : 'bg-rose-light/10 text-muted'}`}>
                    <Landmark size={24} strokeWidth={1.2} />
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] uppercase tracking-widest font-bold mb-2">Manual Bank Transfer</p>
                    <p className="text-[10px] text-muted italic">Instructions sent after order</p>
                  </div>
                </div>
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

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`btn-primary w-full h-16 flex items-center justify-center space-x-4 shadow-xl group ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <ShieldCheck size={20} strokeWidth={1.5} />
                    <span>Confirm Purchase</span>
                    <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
                  </>
                )}
              </button>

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
        </form>
      </div>
    </div>
  );
};
