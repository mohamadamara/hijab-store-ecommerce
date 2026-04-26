import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, User, Heart, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';

export const Navbar: React.FC = () => {
  const { cartCount } = useCart();
  const { user, signInWithGoogle, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location]);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? 'py-3 glass shadow-sm' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center">
        {/* Left: Navigation Menu (Desktop) / Hamburger (Mobile) */}
        <div className="flex items-center">
          <button 
            className="lg:hidden p-2 -ml-2 text-dark hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
          
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/products" className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-primary transition-colors">Shop All</Link>
            <div className="relative group">
              <button className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-primary transition-colors">Styles</button>
              <div className="absolute top-full -left-4 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="bg-white border border-rose-light/20 shadow-xl py-4 min-w-[180px]">
                  <Link to="/products/Chiffon" className="block px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-secondary hover:text-primary">Chiffon</Link>
                  <Link to="/products/Satin" className="block px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-secondary hover:text-primary">Satin</Link>
                  <Link to="/products/Silk" className="block px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-secondary hover:text-primary">Silk</Link>
                  <Link to="/products/Jersey" className="block px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-secondary hover:text-primary">Jersey</Link>
                  <Link to="/products/Instant" className="block px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-secondary hover:text-primary">Instant</Link>
                </div>
              </div>
            </div>
            <Link to="/about" className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-primary transition-colors">Our Story</Link>
          </div>
        </div>

        {/* Center: Logo */}
        <div className="flex justify-center">
          <Link to="/" className="text-center group">
            <h1 className="text-xl md:text-2xl font-display font-medium tracking-[0.3em] uppercase leading-none mb-1">
              Makary <span className="text-accent italic font-light group-hover:text-primary transition-colors">Collection</span>
            </h1>
            <div className="h-[1px] w-0 group-hover:w-full bg-accent mx-auto transition-all duration-700" />
          </Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end space-x-4 md:space-x-6">
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="text-dark hover:text-primary transition-colors"
          >
            <Search size={20} strokeWidth={1.2} />
          </button>
          
          <Link to="/wishlist" className="hidden md:block text-dark hover:text-primary transition-colors">
            <Heart size={20} strokeWidth={1.2} />
          </Link>

          {user ? (
            <div className="relative group">
              <button className="flex items-center focus:outline-none py-2 translate-y-0.5">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-6 h-6 rounded-full border border-rose-light/20" />
                ) : (
                  <User size={20} strokeWidth={1.2} />
                )}
              </button>
              <div className="absolute right-0 top-full mt-0 w-48 bg-white border border-rose-light/10 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-4 truncate text-dark border-b border-rose-light/10 pb-2">{user.displayName}</p>
                <div className="space-y-3">
                  <Link to="/profile" className="block text-[10px] text-muted hover:text-primary uppercase tracking-widest transition-colors font-medium">My Orders</Link>
                  {isAdmin && (
                    <Link to="/admin" className="block text-[10px] text-accent hover:text-primary uppercase tracking-widest transition-colors font-bold">Admin Panel</Link>
                  )}
                  <button onClick={logout} className="flex items-center space-x-2 text-[10px] text-muted hover:text-red-500 uppercase tracking-widest w-full text-left transition-colors font-medium">
                    <LogOut size={12} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button 
              onClick={signInWithGoogle}
              className="text-dark hover:text-primary transition-colors focus:outline-none"
            >
              <User size={20} strokeWidth={1.2} />
            </button>
          )}

          <Link to="/cart" className="relative group text-dark hover:text-primary transition-colors">
            <ShoppingBag size={20} strokeWidth={1.2} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-secondary text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold group-hover:scale-110 transition-transform">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-rose-light/20 p-8"
          >
            <div className="max-w-3xl mx-auto flex items-center border-b border-rose-light/30 py-4">
              <Search size={20} className="text-muted mr-4" />
              <input 
                type="text" 
                placeholder="Search for styles, colors, or collections..." 
                className="bg-transparent border-none outline-none w-full text-lg font-display tracking-wide placeholder:text-muted/50"
                autoFocus
              />
              <button onClick={() => setIsSearchOpen(false)} className="ml-4 text-muted hover:text-primary">
                <X size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Side Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-white z-50 p-8 flex flex-col lg:hidden"
            >
              <div className="flex justify-between items-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-dark">
                  <X size={24} strokeWidth={1} />
                </button>
              </div>
              
              <div className="flex flex-col space-y-8 flex-grow">
                <Link to="/" className="text-2xl font-display uppercase tracking-widest">Home</Link>
                <Link to="/products" className="text-2xl font-display uppercase tracking-widest">Shop All</Link>
                
                <div className="space-y-4 pt-4 border-t border-rose-light/10">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted px-1">By Style</span>
                  {['Chiffon', 'Satin', 'Silk', 'Cotton', 'Jersey', 'Instant'].map(style => (
                    <Link key={style} to={`/products/${style}`} className="block text-lg font-display uppercase tracking-wider text-dark/70 hover:text-primary">{style}</Link>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-rose-light/10 space-y-4">
                <Link to="/about" className="block text-sm uppercase tracking-widest text-muted hover:text-primary">Our Story</Link>
                <Link to="/contact" className="block text-sm uppercase tracking-widest text-muted hover:text-primary">Contact</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
