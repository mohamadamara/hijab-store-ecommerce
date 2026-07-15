import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { SHIPPING_FEE } from '../constants.tsx';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-24 text-center px-6 min-h-screen bg-secondary">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="w-24 h-24 bg-rose-light/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag size={40} className="text-accent/40" strokeWidth={1} />
          </div>
          <h1 className="text-4xl font-display italic mb-6">Your collection is empty</h1>
          <p className="text-muted font-light mb-10 leading-relaxed italic">
            It seems you haven't selected any pieces yet. Explore our curated collections to find your perfect hijab.
          </p>
          <Link to="/products" className="btn-primary inline-block min-w-[200px]">
            Explore Hijabs
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <span className="text-accent uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block">Your Selection</span>
          <h1 className="text-5xl font-display italic">Shopping Bag</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-10">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedColor.name}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col sm:flex-row items-center gap-8 py-8 border-b border-rose-light/10 group"
                >
                  <Link to={`/product/${item.id}`} className="w-32 aspect-[3/4] overflow-hidden shrink-0 border border-rose-light/10">
                    <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </Link>
                  
                  <div className="flex-grow text-center sm:text-left space-y-2">
                    <p className="text-[10px] uppercase tracking-widest text-accent font-bold">{item.category}</p>
                    <h3 className="text-2xl font-display tracking-wide">{item.name}</h3>
                    <div className="flex items-center justify-center sm:justify-start space-x-3">
                      <div className="w-3 h-3 rounded-full border border-dark/10" style={{ backgroundColor: item.selectedColor.hex }} />
                      <span className="text-xs text-muted font-light tracking-widest italic">{item.selectedColor.name}</span>
                    </div>
                  </div>

                  <div className="flex items-center border border-rose-light/20 h-12 bg-white/50">
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedColor.name, item.quantity - 1)}
                      className="px-4 h-full hover:bg-white transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-10 text-center text-xs font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.selectedColor.name, item.quantity + 1)}
                      className="px-4 h-full hover:bg-white transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <div className="text-right min-w-[100px] space-y-2">
                    <p className="text-lg font-light tracking-widest text-primary">€{(item.price * item.quantity).toLocaleString()}</p>
                    <button 
                      onClick={() => removeFromCart(item.id, item.selectedColor.name)}
                      className="text-muted hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-start-3">
            <div className="bg-white border border-rose-light/10 p-10 sticky top-32">
              <h3 className="text-xl font-display uppercase tracking-widest mb-8 border-b border-rose-light/10 pb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-10">
                <div className="flex justify-between text-sm tracking-widest text-muted">
                  <span>Subtotal</span>
                  <span>€{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm tracking-widest text-muted">
                  <span>Delivery (Germany)</span>
                  <span>€{SHIPPING_FEE.toFixed(2)}</span>
                </div>
                <div className="pt-6 border-t border-rose-light/10 flex justify-between font-display text-2xl tracking-wide">
                  <span>Total</span>
                  <span className="text-primary">€{(cartTotal + SHIPPING_FEE).toFixed(2)}</span>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary w-full flex items-center justify-center group py-5">
                <span>Secure Checkout</span>
                <ArrowRight size={18} className="ml-3 group-hover:translate-x-2 transition-transform duration-500" />
              </Link>

              <div className="mt-8 text-center">
                <p className="text-[10px] text-muted italic font-light tracking-widest px-4">
                  Complementary elegant packaging included with every collection order.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
