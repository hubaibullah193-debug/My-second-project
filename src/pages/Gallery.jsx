import React, { useState } from 'react';
import { Camera, ZoomIn, Eye, Landmark } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filters = ['All', 'Factory & Machinery', 'Marble Quarries', 'Finished Projects'];

  const galleryItems = [
    {
      id: 1,
      title: "Calacatta Block Selection",
      category: "Marble Quarries",
      image: "hero_marble.jpg",
      description: "Carefully selected raw Calacatta blocks from the quarry face, inspected for high density veining."
    },
    {
      id: 2,
      title: "Nero Gold Polished Tiles",
      category: "Finished Projects",
      image: "black_gold_marble.jpg",
      description: "Finished black marble tiles with bookmatched gold vein patterns ready for container dispatch."
    },
    {
      id: 3,
      title: "Automated Bridge Saw Cutting",
      category: "Factory & Machinery",
      image: "factory_interior.jpg",
      description: "State-of-the-art diamond blade gang saw slicing raw mountain blocks into perfect 2cm slab thicknesses."
    },
    {
      id: 4,
      title: "Grand Palace Lobby Flooring",
      category: "Finished Projects",
      image: "luxury_lobby.jpg",
      description: "Stunning bookmatched floor tiles reflecting natural light in a high-end luxury villa lobby."
    },
    {
      id: 5,
      title: "High-Gloss Polishing Line",
      category: "Factory & Machinery",
      image: "factory_interior.jpg",
      description: "Multi-head polishing machine adding a mirror-like finish to Calacatta white marble surfaces."
    },
    {
      id: 6,
      title: "Mohmand Mountain Quarry Face",
      category: "Marble Quarries",
      image: "hero_marble.jpg",
      description: "The primary excavation face in Mohmand, showing clean vertical cuts of premium limestone layers."
    },
    {
      id: 7,
      title: "Luxury Hotel Cladding",
      category: "Finished Projects",
      image: "luxury_lobby.jpg",
      description: "Pakistani white marble custom cut and dry-laid for architectural pillar wall cladding panels."
    },
    {
      id: 8,
      title: "Manual Quality Grading Line",
      category: "Factory & Machinery",
      image: "black_gold_marble.jpg",
      description: "Skilled inspectors examining vein symmetry and grading slab density before packaging."
    }
  ];

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="relative pt-24 min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-b from-marble-dark to-marble-black border-b border-marble-gold/10 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">Visual Tour</span>
          <h1 className="text-4xl md:text-6xl font-serif text-marble-light">Factory & Projects Gallery</h1>
          <p className="text-marble-light/60 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Take a visual tour through our raw quarries, industrial slab production floor, and the finished luxury spaces adorned with our natural stones.
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap justify-center gap-2 border-b border-marble-gold/10 pb-6">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all duration-300 rounded ${
                activeFilter === filter 
                  ? 'border-marble-gold text-marble-gold bg-marble-gold/5 font-semibold' 
                  : 'border-transparent text-marble-light/60 hover:text-marble-light hover:border-marble-gold/20'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Masonry-like Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative h-72 rounded-lg overflow-hidden border border-marble-gold/10 bg-marble-dark/40 shadow-lg cursor-pointer transition duration-300"
            >
              <img 
                src={`/images/${item.image}`} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-[0.7] group-hover:brightness-[0.4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-marble-black via-marble-black/20 to-transparent" />
              
              {/* Hover Icons & Details */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex justify-end">
                  <div className="w-8 h-8 rounded-full border border-marble-gold/40 flex items-center justify-center bg-marble-black/80">
                    <ZoomIn className="h-4 w-4 text-marble-gold" />
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-marble-gold font-bold">{item.category}</span>
                  <h3 className="font-serif text-lg text-marble-light">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-marble-black/95 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-4xl w-full bg-marble-dark border border-marble-gold/30 rounded-xl overflow-hidden shadow-2xl relative">
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 bg-marble-black border border-marble-gold/20 text-marble-light p-1.5 rounded hover:text-marble-gold transition-colors duration-300"
            >
              ✕
            </button>
            <div className="flex flex-col">
              <div className="h-[60vh] max-h-[500px]">
                <img 
                  src={`/images/${lightboxImage.image}`} 
                  alt={lightboxImage.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8 bg-marble-black space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Camera className="h-4 w-4 text-marble-gold" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-marble-gold">{lightboxImage.category}</span>
                  </div>
                </div>
                <h3 className="font-serif text-2xl text-marble-light">{lightboxImage.title}</h3>
                <p className="text-xs text-marble-light/65 leading-relaxed font-sans">{lightboxImage.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
