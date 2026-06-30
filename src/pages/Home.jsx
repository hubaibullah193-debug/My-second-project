import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Gem, Ship, Cpu, Quote, CheckCircle2 } from 'lucide-react';

export default function Home({ setActivePage }) {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const categories = [
    { name: "Marble Slabs", img: "/images/hero_marble.jpg", count: "12+ Types" },
    { name: "Marble Tiles", img: "/images/black_gold_marble.jpg", count: "18+ Sizes" },
    { name: "Kitchen Countertops", img: "/images/hero_marble.jpg", count: "Bespoke Edges" },
    { name: "Flooring Marble", img: "/images/luxury_lobby.jpg", count: "Polished / Honed" }
  ];

  return (
    <div className="relative pt-16">
      {/* Hero Section */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Fullscreen background marble image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero_marble.jpg" 
            alt="Jamal Shah Marble Factory Slab background" 
            className="w-full h-full object-cover filter brightness-[0.25]"
          />
          {/* Gold & Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-marble-black via-marble-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-marble-black/80 via-transparent to-marble-black/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6 sm:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 border border-marble-gold/30 px-4 py-1.5 rounded-full bg-marble-black/40 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-marble-gold animate-pulse" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-marble-gold">
              Global Stone Exporter & Manufacturer
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3xl sm:text-5xl md:text-7xl font-bold leading-tight"
          >
            Premium Quality Marble <br />
            <span className="text-gold-gradient">From Our Factory To The World</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-marble-light/70 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans font-light"
          >
            Jamal Shah Marble Factory manufactures high-precision white marble, black marble, and custom stone slabs. Directly from the rich reserves of Mohmand, Pakistan to global export markets.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => setActivePage('products')}
              className="w-full sm:w-auto px-8 py-3.5 bg-gold-gradient text-marble-black font-semibold uppercase tracking-widest text-xs rounded-md shadow-lg hover:brightness-115 transition duration-300"
            >
              View Products
            </button>
            <button
              onClick={() => setActivePage('contact')}
              className="w-full sm:w-auto px-8 py-3.5 border border-marble-gold/50 hover:border-marble-gold text-marble-light font-semibold uppercase tracking-widest text-xs rounded-md bg-marble-black/40 backdrop-blur-sm transition duration-300 flex items-center justify-center gap-2 group"
            >
              Request a Quote <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60">
          <span className="text-[10px] uppercase tracking-widest text-marble-light/60">Scroll Down</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-marble-gold to-transparent animate-pulse" />
        </div>
      </section>

      {/* Featured Categories Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">Exquisite Collections</span>
          <h2 className="text-3xl md:text-5xl font-serif">Featured Marble Categories</h2>
          <div className="w-20 h-[1px] bg-marble-gold mx-auto mt-4" />
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              onClick={() => setActivePage('products')}
              className="group relative h-80 rounded-lg overflow-hidden border border-marble-gold/15 cursor-pointer shadow-lg"
            >
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-[0.6]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-marble-black via-marble-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] text-marble-gold uppercase font-bold tracking-widest block mb-1">{cat.count}</span>
                <h3 className="font-serif text-xl text-marble-light group-hover:text-marble-gold transition-colors duration-300">{cat.name}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-[#080808] border-y border-marble-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Box */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-lg overflow-hidden border border-marble-gold/20 h-[500px]"
            >
              <img 
                src="/images/luxury_lobby.jpg" 
                alt="Finest Finished Marble Inlay" 
                className="w-full h-full object-cover filter brightness-[0.7]"
              />
              <div className="absolute inset-0 bg-marble-black/20" />
              <div className="absolute bottom-8 left-8 bg-marble-black/90 border border-marble-gold/30 p-6 rounded backdrop-blur-md max-w-xs">
                <span className="font-serif text-3xl font-bold text-marble-gold block mb-1">100%</span>
                <span className="text-xs uppercase tracking-widest text-marble-light/80 font-semibold">Genuine Natural Mountain Marble</span>
              </div>
            </motion.div>

            {/* Content Box */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">The Factory Standard</span>
                <h2 className="text-3xl md:text-5xl font-serif">Uncompromised Precision, Flawless Quality</h2>
                <p className="text-marble-light/60 text-sm leading-relaxed">
                  We supply natural marble, quarried using modern technologies that prevent cracks and fissures, followed by cutting-edge polishing techniques.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: ShieldCheck, title: "Rigid Quality Inspection", desc: "Every slab passes visual and ultrasonic inspections for density and zero micro-cracks." },
                  { icon: Gem, title: "Premium Stone Reserves", desc: "Direct quarry control in Mohmand guarantees access to first-choice blocks only." },
                  { icon: Ship, title: "Global Logistics Network", desc: "Expert packaging and container securing systems ensure safe maritime transport worldwide." },
                  { icon: Cpu, title: "State-of-the-Art Italian Machinery", desc: "High-precision automated bridge saws for flat surfaces and perfect slab dimensions." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <item.icon className="h-6 w-6 text-marble-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-base font-bold text-marble-light">{item.title}</h4>
                      <p className="text-xs text-marble-light/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Factory Capacity Stats */}
      <section className="py-20 bg-marble-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "50K+", label: "Sq. Ft. Monthly Capacity" },
              { num: "15+", label: "Global Export Destinations" },
              { num: "20+", label: "Years Quarry Heritage" },
              { num: "100%", label: "Satisfaction Guarantee" }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="space-y-2 border-r border-marble-gold/10 last:border-0"
              >
                <div className="font-serif text-4xl sm:text-6xl font-bold text-gold-gradient">{stat.num}</div>
                <div className="text-xs uppercase tracking-widest text-marble-light/55">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#080808] border-t border-marble-gold/10">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-serif">Trusted by Global Builders</h2>
            <div className="w-20 h-[1px] bg-marble-gold mx-auto mt-4" />
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative px-8 sm:px-16"
          >
            <Quote className="h-12 w-12 text-marble-gold/20 absolute -top-8 left-4 sm:left-10" />
            <div className="space-y-6">
              <p className="text-lg sm:text-xl italic font-sans font-light leading-relaxed text-marble-light/85">
                "The white marble slabs supplied by Jamal Shah Marble Factory were absolutely stunning. The polishing is highly reflective and the dimension consistency was flawless. They made our luxury villa project in Qatar look magnificent. High export shipping standards!"
              </p>
              <div>
                <span className="font-serif text-base font-bold text-marble-gold block">Ahmad Al-Saeed</span>
                <span className="text-xs uppercase tracking-widest text-marble-light/40">Al-Saeed Development, Doha Qatar</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative py-24 overflow-hidden border-t border-marble-gold/10">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/factory_interior.jpg" 
            alt="Marble Factory" 
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
          <div className="absolute inset-0 bg-marble-black/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-gold-gradient">
            Start Your Custom Marble Project
          </h2>
          <p className="text-sm md:text-base text-marble-light/70 max-w-xl mx-auto leading-relaxed">
            Get in touch with our export office today. We provide detailed volumetric quotes, shipping container scheduling, and catalog samples.
          </p>
          <div className="pt-4">
            <button
              onClick={() => setActivePage('contact')}
              className="px-8 py-3.5 bg-gold-gradient text-marble-black font-semibold uppercase tracking-widest text-xs rounded-md shadow-lg hover:brightness-110 transition duration-300"
            >
              Get a Customized Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
