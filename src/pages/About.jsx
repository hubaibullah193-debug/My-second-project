import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Cpu, CheckSquare, Globe, Heart } from 'lucide-react';

export default function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="relative pt-24 min-h-screen">
      {/* Header Banner */}
      <section className="py-20 bg-gradient-to-b from-marble-dark to-marble-black border-b border-marble-gold/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-4 text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">Crafting Stone Since 2006</span>
          <h1 className="text-4xl md:text-6xl font-serif text-marble-light">About Our Factory</h1>
          <p className="text-marble-light/50 text-sm uppercase tracking-wider max-w-md mx-auto">
            Blending natural resources with cutting-edge craftsmanship
          </p>
        </div>
      </section>

      {/* Main Story & History */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* History Content */}
          <div className="space-y-6">
            <h2 className="text-3xl font-serif text-marble-gold">Our Legacy & Mission</h2>
            <p className="text-marble-light/70 leading-relaxed text-sm">
              Established in Distt Mohmand Gandaw, Pakistan, **Jamal Shah Marble Factory** started as a small local processing unit. Over the past two decades, we have expanded into a state-of-the-art marble processing and export facility, renowned for the quality of our Pakistani White and Black marble varieties.
            </p>
            <p className="text-marble-light/70 leading-relaxed text-sm">
              Our location in Mohmand puts us at the epicenter of Pakistan's richest stone quarries. This allows us to source premium grade raw marble blocks directly, reducing transit defects and ensuring competitive pricing for our international clients in the Middle East, Europe, and Asia.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l border-marble-gold pl-4 space-y-1">
                <span className="font-serif text-2xl font-bold text-marble-light">20+</span>
                <span className="text-xs text-marble-light/50 uppercase block">Years Heritage</span>
              </div>
              <div className="border-l border-marble-gold pl-4 space-y-1">
                <span className="font-serif text-2xl font-bold text-marble-light">500k+</span>
                <span className="text-xs text-marble-light/50 uppercase block">Sq Ft Supplied</span>
              </div>
            </div>
          </div>

          {/* History Image */}
          <div className="relative rounded-lg overflow-hidden border border-marble-gold/20 h-96">
            <img 
              src="/images/factory_interior.jpg" 
              alt="Raw block yard" 
              className="w-full h-full object-cover filter brightness-[0.7]"
            />
            <div className="absolute inset-0 bg-marble-black/35" />
          </div>
        </div>
      </section>

      {/* Machinery, QC & Export Cards */}
      <section className="py-20 bg-[#080808] border-y border-marble-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">Our Capability</span>
            <h2 className="text-3xl font-serif">Infrastructure & Standards</h2>
            <div className="w-16 h-[1px] bg-marble-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Machinery */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-marble-dark border border-marble-gold/15 rounded-lg p-8 space-y-4 hover:border-marble-gold transition-colors duration-300 shadow-md"
            >
              <div className="w-12 h-12 bg-marble-gold/10 border border-marble-gold/30 rounded flex items-center justify-center">
                <Cpu className="h-6 w-6 text-marble-gold" />
              </div>
              <h3 className="font-serif text-lg text-marble-light">Advanced Machinery</h3>
              <p className="text-xs text-marble-light/50 leading-relaxed">
                Equipped with automatic multi-blade gang saws, Italian-style calibrating machines, and automated vacuum resin lines to treat natural micro-pores, ensuring structural longevity.
              </p>
            </motion.div>

            {/* Card 2: Quality Control */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-marble-dark border border-marble-gold/15 rounded-lg p-8 space-y-4 hover:border-marble-gold transition-colors duration-300 shadow-md"
            >
              <div className="w-12 h-12 bg-marble-gold/10 border border-marble-gold/30 rounded flex items-center justify-center">
                <CheckSquare className="h-6 w-6 text-marble-gold" />
              </div>
              <h3 className="font-serif text-lg text-marble-light">Triple-Step QC</h3>
              <p className="text-xs text-marble-light/50 leading-relaxed">
                Our quality control technicians manually inspect every slab. We measure thickness tolerances down to 0.5mm, verify gloss levels over 90%, and inspect corners for structural integrity.
              </p>
            </motion.div>

            {/* Card 3: Export Experience */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-marble-dark border border-marble-gold/15 rounded-lg p-8 space-y-4 hover:border-marble-gold transition-colors duration-300 shadow-md"
            >
              <div className="w-12 h-12 bg-marble-gold/10 border border-marble-gold/30 rounded flex items-center justify-center">
                <Globe className="h-6 w-6 text-marble-gold" />
              </div>
              <h3 className="font-serif text-lg text-marble-light">Global Export Experience</h3>
              <p className="text-xs text-marble-light/50 leading-relaxed">
                Familiar with custom clearance protocols, harbor logistics, container fumigation, and sea-freight packing inside reinforced wooden crates to secure stone from damage during transit.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Corporate values */}
      <section className="py-24 max-w-5xl mx-auto px-4 text-center space-y-8">
        <h2 className="font-serif text-3xl text-marble-light">The Jamal Shah Promise</h2>
        <div className="w-12 h-[1px] bg-marble-gold mx-auto" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4">
          <div className="space-y-2">
            <h4 className="font-serif text-lg text-marble-gold">Integrity</h4>
            <p className="text-xs text-marble-light/50 leading-relaxed">Honest cubic volume calculations and transparent material grade reporting on all orders.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-serif text-lg text-marble-gold">Precision</h4>
            <p className="text-xs text-marble-light/50 leading-relaxed">Cutting tolerance matches highest international specifications for seamless site layout.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-serif text-lg text-marble-gold">Sustainability</h4>
            <p className="text-xs text-marble-light/50 leading-relaxed">Responsible quarry waste recycling and water conservation systems within our grinding line.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
