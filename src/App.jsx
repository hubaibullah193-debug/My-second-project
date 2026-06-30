import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Gallery from './pages/Gallery';
import Manufacturing from './pages/Manufacturing';
import Contact from './pages/Contact';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [preSelectedCategory, setPreSelectedCategory] = useState('');

  const handleInquiryRequest = (category) => {
    setPreSelectedCategory(category);
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'about':
        return <About />;
      case 'products':
        return <Products onInquiryRequest={handleInquiryRequest} />;
      case 'gallery':
        return <Gallery />;
      case 'manufacturing':
        return <Manufacturing />;
      case 'contact':
        return <Contact initialProduct={preSelectedCategory} />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-marble-black text-marble-light flex flex-col justify-between overflow-x-hidden">
      {/* Premium Glassmorphism Navbar */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      {/* Main Pages Content */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Corporate Exporter Footer */}
      <Footer setActivePage={setActivePage} />
      
      {/* Interactive WhatsApp Float button */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
