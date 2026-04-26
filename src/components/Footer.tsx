import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-secondary pt-24 pb-12 border-t border-rose-light/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Info */}
          <div className="space-y-8">
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-display font-medium tracking-[0.3em] uppercase">
                Makary <span className="text-accent italic font-light">Collection</span>
              </h2>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-xs font-light">
              Crafting elegance through modest fashion. We provide premium hijabs for the modern woman who values style and quality.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-muted hover:text-primary transition-colors"><Instagram size={18} strokeWidth={1.5} /></a>
              <a href="#" className="text-muted hover:text-primary transition-colors"><Facebook size={18} strokeWidth={1.5} /></a>
              <a href="#" className="text-muted hover:text-primary transition-colors"><Twitter size={18} strokeWidth={1.5} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent">The Shop</h4>
            <div className="flex flex-col space-y-4">
              <Link to="/products" className="text-sm font-light text-muted hover:text-primary transition-colors tracking-widest">New Arrivals</Link>
              <Link to="/products/Bestsellers" className="text-sm font-light text-muted hover:text-primary transition-colors tracking-widest">Best Sellers</Link>
              <Link to="/products/Chiffon" className="text-sm font-light text-muted hover:text-primary transition-colors tracking-widest">Chiffon Series</Link>
              <Link to="/products/Silk" className="text-sm font-light text-muted hover:text-primary transition-colors tracking-widest">Silk Collection</Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent">Concierge</h4>
            <div className="flex flex-col space-y-4">
              <Link to="/shipping" className="text-sm font-light text-muted hover:text-primary transition-colors tracking-widest">Shipping & Delivery</Link>
              <Link to="/returns" className="text-sm font-light text-muted hover:text-primary transition-colors tracking-widest">Returns & Exchanges</Link>
              <Link to="/care" className="text-sm font-light text-muted hover:text-primary transition-colors tracking-widest">Hijab Care Guide</Link>
              <Link to="/contact" className="text-sm font-light text-muted hover:text-primary transition-colors tracking-widest">Contact Us</Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent">Boutique</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 text-muted text-sm font-light leading-relaxed tracking-widest">
                <MapPin size={18} strokeWidth={1} className="mt-1 flex-shrink-0" />
                <span>123 Elegance Lane,<br />Fashion District, London</span>
              </div>
              <div className="flex items-center space-x-4 text-muted text-sm font-light tracking-widest">
                <Phone size={18} strokeWidth={1} />
                <span>+44 20 7946 0958</span>
              </div>
              <div className="flex items-center space-x-4 text-muted text-sm font-light tracking-widest">
                <Mail size={18} strokeWidth={1} />
                <span>hello@makary.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-rose-light/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted font-medium">
            © {new Date().getFullYear()} MAKARY COLLECTION. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8">
            <Link to="/privacy" className="text-[9px] uppercase tracking-widest text-muted hover:text-primary">Privacy Policy</Link>
            <Link to="/terms" className="text-[9px] uppercase tracking-widest text-muted hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
