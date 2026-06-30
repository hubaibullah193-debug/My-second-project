import React from 'react';
import { MessageSquareText } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '923470954961'; // Country code +92, phone 3470954961
  const message = encodeURIComponent("Hello! I visited your website and would like to inquire about your marble slabs, tiles, and export pricing.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-110 active:scale-95 group"
    >
      {/* Pulse rings */}
      <span className="absolute w-full h-full rounded-full bg-[#25D366]/40 -z-10 animate-ping opacity-75" />
      
      {/* Icon */}
      <MessageSquareText className="h-7 w-7 group-hover:rotate-6 transition-transform duration-300" />
      
      {/* Tooltip */}
      <span className="absolute right-16 bg-marble-black/90 text-marble-light border border-marble-gold/20 text-xs px-3 py-1.5 rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 shadow-md">
        Chat on WhatsApp
      </span>
    </a>
  );
}
