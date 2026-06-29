import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Star, Heart } from 'lucide-react';
import { PRODUCTS, CATEGORIES, COLORS, REVIEWS } from '../constants.tsx';
import { withImageVersion } from '../utils/imageUrl.ts';

export const Home: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const featuredStyles = CATEGORIES;
  const bestSellers = PRODUCTS.filter(p => p.isBestseller);
  const newArrivals = PRODUCTS.filter(p => p.isNew);

  return (
    <div className="overflow-hidden bg-secondary">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={withImageVersion('/images/hijab/h1.png')} 
            alt="Elegant Hijab Fashion" 
            className="w-full h-full object-cover brightness-[0.9]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/20 via-transparent to-secondary/40" />
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
            style={{ opacity }}
          >
            <span className="text-accent uppercase tracking-[0.6em] text-[10px] sm:text-xs mb-8 block font-semibold drop-shadow-sm">The Art of Modesty</span>
            <h1 className="text-5xl md:text-8xl lg:text-9xl text-dark mb-12 leading-[0.9] font-display">
              Elegance in <br /> <span className="italic font-light text-primary">Every Color</span>
            </h1>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
              <Link to="/products" className="btn-primary min-w-[220px]">
                Explore Collection
              </Link>
              <Link to="/about" className="text-dark/80 hover:text-primary flex items-center group tracking-[0.2em] text-[11px] uppercase transition-colors font-medium">
                Our Story <ArrowRight size={16} className="ml-3 group-hover:translate-x-2 transition-transform duration-500" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[9px] uppercase tracking-[0.4em] text-muted mb-4">Scroll</span>
          <div className="w-[1px] h-20 bg-accent/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 80, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-full h-1/3 bg-accent"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Styles Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-accent uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Curated Materials</span>
          <h2 className="text-4xl md:text-5xl font-display italic">Shop by Category</h2>
        </div>
        
        <div className="max-w-2xl mx-auto">
          {featuredStyles.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link to={`/products/${cat.slug}`} className="block relative aspect-[4/5] overflow-hidden bg-white border border-rose-light/10 shadow-sm">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-dark/10 group-hover:bg-dark/20 transition-all duration-700" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-center text-secondary">
                  <h3 className="text-2xl font-display uppercase tracking-widest mb-2">{cat.name}</h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700">View Collection</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Shop By Color */}
      <section className="py-24 bg-white border-y border-rose-light/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-display mb-12">A Palette for Every Occasion</h2>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {COLORS.map((color, idx) => (
              <motion.div
                key={color.name}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div 
                  className="w-12 h-12 rounded-full border border-dark/5 shadow-inner mb-3 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-[9px] uppercase tracking-widest text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{color.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-accent uppercase tracking-widest text-[10px] font-bold mb-4 block">Proven Favorites</span>
            <h2 className="text-4xl md:text-5xl font-display">Best Sellers</h2>
          </div>
          <Link to="/products" className="text-[11px] uppercase tracking-[0.2em] text-muted hover:text-primary transition-colors border-b border-rose-light/30 pb-2">
            View All Pieces
          </Link>
        </div>

        <div className={`grid gap-12 ${bestSellers.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
          {bestSellers.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden mb-6 bg-white border border-rose-light/10">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute top-6 right-6 flex flex-col space-y-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary hover:text-white transition-colors">
                    <Heart size={18} strokeWidth={1.5} />
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary hover:text-white transition-colors">
                    <ShoppingCart size={18} strokeWidth={1.5} />
                  </button>
                </div>
              </Link>
              <div className="space-y-2 text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">{product.category}</p>
                <h3 className="text-xl font-display tracking-wide">{product.name}</h3>
                <p className="text-sm font-light text-primary/80 tracking-widest">${product.price.toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editorial Section */}
      <section className="relative py-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-20">
          <div className="relative order-2 lg:order-1">
             <motion.div
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 1.2 }}
               viewport={{ once: true }}
               className="relative z-10"
             >
               <img 
                src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=1000" 
                alt="Crafting Elegance" 
                className="w-full h-[600px] object-cover shadow-2xl skew-x-[-2deg]"
              />
             </motion.div>
             <div className="absolute -top-10 -left-10 w-full h-full border border-accent/20 -z-10 skew-x-[-2deg]" />
             <div className="absolute top-1/2 -right-10 w-40 h-60 bg-secondary border border-rose-light/30 -z-20 hidden lg:block" />
          </div>
          <div className="space-y-10 order-1 lg:order-2">
            <span className="text-accent uppercase tracking-[0.4em] text-[10px] font-bold block">Our Philosophy</span>
            <h2 className="text-5xl md:text-7xl font-display leading-[1] italic">Preserving <br /> the Light.</h2>
            <p className="text-muted text-lg leading-relaxed max-w-lg font-light">
              Makary Collection was born from a desire to merge traditional modesty with contemporary high-fashion. We believe every hijab should be a piece of art that reflects the inner light of the wearer.
            </p>
            <div className="pt-6">
              <Link to="/about" className="btn-outline">
                Explore Our Heritage
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-secondary/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center space-x-1 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#c5a059" stroke="#c5a059" />)}
          </div>
          <h2 className="text-2xl md:text-4xl font-display italic leading-snug mb-12">
            "Makary Hijabs have completely transformed my wardrobe. The fabric is breathable and the colors are simply divine. Truly the best investment for my daily style."
          </h2>
          <span className="text-accent uppercase tracking-[0.3em] text-[10px] font-bold">Amana - Verified Connoisseur</span>
        </div>
      </section>

      {/* Instagram Grid Placeholder */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-display italic">@MAKARYCOLLECTION</h2>
          <span className="text-[10px] uppercase tracking-widest text-muted">Join Our Circle</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=400',
            'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400',
            'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=400',
            'https://images.unsplash.com/photo-1584305104345-a4502283083b?auto=format&fit=crop&q=80&w=400',
            'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=400',
            'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400'
          ].map((img, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 0.98 }}
              className="aspect-square relative group overflow-hidden"
            >
              <img src={img} alt="Instagram post" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
