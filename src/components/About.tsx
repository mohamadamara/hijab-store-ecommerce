import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, ShieldCheck, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="bg-secondary min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=2000" 
            alt="Textile Craftsmanship" 
            className="w-full h-full object-cover brightness-75 scale-110"
          />
          <div className="absolute inset-0 bg-dark/20" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-accent uppercase tracking-[0.6em] text-xs mb-6 block font-bold">A Legacy of Modesty</span>
            <h1 className="text-5xl md:text-8xl font-display text-white italic">Our Story</h1>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-32 px-6 max-w-5xl mx-auto">
        <div className="text-center space-y-12">
          <span className="text-primary uppercase tracking-[0.4em] text-[10px] font-bold block">The Makary Ethos</span>
          <h2 className="text-4xl md:text-6xl font-display leading-tight">
            Elevating the <span className="italic font-light">Everyday</span> <br /> into a Moment of Grace.
          </h2>
          <p className="text-muted text-lg leading-relaxed font-light italic">
            Makary Collection was founded in Germany with a simple yet profound mission: to provide Muslim women with hijabs that don't just cover, but celebrate. We believe that modesty and high-fashion are not mutually exclusive, but rather beautiful partners in expression.
          </p>
          <div className="w-20 h-[1px] bg-accent mx-auto" />
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {[
            { 
              icon: Sparkles, 
              title: "Uncompromising Quality", 
              desc: "From the finest silk to the softest cotton, we source only premium materials." 
            },
            { 
              icon: Heart, 
              title: "Designed with Love", 
              desc: "Every color and pattern is hand-selected to complement a diverse range of styles." 
            },
            { 
              icon: ShieldCheck, 
              title: "Ethical Production", 
              desc: "We ensure fair practices in every step of our supply chain." 
            },
            { 
              icon: Globe, 
              title: "Global Community", 
              desc: "Inspired by textures and stories from around the world." 
            }
          ].map((value, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center space-y-6 group"
            >
              <div className="w-16 h-16 bg-secondary/80 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <value.icon size={24} strokeWidth={1.2} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest">{value.title}</h3>
              <p className="text-muted text-sm font-light leading-relaxed italic">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Founder Section */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-24">
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Founder" 
                className="w-full h-[600px] object-cover shadow-2xl skew-x-1"
              />
            </motion.div>
            <div className="absolute inset-0 border-2 border-accent/20 translate-x-6 translate-y-6 -z-10 skew-x-1" />
          </div>
          <div className="w-full lg:w-1/2 space-y-10">
            <span className="text-accent uppercase tracking-[0.4em] text-[10px] font-bold block">A Founder's Vision</span>
            <h2 className="text-5xl font-display italic leading-tight">Crafting a New Narrative.</h2>
            <p className="text-muted text-lg leading-relaxed font-light italic">
              "I wanted to create a brand that speaks to the multifaceted lives we lead. As women, we are professionals, mothers, artists, and explorers. Makary Collection is for those who move through the world with faith and style, never compromising on either."
            </p>
            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-widest text-primary">Maryam Al-Makary</p>
              <p className="text-[10px] uppercase tracking-widest text-muted">Creative Director & Founder</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-dark text-white text-center px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-4xl md:text-6xl font-display italic">Experience the Collection</h2>
          <p className="text-secondary/60 text-lg font-light tracking-wide italic">
            Join thousands of women who have found their perfect expression.
          </p>
          <div className="pt-6">
            <Link to="/products" className="btn-primary inline-flex items-center group !bg-secondary !text-dark hover:!bg-primary hover:!text-white border-none py-5 px-12">
              Start Your Journey <ArrowRight size={18} className="ml-3 group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
