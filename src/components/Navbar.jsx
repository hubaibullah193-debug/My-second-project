import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark, ArrowRight } from 'lucide-react';

export default function Navbar({ activePage, setActivePage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Factory' },
    { id: 'products', label: 'Products' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'manufacturing', label: 'Process' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-marble-black/90 backdrop-blur-md border-b border-marble-gold/20 py-4 shadow-lg' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <Landmark className="h-8 w-8 text-marble-gold group-hover:rotate-6 transition-transform duration-300" />
            <div>
              <span className="font-serif text-lg md:text-xl font-bold tracking-widest text-gold-gradient block uppercase">
                Jamal Shah
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-marble-beigeDark/70 block -mt-1">
                Marble Factory
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-sans text-sm tracking-widest uppercase transition-all duration-350 relative py-1 hover:text-marble-gold ${
                  activePage === item.id 
                    ? 'text-marble-gold font-medium' 
                    : 'text-marble-light/80'
                }`}
              >
                {item.label}
                {activePage === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-marble-gold" />
                )}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('contact')}
              className="group relative px-6 py-2.5 overflow-hidden border border-marble-gold rounded-full text-xs font-semibold uppercase tracking-widest text-marble-light hover:text-marble-black transition duration-300"
            >
              <span className="absolute inset-0 w-full h-full bg-marble-gold transition-all duration-300 transform -translate-x-full group-hover:translate-x-0 ease-out -z-10" />
              <span className="flex items-center gap-2">
                Request Quote <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-marble-light hover:text-marble-gold transition-colors duration-300 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Smooth Dropdown) */}
      <div className={`md:hidden fixed inset-0 top-[73px] z-40 w-full bg-marble-black/95 backdrop-blur-lg border-t border-marble-gold/10 transition-all duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="px-6 py-8 space-y-6 flex flex-col items-center justify-center h-[calc(100vh-100px)]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-serif text-xl tracking-wider uppercase transition-colors ${
                activePage === item.id ? 'text-marble-gold' : 'text-marble-light/70'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full max-w-xs mt-4 py-3 bg-gold-gradient text-marble-black font-semibold text-center uppercase tracking-widest rounded-md text-sm hover:brightness-110 transition duration-300"
          >
            Request a Quote
          </button>
        </div>
      </div>
    </nav>
  );
}
