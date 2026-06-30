import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, ShieldCheck, Mail, Phone, Calendar, Info, X } from 'lucide-react';

export default function AdminProductPanel({ onClose, onProductsChange }) {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Marble Slabs',
    type: 'White Marble',
    description: '',
    image: 'hero_marble.jpg'
  });

  // Default options for images in our system
  const imageOptions = [
    { label: 'White Calacatta Marble', value: 'hero_marble.jpg' },
    { label: 'Black Gold Marble', value: 'black_gold_marble.jpg' },
    { label: 'Modern Factory Interior', value: 'factory_interior.jpg' },
    { label: 'Luxury Lobby / Floor', value: 'luxury_lobby.jpg' }
  ];

  // Load from local storage on mount
  useEffect(() => {
    const storedProducts = localStorage.getItem('marble_products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    }
    
    const storedInquiries = localStorage.getItem('marble_inquiries');
    if (storedInquiries) {
      setInquiries(JSON.parse(storedInquiries));
    }
  }, []);

  const handleSaveProduct = (e) => {
    e.preventDefault();
    let updatedProducts = [];
    
    if (editingProduct) {
      // Edit
      updatedProducts = products.map((p) => 
        p.id === editingProduct.id ? { ...p, ...formData } : p
      );
      setEditingProduct(null);
    } else {
      // Add
      const newProduct = {
        id: Date.now(),
        ...formData
      };
      updatedProducts = [newProduct, ...products];
    }
    
    setProducts(updatedProducts);
    localStorage.setItem('marble_products', JSON.stringify(updatedProducts));
    if (onProductsChange) onProductsChange(updatedProducts);
    
    // Reset Form
    setFormData({
      name: '',
      category: 'Marble Slabs',
      type: 'White Marble',
      description: '',
      image: 'hero_marble.jpg'
    });
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      type: product.type,
      description: product.description,
      image: product.image
    });
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const updatedProducts = products.filter((p) => p.id !== id);
      setProducts(updatedProducts);
      localStorage.setItem('marble_products', JSON.stringify(updatedProducts));
      if (onProductsChange) onProductsChange(updatedProducts);
    }
  };

  const handleDeleteInquiry = (id) => {
    if (window.confirm("Are you sure you want to delete this inquiry?")) {
      const updatedInquiries = inquiries.filter((inq) => inq.id !== id);
      setInquiries(updatedInquiries);
      localStorage.setItem('marble_inquiries', JSON.stringify(updatedInquiries));
    }
  };

  const handleToggleInquiryStatus = (id) => {
    const updatedInquiries = inquiries.map((inq) => 
      inq.id === id ? { ...inq, status: inq.status === 'New' ? 'Contacted' : 'New' } : inq
    );
    setInquiries(updatedInquiries);
    localStorage.setItem('marble_inquiries', JSON.stringify(updatedInquiries));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-marble-black/95 backdrop-blur-md pt-20 px-4 md:px-10 pb-10">
      <div className="max-w-6xl mx-auto bg-marble-dark border border-marble-gold/30 rounded-xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-marble-black px-6 py-4 border-b border-marble-gold/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-marble-gold" />
            <h2 className="font-serif text-xl text-gold-gradient font-bold tracking-wider">
              Jamal Shah Admin Portal
            </h2>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 border border-marble-gold/20 rounded hover:bg-marble-gold/10 hover:text-marble-gold transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-marble-gold/10 bg-[#0E0E0E]">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all ${
              activeTab === 'products' ? 'text-marble-gold bg-marble-dark border-t-2 border-marble-gold' : 'text-marble-light/60 hover:text-marble-light'
            }`}
          >
            Manage Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-6 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all relative ${
              activeTab === 'inquiries' ? 'text-marble-gold bg-marble-dark border-t-2 border-marble-gold' : 'text-marble-light/60 hover:text-marble-light'
            }`}
          >
            Inquiry Leads ({inquiries.length})
            {inquiries.some(i => i.status === 'New') && (
              <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-marble-gold animate-pulse" />
            )}
          </button>
        </div>

        <div className="p-6 md:p-8">
          {activeTab === 'products' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Product Form */}
              <div className="bg-marble-black/40 border border-marble-gold/10 rounded-lg p-6 h-fit">
                <h3 className="font-serif text-lg text-marble-light mb-4">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h3>
                <form onSubmit={handleSaveProduct} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">Product Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Pak Onyx Green Marble"
                      className="w-full bg-marble-dark border border-marble-beigeDark/10 focus:border-marble-gold rounded px-3 py-2 text-sm outline-none text-marble-light placeholder-marble-light/30"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-marble-dark border border-marble-beigeDark/10 rounded px-2 py-2 text-xs text-marble-light"
                      >
                        <option value="Marble Slabs">Marble Slabs</option>
                        <option value="Marble Tiles">Marble Tiles</option>
                        <option value="Flooring Marble">Flooring Marble</option>
                        <option value="Kitchen Countertops">Kitchen Countertops</option>
                        <option value="Bathroom Marble">Bathroom Marble</option>
                        <option value="Custom Marble Projects">Custom Projects</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">Color / Type</label>
                      <input
                        type="text"
                        required
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        placeholder="e.g. Polished / Onyx"
                        className="w-full bg-marble-dark border border-marble-beigeDark/10 focus:border-marble-gold rounded px-3 py-2 text-sm outline-none text-marble-light"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">Showcase Visual</label>
                    <select
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full bg-marble-dark border border-marble-beigeDark/10 rounded px-2 py-2 text-xs text-marble-light"
                    >
                      {imageOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">Description</label>
                    <textarea
                      rows="3"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Product details, finish descriptions, sizes, etc."
                      className="w-full bg-marble-dark border border-marble-beigeDark/10 focus:border-marble-gold rounded px-3 py-2 text-sm outline-none text-marble-light placeholder-marble-light/30 resize-none"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-gold-gradient text-marble-black text-xs font-semibold uppercase tracking-widest rounded transition hover:brightness-110"
                    >
                      {editingProduct ? "Update Catalog" : "Add to Catalog"}
                    </button>
                    {editingProduct && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(null);
                          setFormData({ name: '', category: 'Marble Slabs', type: 'White Marble', description: '', image: 'hero_marble.jpg' });
                        }}
                        className="px-3 border border-marble-light/20 hover:border-marble-light rounded text-xs"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Product List */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="font-serif text-lg text-marble-light flex items-center justify-between">
                  <span>Current Catalog Showcase</span>
                  <span className="text-xs font-sans text-marble-gold/80 font-normal">Products managed reflect instantly on the products page</span>
                </h3>

                <div className="border border-marble-gold/10 rounded-lg overflow-hidden max-h-[450px] overflow-y-auto">
                  {products.length === 0 ? (
                    <div className="p-12 text-center text-marble-light/40">
                      No products added yet. Standard catalog items are showing in client view because local storage is empty. Add a product to override.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-marble-black/80 text-marble-gold text-xs uppercase tracking-wider border-b border-marble-gold/10">
                          <th className="p-3 pl-4">Item</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Color / Type</th>
                          <th className="p-3 text-right pr-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-marble-gold/10 text-sm text-marble-light/80">
                        {products.map((p) => (
                          <tr key={p.id} className="hover:bg-marble-gold/5 transition">
                            <td className="p-3 pl-4 font-semibold">{p.name}</td>
                            <td className="p-3 text-xs">{p.category}</td>
                            <td className="p-3 text-xs">{p.type}</td>
                            <td className="p-3 text-right pr-4">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => handleEditClick(p)}
                                  className="p-1.5 text-blue-400 hover:text-blue-300 hover:bg-blue-900/10 rounded"
                                  title="Edit"
                                >
                                  <Edit2 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(p.id)}
                                  className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-900/10 rounded"
                                  title="Delete"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Inquiry Panel */
            <div className="space-y-4">
              <h3 className="font-serif text-lg text-marble-light">
                Received Sales & Export Inquiry Leads
              </h3>
              
              {inquiries.length === 0 ? (
                <div className="border border-dashed border-marble-gold/20 rounded-lg p-12 text-center text-marble-light/40">
                  <Info className="h-10 w-10 text-marble-gold/40 mx-auto mb-3" />
                  <p className="font-semibold text-sm">No inquiries received yet.</p>
                  <p className="text-xs text-marble-light/30 mt-1">Submit inquiries through the contact forms on the client site to test this lead dashboard.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[500px] overflow-y-auto pr-2">
                  {inquiries.map((inq) => (
                    <div 
                      key={inq.id} 
                      className={`border p-5 rounded-lg transition duration-300 ${
                        inq.status === 'New' 
                          ? 'border-marble-gold bg-marble-gold/5' 
                          : 'border-marble-gold/10 bg-marble-black/40'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-serif text-base font-bold text-marble-light">{inq.name}</h4>
                          <div className="flex items-center gap-1.5 text-xs text-marble-light/45 mt-0.5">
                            <Calendar className="h-3.5 w-3.5" /> Received: {inq.date}
                          </div>
                        </div>
                        <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded ${
                          inq.status === 'New' ? 'bg-marble-gold text-marble-black' : 'bg-marble-light/10 text-marble-light/60'
                        }`}>
                          {inq.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs border-y border-marble-gold/10 py-3 my-3">
                        <div className="flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-marble-gold" />
                          <a href={`mailto:${inq.email}`} className="hover:text-marble-gold truncate">{inq.email}</a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-marble-gold" />
                          <a href={`tel:${inq.phone}`} className="hover:text-marble-gold">{inq.phone}</a>
                        </div>
                        <div className="col-span-2 text-marble-light/75">
                          <span className="font-semibold text-marble-gold">Product:</span> {inq.productCategory} ({inq.quantity || 'N/A'} {inq.quantityUnit})
                        </div>
                      </div>

                      {inq.message && (
                        <p className="text-xs text-marble-light/65 italic bg-marble-black/20 p-2.5 rounded border border-marble-light/5 mb-4">
                          "{inq.message}"
                        </p>
                      )}

                      <div className="flex justify-between items-center pt-1">
                        <button
                          onClick={() => handleToggleInquiryStatus(inq.id)}
                          className="text-xs text-marble-gold hover:underline font-semibold"
                        >
                          {inq.status === 'New' ? "Mark as Responded" : "Mark as New Lead"}
                        </button>
                        
                        <button
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 font-semibold"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
