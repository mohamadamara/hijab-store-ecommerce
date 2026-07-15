import React, { useState, useEffect } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../AuthContext';
import { motion } from 'motion/react';
import { Package, Truck, CheckCircle2, Clock, MapPin, Mail, Phone, ShoppingBag } from 'lucide-react';
import { handleFirestoreError, OperationType } from '../firestoreUtils';

export const Profile: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'orders'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().createdAt?.toDate().toLocaleDateString() || 'Recently'
      }));
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    });

    return () => unsubscribe();
  }, [user]);

  if (authLoading || (user && loading)) return <div className="pt-40 text-center font-display italic">Authenticating...</div>;

  if (!user) {
    return (
      <div className="pt-40 pb-24 text-center px-6 min-h-screen bg-secondary flex items-center justify-center">
        <h2 className="text-3xl font-display italic">Please sign in to view your profile</h2>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* User Info Card */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-10 border border-rose-light/10 shadow-sm text-center">
              <div className="w-24 h-24 rounded-full border-2 border-primary/20 p-1 mx-auto mb-6">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center text-primary font-display text-2xl">
                    {user.displayName?.charAt(0)}
                  </div>
                )}
              </div>
              <h1 className="text-xl font-display italic mb-2">{user.displayName}</h1>
              <p className="text-[10px] text-muted uppercase tracking-widest mb-8">{user.email}</p>
              <div className="space-y-4 pt-6 border-t border-rose-light/10">
                <div className="flex items-center space-x-3 text-[10px] text-muted uppercase tracking-widest text-left">
                  <Mail size={14} className="text-accent" />
                  <span>Verified Account</span>
                </div>
              </div>
            </div>
          </div>

          {/* Orders History */}
          <div className="lg:col-span-3">
            <div className="bg-white p-10 border border-rose-light/10 shadow-sm min-h-[600px]">
              <h2 className="text-2xl font-display uppercase tracking-widest mb-12 border-b border-rose-light/10 pb-6">Purchase History</h2>
              
              {orders.length === 0 ? (
                <div className="flex flex-col items-center justify-center pt-20">
                  <ShoppingBag size={48} className="text-rose-light/20 mb-6" strokeWidth={1} />
                  <p className="text-[10px] text-muted uppercase tracking-widest italic">You haven't made any purchases yet</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {orders.map((order) => (
                    <motion.div 
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="group border border-rose-light/5 p-8 hover:bg-secondary/20 transition-all"
                    >
                      <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest mb-2">Order ID: {order.id}</p>
                          <p className="text-[10px] text-muted italic">Placed on {order.date}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-4 py-1.5 rounded-full text-[9px] uppercase tracking-widest font-bold ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-600' : 
                            order.status === 'shipped' ? 'bg-blue-100 text-blue-600' : 
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-600' : 
                            'bg-purple-100 text-purple-600'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex overflow-x-auto gap-6 pb-6 scrollbar-none">
                        {order.items.map((item: any, idx: number) => (
                          <div key={idx} className="shrink-0 w-20 flex flex-col items-center space-y-2">
                             <img src={item.image} alt={item.name} className="w-20 h-24 object-cover border border-rose-light/10" />
                             <p className="text-[8px] text-muted text-center italic truncate w-full">{item.name}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-center pt-6 border-t border-rose-light/10 mt-2">
                        <p className="text-[10px] uppercase tracking-widest text-muted">Total Paid</p>
                        <p className="text-xl font-display text-primary font-bold">€{Number(order.total || 0).toFixed(2)}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
