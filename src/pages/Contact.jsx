import React from 'react';
import InquiryForm from '../components/InquiryForm';
import { Mail, Phone, MapPin, Landmark, MessageSquareText, ShieldCheck } from 'lucide-react';

export default function Contact({ initialProduct = '' }) {
  const phoneNumber = '923470954961';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hello%20Jamal%20Shah%20Marble%20Factory`;

  return (
    <div className="relative pt-24 min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-b from-marble-dark to-marble-black border-b border-marble-gold/10 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-marble-gold font-semibold">Get In Touch</span>
          <h1 className="text-4xl md:text-6xl font-serif text-marble-light">Contact Our Export Office</h1>
          <p className="text-marble-light/60 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Reach out for container shipping rates, stone catalog samples, or customized waterjet architectural specifications.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-marble-light">Headquarters & Factory</h2>
              <p className="text-sm text-marble-light/60 leading-relaxed font-sans font-light">
                Our main processing plant is located in Mohmand Gandaw, surrounded by natural limestone reserves, allowing direct quality supervision from quarry to shipping bundle.
              </p>
            </div>

            {/* Quick Cards */}
            <div className="space-y-4">
              {/* Address */}
              <div className="flex gap-4 p-4 border border-marble-gold/10 rounded-lg bg-marble-dark/30 hover:border-marble-gold/30 transition-all">
                <MapPin className="h-6 w-6 text-marble-gold flex-shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-marble-gold">Factory Location</h4>
                  <p className="text-xs sm:text-sm text-marble-light/80 leading-relaxed">
                    Distt Mohmand Gandaw, Khyber Pakhtunkhwa, Pakistan
                  </p>
                </div>
              </div>

              {/* Call */}
              <div className="flex gap-4 p-4 border border-marble-gold/10 rounded-lg bg-marble-dark/30 hover:border-marble-gold/30 transition-all">
                <Phone className="h-6 w-6 text-marble-gold flex-shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-marble-gold">Direct Phone Connection</h4>
                  <a href="tel:03470954961" className="text-xs sm:text-sm text-marble-light/80 hover:text-marble-gold transition-colors block">
                    03470954961
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 p-4 border border-marble-gold/10 rounded-lg bg-marble-dark/30 hover:border-marble-gold/30 transition-all">
                <Mail className="h-6 w-6 text-marble-gold flex-shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-marble-gold">Official Email</h4>
                  <a href="mailto:jamalshah1122@gmail.com" className="text-xs sm:text-sm text-marble-light/80 hover:text-marble-gold transition-colors block">
                    jamalshah1122@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp CTA */}
            <div className="p-6 border border-marble-gold/20 rounded-lg bg-gradient-to-br from-marble-dark to-[#0F0F0F] space-y-4">
              <div className="flex items-center gap-2">
                <MessageSquareText className="h-5 w-5 text-[#25D366]" />
                <span className="font-serif text-base text-marble-light">Instant WhatsApp Support</span>
              </div>
              <p className="text-xs text-marble-light/50 leading-relaxed">
                Connect directly with our quarry dispatch manager for instant photos of currently stocked Calacatta and Portoro blocks.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold uppercase tracking-widest rounded-md flex items-center justify-center gap-2 transition duration-300 shadow-md"
              >
                Start Chat Now
              </a>
            </div>

            {/* Stylized Mock Interactive Map */}
            <div className="relative rounded-lg overflow-hidden border border-marble-gold/10 h-64 bg-marble-black/60 flex items-center justify-center p-6 text-center">
              {/* Grid Background Pattern */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:12px_12px]" />
              
              <div className="space-y-4 z-10">
                <div className="flex justify-center">
                  <Landmark className="h-10 w-10 text-marble-gold animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-bold text-marble-light uppercase tracking-wider">Mohmand Gandaw Factory Site</h4>
                  <p className="text-[10px] text-marble-light/40 font-mono">Latitude: 34.4608° N, Longitude: 71.4398° E</p>
                </div>
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-marble-gold/10 border border-marble-gold/30 rounded-full text-[9px] uppercase tracking-widest text-marble-gold">
                  <ShieldCheck className="h-3.5 w-3.5" /> Secure Industrial Zone
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <InquiryForm initialProduct={initialProduct} />
          </div>
        </div>
      </section>
    </div>
  );
}
