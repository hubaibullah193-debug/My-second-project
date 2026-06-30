import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pickaxe, Scissors, Sparkles, ClipboardCheck, PackageCheck, Ship, ChevronRight, Landmark } from 'lucide-react';

export default function Manufacturing() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "01",
      title: "Block Selection & Quarrying",
      icon: Pickaxe,
      image: "hero_marble.jpg",
      summary: "Selecting high-density, crack-free raw marble blocks straight from our Mohmand quarries.",
      details: "Our sourcing team inspects the quarry face daily. We select marble blocks based on veining density, crystalline uniformity, and structural integrity. Blocks are carefully excavated using diamond wire saws to prevent micro-fissures that often occur during traditional blasting."
    },
    {
      num: "02",
      title: "Gangsaw Slab Cutting",
      icon: Scissors,
      image: "factory_interior.jpg",
      summary: "Slicing massive mountain blocks into uniform 2cm and 3cm slabs.",
      details: "Raw blocks are transported to our gang saw lines, where automated diamond gang saws slice the stones using custom water cooling channels. This ensures precise thickness tolerances of +/-0.5mm across the entire length of the slab, crucial for flat building layouts."
    },
    {
      num: "03",
      title: "Vacuum Resin & Polishing",
      icon: Sparkles,
      image: "black_gold_marble.jpg",
      summary: "Treating natural pores and polishing slabs to an ultra-high gloss finish.",
      details: "Slabs are treated with high-grade epoxy resins under vacuum to fill any microscopic natural pores. Once cured, they go through a 16-head automatic polishing line that gradually buffs the stone with diamond abrasive pads, achieving a mirror-like light reflection index of 90+."
    },
    {
      num: "04",
      title: "Rigid Quality Inspection",
      icon: ClipboardCheck,
      image: "hero_marble.jpg",
      summary: "Checking slab dimensions, polish uniformity, and vein booking.",
      details: "Every finished slab is dry-laid under specialized inspectors who check for shade variations, micro-pores, thickness precision, and structural integrity. Slabs are graded into Premium, Commercial, or Standard options to ensure the client receives exactly what they ordered."
    },
    {
      num: "05",
      title: "Secure Wood Packaging",
      icon: PackageCheck,
      image: "black_gold_marble.jpg",
      summary: "Securing slabs inside heavy-duty, fumigated pine wood bundles.",
      details: "To prevent marble from scratching or breaking during maritime transit, we package slabs inside heavy-duty, iron-braced pine wood A-frames. The wood is fumigated according to international phytosanitary standards, and styrofoam sheets separate each polished surface."
    },
    {
      num: "06",
      title: "Global Ocean Shipping",
      icon: Ship,
      image: "luxury_lobby.jpg",
      summary: "Container loading, port logistics, and international dispatch.",
      details: "Our export department coordinates terminal trucking and sea-freight booking. Wooden bundles are safely loaded into 20ft dry containers using specialized gantry cranes and lashed down with heavy-duty steel bands, ensuring stability on open-ocean routes."
    }
  ];

  return (
    <div className="relative pt-24 min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-b from-marble-dark to-marble-black border-b border-marble-gold/10 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">Technical Precision</span>
          <h1 className="text-4xl md:text-6xl font-serif text-marble-light">Manufacturing Process</h1>
          <p className="text-marble-light/60 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            From the raw quarries of Mohmand Gandaw to high-precision polishing lines, explore the detailed steps we take to craft international grade natural marble.
          </p>
        </div>
      </section>

      {/* Interactive Step Navigator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-12">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-4 border rounded-lg text-left transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  activeStep === idx 
                    ? 'border-marble-gold bg-marble-gold/5 shadow-md shadow-marble-gold/5' 
                    : 'border-marble-gold/15 bg-marble-dark/30 hover:border-marble-gold/40'
                }`}
              >
                <span className="text-xs font-mono font-bold text-marble-gold/50">{step.num}</span>
                <div className="my-4">
                  <Icon className={`h-6 w-6 ${activeStep === idx ? 'text-marble-gold' : 'text-marble-light/60'}`} />
                </div>
                <span className={`text-[10px] uppercase font-bold tracking-wider ${activeStep === idx ? 'text-marble-gold' : 'text-marble-light/80'}`}>
                  {step.title.split(' ')[0]} {/* Short name */}
                </span>
                
                {/* Active Indicator Line */}
                {activeStep === idx && (
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-marble-gold" />
                )}
              </button>
            );
          })}
        </div>

        {/* Step Detail Card */}
        <div className="bg-marble-dark/40 border border-marble-gold/15 rounded-xl overflow-hidden shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Image Side */}
              <div className="h-80 lg:h-full min-h-[350px] relative">
                <img 
                  src={`/images/${steps[activeStep].image}`} 
                  alt={steps[activeStep].title} 
                  className="w-full h-full object-cover filter brightness-[0.7]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-marble-black/70 to-transparent lg:hidden" />
                <div className="absolute top-6 left-6 bg-marble-black/90 border border-marble-gold/30 w-12 h-12 rounded-full flex items-center justify-center font-serif text-xl font-bold text-marble-gold shadow-md">
                  {steps[activeStep].num}
                </div>
              </div>

              {/* Text Side */}
              <div className="p-8 md:p-12 flex flex-col justify-between space-y-8 bg-gradient-to-br from-marble-dark to-[#0E0E0E]">
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-widest text-marble-gold font-bold flex items-center gap-1.5">
                    <Landmark className="h-4 w-4" /> Jamal Shah Factory Standard
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-marble-light">{steps[activeStep].title}</h3>
                  <div className="w-12 h-[1px] bg-marble-gold" />
                  <p className="text-sm font-semibold text-marble-gold/80 leading-relaxed italic">
                    "{steps[activeStep].summary}"
                  </p>
                  <p className="text-xs md:text-sm text-marble-light/70 leading-relaxed font-sans font-light">
                    {steps[activeStep].details}
                  </p>
                </div>

                <div className="pt-6 border-t border-marble-gold/10 flex items-center justify-between">
                  <span className="text-[10px] text-marble-light/40 uppercase tracking-widest">
                    Next step: {steps[(activeStep + 1) % steps.length].title}
                  </span>
                  
                  <button
                    onClick={() => setActiveStep((activeStep + 1) % steps.length)}
                    className="flex items-center gap-1 text-xs text-marble-gold hover:text-marble-light transition-colors duration-300 font-semibold uppercase tracking-wider"
                  >
                    Next Process <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* QC Guarantee Section */}
      <section className="py-20 bg-[#080808] border-t border-marble-gold/10">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-serif text-3xl text-marble-light">Export Packing Specifications</h2>
          <p className="text-xs md:text-sm text-marble-light/60 max-w-xl mx-auto leading-relaxed">
            All our slabs and tiles are packed in heat-treated ISPM15 fumigated wooden bundles. We pack approximately 7 bundles per 20ft container (approx 350-400 sq. meters of 2cm marble) with a total cargo capacity limit of 21 to 28 tons depending on destination port regulations.
          </p>
        </div>
      </section>
    </div>
  );
}
