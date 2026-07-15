import React, { useState, useEffect } from 'react';
import { PRODUCTS, REVIEWS } from '../constants.tsx';
import { motion } from 'motion/react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../AuthContext';
import { handleFirestoreError, OperationType } from '../firestoreUtils';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  Plus, 
  Search, 
  MoreVertical, 
  ArrowUpRight, 
  Eye,
  Edit3,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldAlert
} from 'lucide-react';

export const Admin: React.FC = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) return;

    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => {
        const data: any = doc.data();
        const totalValue = typeof data.total === 'number' ? data.total : data.amount;
        const itemsCount = Array.isArray(data.items)
          ? data.items.reduce((sum: number, item: any) => sum + Number(item.quantity || 0), 0)
          : 0;

        return {
          id: doc.id,
          ...data,
          total: totalValue,
          customer: data.customerInfo?.name || 'Guest',
          itemsCount,
          dateFormatted: data.createdAt?.toDate().toLocaleDateString() || 'Pending...',
          paypalTransactionId: data.paypalTransactionId || data.paypalCaptureId || '-'
        };
      });
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    });

    return () => unsubscribe();
  }, [isAdmin]);

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status: newStatus });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  const filteredProducts = PRODUCTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  if (authLoading) return <div className="pt-40 text-center font-display italic">Authenticating...</div>;

  if (!isAdmin) {
    return (
      <div className="pt-40 pb-24 text-center px-6 min-h-screen bg-secondary flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full bg-white p-12 border border-rose-light/10 shadow-2xl">
          <ShieldAlert size={64} className="mx-auto text-red-500 mb-8" strokeWidth={1} />
          <h2 className="text-3xl font-display italic mb-6">Restricted Access</h2>
          <p className="text-muted font-light mb-10 leading-relaxed italic text-sm">
            This sector is reserved for the artistic direction and management team of Makary Collection.
          </p>
          <button onClick={() => window.location.href = '/'} className="btn-primary w-full py-4">Return to Boutique</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-[#fcfcfc] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-rose-light/10 hidden lg:flex flex-col">
        <div className="p-8 border-b border-rose-light/10">
          <h2 className="text-xl font-display uppercase tracking-widest text-primary">Admin <span className="text-accent italic font-light">Panel</span></h2>
        </div>
        <nav className="flex-grow p-6 space-y-4">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-all ${activeTab === 'overview' ? 'bg-secondary text-primary font-bold' : 'text-muted hover:bg-secondary/50'}`}
          >
            <LayoutDashboard size={18} />
            <span className="text-[10px] uppercase tracking-widest">Overview</span>
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-all ${activeTab === 'products' ? 'bg-secondary text-primary font-bold' : 'text-muted hover:bg-secondary/50'}`}
          >
            <Package size={18} />
            <span className="text-[10px] uppercase tracking-widest">Products</span>
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-all ${activeTab === 'orders' ? 'bg-secondary text-primary font-bold' : 'text-muted hover:bg-secondary/50'}`}
          >
            <ShoppingBag size={18} />
            <span className="text-[10px] uppercase tracking-widest">Orders</span>
          </button>
          <button className="w-full flex items-center space-x-4 px-4 py-3 text-muted hover:bg-secondary/50 rounded-lg transition-all">
            <Users size={18} />
            <span className="text-[10px] uppercase tracking-widest">Customers</span>
          </button>
        </nav>
        <div className="p-8 border-t border-rose-light/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-display text-primary">M</div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest">Manager</p>
              <p className="text-[8px] text-muted">Makary Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
            <div>
              <h1 className="text-3xl font-display uppercase tracking-widest mb-2">
                {activeTab === 'overview' && 'Business Overview'}
                {activeTab === 'products' && 'Product Inventory'}
                {activeTab === 'orders' && 'Order Management'}
              </h1>
              <p className="text-[10px] text-muted uppercase tracking-[0.3em]">Last Update: Today at 09:42 AM</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input 
                  type="text" 
                  placeholder="Universal Search..." 
                  className="bg-white border border-rose-light/20 rounded-full pl-10 pr-6 py-2.5 text-xs w-64 focus:ring-1 focus:ring-primary outline-none transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="bg-primary text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
                <Plus size={20} />
              </button>
            </div>
          </div>

          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {(() => {
                  // Real stats from live orders. Revenue counts verified orders only
                  // (paid/shipped/delivered) — pending_verification is not yet money.
                  const verified = orders.filter(o => ['paid', 'shipped', 'delivered'].includes(o.status));
                  const revenue = verified.reduce((sum, o) => sum + Number(o.total || 0), 0);
                  const avgOrder = verified.length > 0 ? revenue / verified.length : 0;
                  const customers = new Set(
                    orders.map(o => o.customerInfo?.email || o.userId).filter(Boolean)
                  ).size;
                  return [
                    { label: 'Total Revenue', value: `€${revenue.toFixed(2)}`, icon: TrendingUp },
                    { label: 'Total Orders', value: String(orders.length), icon: ShoppingBag },
                    { label: 'Avg Order Value', value: `€${avgOrder.toFixed(2)}`, icon: ArrowUpRight },
                    { label: 'Customers', value: String(customers), icon: Users },
                  ];
                })().map((stat, idx) => (
                  <div key={idx} className="bg-white p-8 border border-rose-light/10 shadow-sm rounded-xl">
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-secondary rounded-lg">
                        <stat.icon size={20} className="text-primary" />
                      </div>
                    </div>
                    <p className="text-3xl font-display mb-1">{stat.value}</p>
                    <p className="text-[10px] text-muted uppercase tracking-widest font-bold">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent Orders Table */}
              <div className="bg-white border border-rose-light/10 rounded-xl overflow-hidden shadow-sm">
                <div className="p-8 border-b border-rose-light/10 flex justify-between items-center">
                  <h3 className="font-display uppercase tracking-widest text-lg">Process Stream</h3>
                  <button className="text-[10px] text-primary uppercase tracking-widest font-bold">See Transaction History</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-secondary/30">
                        <th className="px-8 py-4 text-[9px] uppercase tracking-widest text-muted">Order ID</th>
                        <th className="px-8 py-4 text-[9px] uppercase tracking-widest text-muted">Customer</th>
                        <th className="px-8 py-4 text-[9px] uppercase tracking-widest text-muted">Status</th>
                        <th className="px-8 py-4 text-[9px] uppercase tracking-widest text-muted">Date</th>
                        <th className="px-8 py-4 text-[9px] uppercase tracking-widest text-muted text-right">Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rose-light/10">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-secondary/20 transition-colors">
                          <td className="px-8 py-5 text-xs font-bold tracking-widest truncate max-w-[100px]">{order.id}</td>
                          <td className="px-8 py-5 text-xs text-muted">{order.customerInfo?.name || 'Guest'}</td>
                          <td className="px-8 py-5">
                            {/* Status changes happen via the buttons in the Orders tab,
                                which follow the allowed transitions. This is display-only. */}
                            <span
                              className={`px-3 py-1 rounded-full text-[8px] uppercase tracking-widest font-bold ${
                                order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                                order.status === 'shipped' ? 'bg-blue-100 text-blue-600' :
                                order.status === 'paid' ? 'bg-purple-100 text-purple-600' :
                                'bg-yellow-100 text-yellow-600'
                              }`}
                            >
                              {order.status === 'pending_verification' ? 'awaiting check' : order.status}
                            </span>
                          </td>
                          <td className="px-8 py-5 text-xs text-muted/60 lowercase italic">{order.dateFormatted}</td>
                          <td className="px-8 py-5 text-xs font-bold tracking-widest text-right">€{Number(order.total || 0).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <div key={product.id} className="bg-white border border-rose-light/10 rounded-xl overflow-hidden group hover:shadow-xl transition-all">
                    <div className="aspect-video relative overflow-hidden">
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                        <button className="p-3 bg-white rounded-full text-dark hover:bg-primary hover:text-white transition-all"><Edit3 size={18} /></button>
                        <button className="p-3 bg-white rounded-full text-dark hover:bg-red-500 hover:text-white transition-all"><Trash2 size={18} /></button>
                        <button className="p-3 bg-white rounded-full text-dark hover:bg-primary hover:text-white transition-all"><Eye size={18} /></button>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-[8px] uppercase tracking-[0.2em] text-accent font-bold mb-1">{product.category}</p>
                          <h4 className="text-lg font-display tracking-wide">{product.name}</h4>
                        </div>
                        <span className="text-sm font-bold text-primary">€{product.price}</span>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-rose-light/10">
                        <div className="flex -space-x-2">
                          {product.colors.slice(0, 3).map(c => (
                            <div key={c.hex} className="w-6 h-6 rounded-full border-2 border-white" style={{ backgroundColor: c.hex }} />
                          ))}
                        </div>
                        <span className={`text-[8px] uppercase tracking-widest font-bold px-2 py-1 rounded ${product.inStock ? 'text-green-500 bg-green-50' : 'text-red-500 bg-red-50'}`}>
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
               <div className="grid grid-cols-1 gap-6">
                 {orders.map(order => (
                    <div key={order.id} className="bg-white p-8 border border-rose-light/10 rounded-xl flex flex-col md:flex-row justify-between items-center gap-8 hover:bg-secondary/10 transition-colors">
                       <div className="flex items-center space-x-6 w-full md:w-auto">
                          <div className={`p-4 rounded-xl ${
                            order.status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-primary/10 text-primary'
                          }`}>
                             {order.status === 'delivered' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                          </div>
                          <div>
                             <h4 className="text-lg font-display tracking-widest mb-1">{order.id}</h4>
                             <p className="text-[10px] text-muted uppercase tracking-widest font-bold">{order.customer}</p>
                             <p className="text-[9px] text-muted tracking-widest">TXN: {order.paypalTransactionId}</p>
                             {Array.isArray(order.items) && order.items.length > 0 && (
                               <div className="mt-2 space-y-0.5">
                                 {order.items.map((item: any, i: number) => (
                                   <p key={i} className="text-[9px] text-dark tracking-widest">
                                     {item.name || item.productId}
                                     {item.color ? ` · ${item.color}` : ''}
                                     {` × ${item.quantity}`}
                                   </p>
                                 ))}
                               </div>
                             )}
                          </div>
                       </div>
                       
                       <div className="flex items-center justify-between w-full md:w-auto gap-12 text-center">
                          <div className="space-y-1">
                             <p className="text-[8px] uppercase tracking-widest text-muted">Amount</p>
                             <p className="text-sm font-bold text-primary">€{Number(order.total || 0).toLocaleString()}</p>
                          </div>
                          <div className="space-y-1">
                             <p className="text-[8px] uppercase tracking-widest text-muted">Items</p>
                             <p className="text-sm font-bold text-dark">{order.itemsCount} Pieces</p>
                          </div>
                          <div className="space-y-1">
                             <p className="text-[8px] uppercase tracking-widest text-muted">Fulfillment</p>
                             <span className="text-[8px] uppercase tracking-widest px-2 py-1 bg-secondary text-primary font-bold rounded">
                               {order.status}
                             </span>
                          </div>
                       </div>

                       <div className="flex items-center space-x-4">
                          {order.status === 'pending_verification' && (
                            <button
                              onClick={() => {
                                if (window.confirm(`Confirm you verified payment of €${Number(order.total || 0).toFixed(2)} in your PayPal dashboard (TXN: ${order.paypalTransactionId})?`)) {
                                  updateOrderStatus(order.id, 'paid');
                                }
                              }}
                              className="btn-primary !py-2 !px-4 !text-[9px] !bg-green-600 hover:!bg-green-700"
                            >
                              Mark as Paid
                            </button>
                          )}
                          {order.status === 'paid' && (
                            <button
                              onClick={() => updateOrderStatus(order.id, 'shipped')}
                              className="btn-primary !py-2 !px-4 !text-[9px]"
                            >
                              Mark as Shipped
                            </button>
                          )}
                          {order.status === 'shipped' && (
                            <button
                              onClick={() => updateOrderStatus(order.id, 'delivered')}
                              className="btn-outline !py-2 !px-4 !text-[9px]"
                            >
                              Mark as Delivered
                            </button>
                          )}
                          <button className="text-muted hover:text-dark"><MoreVertical size={18} /></button>
                       </div>
                    </div>
                 ))}
               </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};
