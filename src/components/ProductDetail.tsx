import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, REVIEWS } from '../constants.tsx';
import { Minus, Plus, ShoppingBag, Heart, Shield, Truck, RotateCcw, ArrowLeft, Star, Ruler, Info, Wind } from 'lucide-react';
import { useCart } from '../CartContext';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || null);
  const [activeTab, setActiveTab] = useState<'details' | 'care' | 'reviews'>('details');

  if (!product) {
    return (
      <div className="pt-40 pb-24 text-center">
        <h2 className="text-3xl font-display mb-6">Piece Not Found</h2>
        <Link to="/products" className="text-primary border-b border-primary text-xs uppercase tracking-widest pb-1">Back to collection</Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-32 pb-24 bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/products" className="flex items-center text-[10px] uppercase tracking-[0.2em] text-muted hover:text-primary transition-colors mb-12 font-bold">
          <ArrowLeft size={14} className="mr-3" /> Continue Browsing
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              layoutId={`product-image-${product.id}`}
              className="aspect-[3/4] bg-white border border-rose-light/10 overflow-hidden relative group"
            >
              <img 
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center">
                  <span className="bg-dark text-white px-8 py-4 uppercase tracking-[0.3em] text-[10px] font-bold">Currently Unavailable</span>
                </div>
              )}
            </motion.div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`aspect-square border transition-all duration-500 overflow-hidden ${activeImage === idx ? 'border-primary ring-2 ring-primary/5 shadow-lg' : 'border-rose-light/20 opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-10 text-center lg:text-left">
              <span className="text-accent uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block">{product.category} Series</span>
              <h1 className="text-5xl md:text-6xl mb-6 font-display italic leading-tight">{product.name}</h1>
              <div className="flex items-center justify-center lg:justify-start space-x-2 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < 4 ? "#c5a059" : "transparent"} stroke="#c5a059" />)}
                <span className="text-[9px] uppercase tracking-widest text-muted ml-2">(42 Reviews)</span>
              </div>
              <p className="text-3xl font-light text-primary/90 tracking-widest">€{product.price.toLocaleString()}</p>
            </div>

            {/* Color Selector */}
            <div className="mb-10">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4 flex justify-between">
                <span>Selected Shade: <span className="text-dark ml-2">{selectedColor?.name}</span></span>
              </h4>
              <div className="flex flex-wrap gap-4">
                {product.colors.map(color => (
                  <div 
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-9 h-9 rounded-full border-2 p-0.5 cursor-pointer transition-all duration-300 ${selectedColor?.name === color.name ? 'border-primary scale-110' : 'border-transparent'}`}
                  >
                    <div className="w-full h-full rounded-full border border-dark/5 shadow-inner" style={{ backgroundColor: color.hex }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Icons Bar */}
            <div className="grid grid-cols-3 gap-4 border-y border-rose-light/10 py-6 mb-10">
              <div className="flex flex-col items-center text-center space-y-2">
                <Wind size={20} className="text-accent" strokeWidth={1} />
                <span className="text-[8px] uppercase tracking-widest font-bold">Breathable</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 border-x border-rose-light/10">
                <Ruler size={20} className="text-accent" strokeWidth={1} />
                <span className="text-[8px] uppercase tracking-widest font-bold">{product.dimensions}</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <Info size={20} className="text-accent" strokeWidth={1} />
                <span className="text-[8px] uppercase tracking-widest font-bold">{product.material}</span>
              </div>
            </div>

            <p className="text-muted leading-relaxed mb-12 text-lg font-light">
              {product.description}
            </p>

            <div className="mt-auto space-y-8">
              <div className="flex flex-col sm:flex-row items-stretch gap-6">
                <div className="flex items-center border border-rose-light/20 h-14 bg-white/50">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-6 h-full hover:bg-white transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-6 h-full hover:bg-white transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <button 
                  className="flex-grow btn-primary h-14 flex items-center justify-center space-x-3 group" 
                  disabled={!product.inStock}
                  onClick={() => selectedColor && addToCart(product, selectedColor, quantity)}
                >
                  <ShoppingBag size={16} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" /> 
                  <span>{product.inStock ? 'Add to Ensemble' : 'Email for Restock'}</span>
                </button>
                <button className="w-14 h-14 border border-rose-light/20 flex items-center justify-center hover:bg-white transition-all group shrink-0">
                  <Heart size={18} strokeWidth={1.5} className="group-hover:fill-primary group-hover:text-primary transition-all" />
                </button>
              </div>

              {/* Collapsible Info Tabs */}
              <div className="pt-10">
                <div className="flex border-b border-rose-light/10 mb-8 space-x-12">
                   {['details', 'care', 'reviews'].map(tab => (
                     <button 
                       key={tab}
                       onClick={() => setActiveTab(tab as any)}
                       className={`pb-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all relative ${activeTab === tab ? 'text-primary' : 'text-muted hover:text-dark'}`}
                     >
                        {tab}
                        {activeTab === tab && (
                          <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-[1px] bg-primary" />
                        )}
                     </button>
                   ))}
                </div>
                
                <AnimatePresence mode="wait">
                  {activeTab === 'details' && (
                    <motion.div 
                      key="details"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      {product.features.map(f => (
                        <div key={f} className="flex items-center space-x-4 text-sm text-muted font-light italic">
                          <div className="w-1.5 h-1.5 bg-accent" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                  {activeTab === 'care' && (
                    <motion.div 
                      key="care"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      {product.careInstructions.map(c => (
                        <div key={c} className="flex items-center space-x-4 text-sm text-muted font-light italic">
                          <div className="w-1.5 h-1.5 bg-primary/30" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                  {activeTab === 'reviews' && (
                    <motion.div 
                      key="reviews"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-8"
                    >
                      {REVIEWS.map(review => (
                        <div key={review.id} className="border-b border-rose-light/5 pb-6">
                           <div className="flex justify-between items-start mb-3">
                              <span className="text-[10px] font-bold uppercase tracking-widest">{review.userName}</span>
                              <div className="flex space-x-0.5">
                                {[...Array(5)].map((_, i) => <Star key={i} size={8} fill={i < review.rating ? "#c5a059" : "transparent"} stroke="#c5a059" />)}
                              </div>
                           </div>
                           <p className="text-sm italic text-muted font-light">{review.comment}</p>
                           <span className="text-[8px] text-muted/50 mt-2 block">{review.date}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Trust Section */}
              <div className="grid grid-cols-3 gap-4 pt-12 border-t border-rose-light/10">
                <div className="flex flex-col items-center text-center space-y-3">
                  <Truck size={18} strokeWidth={1} className="text-secondary p-3 w-10 h-10 bg-primary rounded-full" />
                  <span className="text-[8px] uppercase tracking-widest font-bold">Fast World Delivery</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-3">
                  <Shield size={18} strokeWidth={1} className="text-secondary p-3 w-10 h-10 bg-dark rounded-full" />
                  <span className="text-[8px] uppercase tracking-widest font-bold">Secured Payments</span>
                </div>
                <div className="flex flex-col items-center text-center space-y-3">
                  <RotateCcw size={18} strokeWidth={1} className="text-secondary p-3 w-10 h-10 bg-accent rounded-full" />
                  <span className="text-[8px] uppercase tracking-widest font-bold">Easy Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-40">
            <h2 className="text-4xl font-display mb-16 italic text-center">Complementary Curations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {relatedProducts.map(rel => (
                <Link key={rel.id} to={`/product/${rel.id}`} className="group block text-center">
                  <div className="aspect-[3/4] overflow-hidden mb-6 border border-rose-light/10 relative bg-white">
                    <img src={rel.images[0]} alt={rel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  </div>
                  <h3 className="text-lg font-display tracking-wide">{rel.name}</h3>
                  <p className="text-sm font-light text-primary/80 mt-2">€{rel.price.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
