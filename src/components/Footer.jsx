import React from 'react';
import { Landmark, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ setActivePage }) {
  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-marble-gold/10 text-marble-light/80 pt-16 pb-8 relative overflow-hidden">
      {/* Background Subtle Marble Grid */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavClick('home')}>
              <Landmark className="h-8 w-8 text-marble-gold" />
              <div>
                <span className="font-serif text-lg font-bold tracking-widest text-gold-gradient block uppercase">
                  Jamal Shah
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-marble-beigeDark/70 block -mt-1">
                  Marble Factory
                </span>
              </div>
            </div>
            <p className="text-sm text-marble-light/60 font-sans leading-relaxed">
              Exporters of the finest Pakistani marble slabs, tiles, and countertops. Elevating spaces globally with natural premium stone extracted and crafted with unmatched precision.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-marble-gold transition-colors duration-300" aria-label="Facebook">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a href="#" className="hover:text-marble-gold transition-colors duration-300" aria-label="Instagram">
                <svg className="h-4 w-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="hover:text-marble-gold transition-colors duration-300" aria-label="LinkedIn">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#" className="hover:text-marble-gold transition-colors duration-300" aria-label="Twitter">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-sm font-semibold tracking-wider text-marble-gold uppercase mb-6">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Factory' },
                { id: 'products', label: 'Marble Products' },
                { id: 'gallery', label: 'Photo Gallery' },
                { id: 'manufacturing', label: 'Process Steps' },
                { id: 'contact', label: 'Get in Touch' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="hover:text-marble-gold transition-colors duration-300 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Categories */}
          <div>
            <h3 className="font-serif text-sm font-semibold tracking-wider text-marble-gold uppercase mb-6">
              Collections
            </h3>
            <ul className="space-y-3 text-sm">
              {['Marble Slabs', 'Marble Tiles', 'Flooring Marble', 'Kitchen Countertops', 'Bathroom Marble', 'Custom Projects'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleNavClick('products')}
                    className="hover:text-marble-gold transition-colors duration-300 text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="font-serif text-sm font-semibold tracking-wider text-marble-gold uppercase mb-6">
              Factory Info
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-marble-gold flex-shrink-0 mt-0.5" />
                <span className="text-marble-light/75 leading-relaxed">
                  Distt Mohmand Gandaw, Khyber Pakhtunkhwa, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-marble-gold flex-shrink-0" />
                <a href="tel:03470954961" className="hover:text-marble-gold transition-colors duration-300">
                  03470954961
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-marble-gold flex-shrink-0" />
                <a href="mailto:jamalshah1122@gmail.com" className="hover:text-marble-gold transition-colors duration-300">
                  jamalshah1122@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-marble-gold/10 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-marble-light/40">
          <p>&copy; {new Date().getFullYear()} Jamal Shah Marble Factory. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-marble-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-marble-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-marble-gold transition-colors">Export Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
