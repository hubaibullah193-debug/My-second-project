import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';

export default function InquiryForm({ initialProduct = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    productCategory: initialProduct || 'Marble Slabs',
    quantity: '',
    quantityUnit: 'Sq Ft',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const productCategories = [
    'Marble Slabs',
    'Marble Tiles',
    'Flooring Marble',
    'Kitchen Countertops',
    'Bathroom Marble',
    'Custom Marble Projects'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate luxury API response delay
    setTimeout(() => {
      // Save to localStorage so admin panel can display it
      const existingInquiries = JSON.parse(localStorage.getItem('marble_inquiries') || '[]');
      const newInquiry = {
        id: Date.now(),
        ...formData,
        date: new Date().toLocaleDateString(),
        status: 'New'
      };
      localStorage.setItem('marble_inquiries', JSON.stringify([newInquiry, ...existingInquiries]));

      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        productCategory: 'Marble Slabs',
        quantity: '',
        quantityUnit: 'Sq Ft',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="relative p-6 sm:p-10 bg-marble-black/60 border border-marble-gold/20 rounded-xl backdrop-blur-md max-w-2xl mx-auto shadow-2xl overflow-hidden">
      {/* Decorative Gold Radial Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-marble-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-marble-gold/10 blur-3xl pointer-events-none" />

      {isSuccess ? (
        <div className="text-center py-12 px-4 space-y-6 animate-fade-in">
          <div className="flex justify-center">
            <CheckCircle2 className="h-16 w-16 text-marble-gold animate-bounce" />
          </div>
          <h3 className="font-serif text-2xl md:text-3xl text-gold-gradient font-bold">
            Inquiry Submitted Successfully
          </h3>
          <p className="text-marble-light/75 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Thank you for reaching out to Jamal Shah Marble Factory. Our export sales representative will review your requirements and contact you via WhatsApp or Email within 24 hours.
          </p>
          <button
            onClick={() => setIsSuccess(false)}
            className="px-6 py-2 border border-marble-gold/30 hover:border-marble-gold text-xs font-semibold uppercase tracking-widest text-marble-light rounded-full transition-colors duration-300"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center pb-2">
            <h3 className="font-serif text-2xl md:text-3xl text-marble-light">
              Global Export Inquiry
            </h3>
            <p className="text-marble-light/50 text-xs uppercase tracking-widest mt-1">
              Get detailed catalog & customized wholesale rates
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full bg-marble-dark/80 border border-marble-beigeDark/20 focus:border-marble-gold focus:ring-1 focus:ring-marble-gold rounded-lg px-4 py-3 text-sm text-marble-light placeholder-marble-light/35 outline-none transition-all duration-300"
              />
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="example@domain.com"
                className="w-full bg-marble-dark/80 border border-marble-beigeDark/20 focus:border-marble-gold focus:ring-1 focus:ring-marble-gold rounded-lg px-4 py-3 text-sm text-marble-light placeholder-marble-light/35 outline-none transition-all duration-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Phone/WhatsApp Number */}
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-marble-dark/80 border border-marble-beigeDark/20 focus:border-marble-gold focus:ring-1 focus:ring-marble-gold rounded-lg px-4 py-3 text-sm text-marble-light placeholder-marble-light/35 outline-none transition-all duration-300"
              />
            </div>

            {/* Marble Product Category */}
            <div>
              <label htmlFor="productCategory" className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">
                Interested Product
              </label>
              <select
                id="productCategory"
                name="productCategory"
                value={formData.productCategory}
                onChange={handleChange}
                className="w-full bg-marble-dark/85 border border-marble-beigeDark/20 focus:border-marble-gold focus:ring-1 focus:ring-marble-gold rounded-lg px-4 py-3 text-sm text-marble-light outline-none transition-all duration-300"
              >
                {productCategories.map((category) => (
                  <option key={category} value={category} className="bg-marble-black text-marble-light">
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quantity Requirement */}
          <div>
            <label htmlFor="quantity" className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">
              Approximate Quantity
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="e.g. 5000"
                className="w-full bg-marble-dark/80 border border-marble-beigeDark/20 focus:border-marble-gold focus:ring-1 focus:ring-marble-gold rounded-lg px-4 py-3 text-sm text-marble-light placeholder-marble-light/35 outline-none transition-all duration-300"
              />
              <select
                name="quantityUnit"
                value={formData.quantityUnit}
                onChange={handleChange}
                className="bg-marble-dark/85 border border-marble-beigeDark/20 focus:border-marble-gold rounded-lg px-3 py-3 text-sm text-marble-light outline-none"
              >
                <option value="Sq Ft">Sq Ft</option>
                <option value="Sq M">Sq M</option>
                <option value="Tons">Tons (Raw Block)</option>
                <option value="Containers">Containers</option>
              </select>
            </div>
          </div>

          {/* Message / Project Specifications */}
          <div>
            <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-widest text-marble-gold/80 mb-2">
              Project Details & Requirements
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Please describe dimensions, polishing options, edge profile, or custom project designs..."
              className="w-full bg-marble-dark/80 border border-marble-beigeDark/20 focus:border-marble-gold focus:ring-1 focus:ring-marble-gold rounded-lg px-4 py-3 text-sm text-marble-light placeholder-marble-light/35 outline-none transition-all duration-300 resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full group py-3.5 bg-gold-gradient text-marble-black font-semibold text-center uppercase tracking-widest rounded-lg text-sm hover:brightness-110 active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Processing Inquiry...
              </>
            ) : (
              <>
                Submit Commercial Inquiry <Send className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
