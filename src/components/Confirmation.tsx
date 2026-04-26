import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Star, Mail, Landmark, ShoppingBag, ArrowRight } from 'lucide-react';

export const Confirmation: React.FC = () => {
  const location = useLocation();
  const orderDetails = location.state || { orderId: 'MK-' + Math.random().toString(36).substr(2, 9).toUpperCase(), method: 'card' };

  return (
    <div className="pt-40 pb-24 px-6 min-h-screen bg-secondary flex items-center justify-center">
      <div className="max-w-3xl w-full text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl">
            <Check size={48} strokeWidth={1.5} />
          </div>
          
          <span className="text-accent uppercase tracking-[0.6em] text-[10px] font-bold mb-6 block">Order Confirmed</span>
          <h1 className="text-5xl md:text-7xl font-display italic mb-10 leading-none">A Journey Begins</h1>
          
          <p className="text-muted text-lg max-w-xl mx-auto mb-12 font-light leading-relaxed italic">
            Thank you for choosing Makary Collection. Your selection is being prepared with the utmost care and will be dispatched to you shortly.
          </p>

          <div className="bg-white border border-rose-light/10 p-12 mb-12 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
              <div className="space-y-6">
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent mb-2">Order Reference</h4>
                  <p className="text-xl font-display tracking-widest">{orderDetails.orderId}</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent mb-2">Payment Mode</h4>
                  <p className="text-sm font-light tracking-widest uppercase italic">{orderDetails.method === 'card' ? 'Online Transaction' : 'Manual Bank Transfer'}</p>
                </div>
              </div>
              
              {orderDetails.method === 'bank' && (
                <div className="bg-secondary/50 p-6 border border-rose-light/10 space-y-4">
                  <div className="flex items-center space-x-3 text-primary mb-2">
                    <Landmark size={18} />
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">Transfer Instructions</h4>
                  </div>
                  <p className="text-[10px] text-muted tracking-widest leading-relaxed">
                    Please transfer the total amount to:<br/>
                    <strong>Bank: LUX GOLD BANK</strong><br/>
                    <strong>Account: 88772211</strong><br/>
                    <strong>Code: 40-50-60</strong><br/>
                    Reference: {orderDetails.orderId}
                  </p>
                </div>
              )}

              {orderDetails.method === 'card' && (
                <div className="flex flex-col justify-center space-y-4">
                   <div className="flex items-center space-x-4 text-muted">
                      <Mail size={16} />
                      <span className="text-[10px] uppercase tracking-widest">Confirmation email sent</span>
                   </div>
                   <div className="flex items-center space-x-4 text-muted">
                      <ShoppingBag size={16} />
                      <span className="text-[10px] uppercase tracking-widest">Tracking updates will follow</span>
                   </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <Link to="/products" className="btn-primary min-w-[220px]">
              Continue Exploring
            </Link>
            <Link to="/" className="text-dark/80 hover:text-primary flex items-center group tracking-[0.2em] text-[11px] uppercase transition-colors font-medium">
                Back to Home <ArrowRight size={16} className="ml-3 group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
