import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-secondary min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <span className="text-accent uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-display italic">Connect with Us</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Contact Details */}
          <div className="space-y-16">
            <div className="space-y-8">
              <h2 className="text-xl font-display uppercase tracking-widest border-b border-rose-light/10 pb-4">Our Studio</h2>
              <p className="text-muted text-lg font-light leading-relaxed italic max-w-md">
                Whether you have a question about our collections, need styling advice, or want to discuss a bespoke order, our concierge is here to assist.
              </p>
            </div>

            <div className="space-y-10">
              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <MapPin size={20} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2">London Boutique</h4>
                  <p className="text-sm text-muted font-light tracking-widest leading-relaxed">123 Elegance Lane,<br />Fashion District, London</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Mail size={20} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2">Digital Correspondence</h4>
                  <p className="text-sm text-muted font-light tracking-widest">hello@makary.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Phone size={20} strokeWidth={1} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2">Direct Connection</h4>
                  <p className="text-sm text-muted font-light tracking-widest">+44 20 7946 0958</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-rose-light/10">
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6">Social Discovery</h4>
              <div className="flex space-x-8">
                <a href="#" className="text-muted hover:text-primary transition-colors"><Instagram size={20} strokeWidth={1} /></a>
                <a href="#" className="text-muted hover:text-primary transition-colors"><Facebook size={20} strokeWidth={1} /></a>
                <a href="#" className="text-muted hover:text-primary transition-colors"><Twitter size={20} strokeWidth={1} /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-12 border border-rose-light/10 shadow-sm relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/50 -z-10 -translate-x-4 translate-y-4" />
            
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Full Name</label>
                  <input type="text" className="input-field w-full" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Email Address</label>
                  <input type="email" className="input-field w-full" placeholder="elegance@example.com" />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Subject</label>
                <select className="input-field w-full bg-transparent appearance-none">
                  <option>General Inquiry</option>
                  <option>Order Status</option>
                  <option>Returns & Exchanges</option>
                  <option>Styling Advice</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-muted mb-3">Your Message</label>
                <textarea rows={6} className="input-field w-full resize-none" placeholder="How can we help you weave your story?"></textarea>
              </div>

              <button className="btn-primary w-full flex items-center justify-center group h-14">
                <span>Send Message</span>
                <Send size={16} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
