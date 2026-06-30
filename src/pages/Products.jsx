import React, { useState, useEffect } from 'react';
import { initialProducts } from '../data/initialProducts';
import { ShieldAlert, ArrowRight, Tag, Settings, Eye, Landmark } from 'lucide-react';
import AdminProductPanel from '../components/AdminProductPanel';

export default function Products({ onInquiryRequest }) {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProductDetails, setSelectedProductDetails] = useState(null);

  // Load products from localStorage or fall back to initialProducts
  useEffect(() => {
    const stored = localStorage.getItem('marble_products');
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      localStorage.setItem('marble_products', JSON.stringify(initialProducts));
      setProducts(initialProducts);
    }
  }, []);

  const handleProductsUpdate = (updatedProducts) => {
    setProducts(updatedProducts);
  };

  const categories = ['All', 'Marble Slabs', 'Marble Tiles', 'Flooring Marble', 'Kitchen Countertops', 'Bathroom Marble', 'Custom Projects'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="relative pt-24 min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-b from-marble-dark to-marble-black border-b border-marble-gold/10 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">Exquisite Collections</span>
          <h1 className="text-4xl md:text-6xl font-serif text-marble-light">Our Marble Collections</h1>
          <p className="text-marble-light/60 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Browse our standard collection of white and black Pakistani marbles, slabs, and precision tiles. Customize dimensions and finishes to fit your project design.
          </p>
        </div>
      </section>

      {/* Admin Panel Trigger */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex justify-end">
        <button
          onClick={() => setIsAdminOpen(true)}
          className="flex items-center gap-2 px-4 py-2 border border-marble-gold/20 hover:border-marble-gold/60 rounded text-xs font-semibold uppercase tracking-widest text-marble-gold transition-colors duration-300"
        >
          <Settings className="h-4 w-4" /> Catalog Manager (Admin Panel)
        </button>
      </div>

      {/* Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap justify-center gap-2 border-b border-marble-gold/10 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all duration-300 rounded ${
                activeCategory === cat 
                  ? 'border-marble-gold text-marble-gold bg-marble-gold/5 font-semibold' 
                  : 'border-transparent text-marble-light/60 hover:text-marble-light hover:border-marble-gold/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-marble-gold/15 rounded-lg max-w-xl mx-auto space-y-4">
            <ShieldAlert className="h-10 w-10 text-marble-gold/50 mx-auto" />
            <h3 className="font-serif text-lg text-marble-light">No Products Listed</h3>
            <p className="text-xs text-marble-light/50 max-w-xs mx-auto">
              There are no products cataloged under the "{activeCategory}" category. Click Catalog Manager to add new items.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div 
                key={product.id} 
                className="gold-card flex flex-col h-full bg-marble-dark/40 border border-marble-gold/10 rounded-lg overflow-hidden group transition duration-300"
              >
                {/* Product Image */}
                <div className="relative h-64 overflow-hidden border-b border-marble-gold/10">
                  <img 
                    src={`/images/${product.image || 'hero_marble.jpg'}`} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.8]"
                  />
                  <div className="absolute top-4 left-4 bg-marble-black/90 border border-marble-gold/40 px-3 py-1 rounded text-[10px] uppercase font-bold tracking-widest text-marble-gold">
                    {product.type}
                  </div>
                  
                  {/* Quick Detail View Overlay Button */}
                  <button 
                    onClick={() => setSelectedProductDetails(product)}
                    className="absolute inset-0 bg-marble-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-semibold transition-opacity duration-300"
                  >
                    <Eye className="h-4 w-4 text-marble-gold" /> Inspect Stone
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase tracking-widest text-marble-light/40 flex items-center gap-1 font-semibold">
                      <Tag className="h-3 w-3 text-marble-gold/60" /> {product.category}
                    </span>
                    <h3 className="font-serif text-lg text-marble-light group-hover:text-marble-gold transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-xs text-marble-light/60 font-sans leading-relaxed line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-marble-gold/10 flex items-center justify-between">
                    <button
                      onClick={() => onInquiryRequest(product.category)}
                      className="w-full py-2.5 bg-marble-black hover:bg-marble-gold/10 border border-marble-gold/30 hover:border-marble-gold text-[10px] font-bold uppercase tracking-widest rounded text-marble-gold hover:text-marble-light transition-all duration-300 text-center"
                    >
                      Inquire Wholesale Rates
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Admin Panel Modal Overlay */}
      {isAdminOpen && (
        <AdminProductPanel 
          onClose={() => setIsAdminOpen(false)} 
          onProductsChange={handleProductsUpdate}
        />
      )}

      {/* Product Detail Lightbox Modal */}
      {selectedProductDetails && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-marble-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-3xl w-full bg-marble-dark border border-marble-gold/40 rounded-xl overflow-hidden shadow-2xl relative">
            <button 
              onClick={() => setSelectedProductDetails(null)}
              className="absolute top-4 right-4 bg-marble-black border border-marble-gold/20 text-marble-light p-1.5 rounded hover:text-marble-gold transition-colors duration-300"
            >
              ✕
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-72 md:h-full min-h-[300px]">
                <img 
                  src={`/images/${selectedProductDetails.image}`} 
                  alt={selectedProductDetails.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 space-y-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Landmark className="h-4 w-4 text-marble-gold" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-marble-gold">{selectedProductDetails.type}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-marble-light">{selectedProductDetails.name}</h3>
                  <div className="w-10 h-[1px] bg-marble-gold" />
                  <p className="text-xs text-marble-light/65 leading-relaxed font-sans">{selectedProductDetails.description}</p>
                </div>
                
                <div className="space-y-3">
                  <div className="text-xs text-marble-light/50 font-sans">
                    <span className="font-semibold text-marble-gold">Category:</span> {selectedProductDetails.category} <br />
                    <span className="font-semibold text-marble-gold">Origin:</span> Pakistan quarries <br />
                    <span className="font-semibold text-marble-gold">Edge Profile:</span> Square / Bullnose / Chamfered <br />
                    <span className="font-semibold text-marble-gold">Finishes Available:</span> Mirror Polished, Honed, Brushed
                  </div>

                  <button
                    onClick={() => {
                      onInquiryRequest(selectedProductDetails.category);
                      setSelectedProductDetails(null);
                    }}
                    className="w-full py-3 bg-gold-gradient text-marble-black text-xs font-bold uppercase tracking-widest rounded hover:brightness-110 transition duration-300"
                  >
                    Send Special Specifications
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
