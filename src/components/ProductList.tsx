import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, CATEGORIES, COLORS } from '../constants.tsx';
import { Filter, ChevronDown, ShoppingBag, Heart, Search, X } from 'lucide-react';
import { HijabCategory } from '../types.ts';
import { useCart } from '../CartContext';

export const ProductList: React.FC = () => {
  const { addToCart } = useCart();
  const { category: categorySlug } = useParams<{ category: string }>();
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high' | 'popular'>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<HijabCategory | 'All'>(categorySlug as HijabCategory || 'All');
  const [selectedColor, setSelectedColor] = useState<string | 'All'>('All');

  useEffect(() => {
    setSelectedStyle(categorySlug as HijabCategory || 'All');
  }, [categorySlug]);

  const filteredProducts = useMemo(() => {
    let results = PRODUCTS;
    
    if (selectedStyle !== 'All') {
      results = results.filter(p => p.category === selectedStyle);
    }

    if (selectedColor !== 'All') {
      results = results.filter(p => p.colors.some(c => c.name === selectedColor));
    }

    if (searchQuery) {
      results = results.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (sortBy) {
      case 'price-low':
        return [...results].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...results].sort((a, b) => b.price - a.price);
      case 'popular':
        return [...results].filter(p => p.isBestseller);
      default:
        return results;
    }
  }, [selectedStyle, selectedColor, searchQuery, sortBy]);

  return (
    <div className="pt-32 pb-24 bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20 text-center">
          <span className="text-accent uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">The Collection</span>
          <h1 className="text-5xl md:text-7xl font-display italic">
            {selectedStyle !== 'All' ? `${selectedStyle} Series` : 'All Hijabs'}
          </h1>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center border-y border-rose-light/10 py-6 mb-12 gap-8">
          {/* Search */}
          <div className="relative w-full lg:w-96">
            <Search size={18} className="absolute left-0 top-1/2 -translate-y-1/2 text-muted" strokeWidth={1} />
            <input 
              type="text" 
              placeholder="Search elegance..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none outline-none pl-8 py-2 text-sm font-display tracking-widest placeholder:text-muted/40"
            />
          </div>

          <div className="flex flex-wrap items-center gap-8 w-full lg:w-auto">
            {/* Sort Dropdown */}
            <div className="relative group">
              <button className="flex items-center text-[10px] uppercase tracking-[0.2em] font-bold hover:text-primary transition-colors">
                Sort By: {sortBy.replace('-', ' ')} <ChevronDown size={14} className="ml-2" />
              </button>
              <div className="absolute left-0 lg:right-0 lg:left-auto top-full mt-4 w-48 bg-white border border-rose-light/10 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                <div className="p-2 flex flex-col">
                  {[
                    { label: 'Newest', value: 'newest' },
                    { label: 'Price: Low-High', value: 'price-low' },
                    { label: 'Price: High-Low', value: 'price-high' },
                    { label: 'Popular', value: 'popular' }
                  ].map(opt => (
                    <button 
                      key={opt.value}
                      onClick={() => setSortBy(opt.value as any)}
                      className={`text-left px-5 py-3 text-[9px] uppercase tracking-widest hover:bg-secondary transition-colors ${sortBy === opt.value ? 'text-primary font-bold' : 'text-muted'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center text-[10px] uppercase tracking-[0.2em] font-bold hover:text-primary transition-colors"
            >
              Filters {filterOpen ? <X size={14} className="ml-2" /> : <Filter size={14} className="ml-2" />}
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-b border-rose-light/10 mb-12"
            >
              <div className="py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                {/* Style Filter */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-accent">Select Category</h4>
                  <div className="flex flex-wrap gap-3">
                    <button 
                      onClick={() => setSelectedStyle('All')}
                      className={`px-4 py-2 text-[10px] uppercase tracking-widest border transition-all ${selectedStyle === 'All' ? 'bg-primary text-white border-primary' : 'bg-transparent border-rose-light/20 text-muted hover:border-primary'}`}
                    >
                      All
                    </button>
                    {CATEGORIES.map(cat => (
                      <button 
                        key={cat.slug}
                        onClick={() => setSelectedStyle(cat.slug)}
                        className={`px-4 py-2 text-[10px] uppercase tracking-widest border transition-all ${selectedStyle === cat.slug ? 'bg-primary text-white border-primary' : 'bg-transparent border-rose-light/20 text-muted hover:border-primary'}`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Filter */}
                <div className="lg:col-span-2">
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-accent">Select Color</h4>
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setSelectedColor('All')}
                      className={`text-[9px] uppercase tracking-widest pb-1 border-b transition-all ${selectedColor === 'All' ? 'border-primary text-primary' : 'border-transparent text-muted'}`}
                    >
                      All Colors
                    </button>
                    {COLORS.map(color => (
                      <div 
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className="flex flex-col items-center group cursor-pointer"
                      >
                        <div 
                          className={`w-8 h-8 rounded-full border shadow-sm transition-all ${selectedColor === color.name ? 'border-primary scale-110 ring-2 ring-primary/10' : 'border-dark/5'}`}
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="text-[8px] uppercase tracking-widest text-muted mt-2 opacity-0 group-hover:opacity-100 transition-opacity">{color.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20 ${filteredProducts.length === 3 ? 'lg:max-w-4xl lg:mx-auto' : ''}`}>
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`group ${filteredProducts.length === 3 && idx === 2 ? 'sm:col-span-2 sm:justify-self-center lg:col-span-1 lg:justify-self-auto' : ''}`}
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[3/4] bg-white overflow-hidden mb-6 border border-rose-light/10">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-6 left-6 flex flex-col gap-2">
                      {product.isNew && (
                        <span className="bg-secondary text-accent px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-bold">New</span>
                      )}
                      {product.isBestseller && (
                        <span className="bg-primary text-white px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-bold">Bestseller</span>
                      )}
                      {!product.inStock && (
                        <span className="bg-dark text-white px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-bold">Waitlist</span>
                      )}
                    </div>

                    <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-all duration-700 flex flex-col justify-end p-8">
                       <button 
                         onClick={(e) => {
                           e.preventDefault();
                           e.stopPropagation();
                           addToCart(product, product.colors[0], 1);
                         }}
                         className="btn-primary w-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-xl flex items-center justify-center"
                       >
                         <ShoppingBag size={14} className="mr-3" /> Quick Add
                       </button>
                    </div>
                  </div>
                  <div className="space-y-2 text-center">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">{product.category}</p>
                    <h3 className="text-xl font-display group-hover:text-primary transition-colors tracking-wide">{product.name}</h3>
                    <div className="flex items-center justify-center space-x-1">
                      {product.colors.slice(0, 4).map(c => (
                        <div key={c.hex} className="w-2 h-2 rounded-full border border-dark/5" style={{ backgroundColor: c.hex }} />
                      ))}
                      {product.colors.length > 4 && <span className="text-[8px] text-muted">+{product.colors.length - 4}</span>}
                    </div>
                    <p className="text-sm font-light tracking-widest text-primary/80">€{product.price.toLocaleString()}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-muted tracking-[0.3em] uppercase text-xs">A collection is brewing. Please refine your search.</p>
            <button 
              onClick={() => {
                setSelectedStyle('All');
                setSelectedColor('All');
                setSearchQuery('');
              }}
              className="mt-8 text-primary border-b border-primary text-[10px] uppercase tracking-widest"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
