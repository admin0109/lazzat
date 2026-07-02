import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Sparkles, Compass } from 'lucide-react';

const BACKGROUND_IMAGES = [
  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1800',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1800',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1800'
];

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="bosh-sahifa"
      className="relative min-h-screen w-full bg-[#F8F8F8] flex flex-col justify-between pt-24 overflow-hidden"
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 w-full h-full">
        {/* Left Side: Text and Stats */}
        <div className="lg:col-span-7 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-12 lg:py-20 bg-[#F8F8F8] text-[#121212] relative z-10">
          <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.40em] text-[#D4AF37] block mb-4">
              Premium Tajriba • Lazzat Royal Dining
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] leading-[0.95] font-serif font-black mb-8 tracking-tight text-[#121212]">
              Mazali taomlar, <br />
              <span className="italic font-light text-[#121212]/80">unutilmas</span> <br />
              lahzalar.
            </h1>
            <p className="text-[#121212]/60 text-sm md:text-base lg:text-lg max-w-xl leading-relaxed font-sans mb-10 font-light">
              Har bir taom muhabbat va oʻzgacha mahorat bilan tayyorlanadi. Bizning milliy va jahon oshxonamizda asriy anʼanalar zamonaviy gurme xizmat bilan uygʻunlashadi.
            </p>
            
            <div className="flex flex-wrap items-center gap-6">
              <button
                onClick={() => scrollToSection('maxsus-taomlar')}
                className="group relative px-10 py-5 bg-[#121212] text-white border border-[#121212] font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:bg-transparent hover:text-[#121212] cursor-pointer overflow-hidden"
              >
                <span className="relative z-10">Menyuni koʻrish</span>
              </button>
              
              <button
                onClick={() => scrollToSection('biz-haqimizda')}
                className="flex items-center space-x-4 cursor-pointer group py-2"
              >
                <div className="w-12 h-[1px] bg-[#121212]/30 group-hover:w-20 group-hover:bg-[#D4AF37] transition-all duration-300"></div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#121212]/70 group-hover:text-[#121212] transition-colors">
                  Bizning hikoyamiz
                </span>
              </button>
            </div>
          </motion.div>

          {/* Statistics row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="flex flex-wrap gap-8 md:gap-12 mt-12 pt-10 border-t border-[#121212]/5"
          >
            <div>
              <p className="text-3xl md:text-4xl font-serif text-[#D4AF37] font-semibold">10+</p>
              <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1 font-sans">Yillik tajriba</p>
            </div>
            <div className="w-[1px] h-12 bg-[#121212]/10 hidden sm:block"></div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-[#D4AF37] font-semibold">5000+</p>
              <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1 font-sans">Mamnun mijoz</p>
            </div>
            <div className="w-[1px] h-12 bg-[#121212]/10 hidden sm:block"></div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-[#D4AF37] font-semibold">100+</p>
              <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1 font-sans">Turdagi taomlar</p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Showcase with rotating card */}
        <div className="lg:col-span-5 relative bg-[#121212] flex items-center justify-center p-8 md:p-16 overflow-hidden min-h-[550px] lg:min-h-0">
          {/* Decorative vertical rail */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] text-white/5 text-6xl md:text-7xl font-serif font-black uppercase tracking-widest select-none pointer-events-none">
            LAZZAT
          </div>

          <div className="absolute top-1/4 right-1/4 w-[25rem] h-[25rem] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

          {/* Floating Dish Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            className="relative z-20 w-full max-w-sm transition-all duration-500"
          >
            <div className="bg-white p-4 shadow-2xl rounded-sm">
              <div className="aspect-square bg-gray-100 mb-6 relative overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1626804475315-9644b37a2fe4?auto=format&fit=crop&q=80&w=800"
                  alt="Koreyscha qovurilgan lagʻmon"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center filter brightness-[0.95]"
                />
                <div className="absolute top-4 right-4 bg-[#D4AF37] text-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest rounded-sm">
                  Top Taom
                </div>
              </div>
              
              <div className="px-2 pb-2 text-[#121212]">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-[#121212]">
                    Koreyscha qovurilgan lagʻmon
                  </h3>
                  <span className="text-[#D4AF37] font-bold font-mono text-base whitespace-nowrap">
                    95 000 UZS
                  </span>
                </div>
                <p className="text-[11px] text-[#121212]/60 leading-relaxed font-sans font-light mb-6">
                  Devzira guruchi, sarhil qoʻy goʻshti, kazy, bedana tuxumlari va mayiz qoʻshib tayyorlangan haqiqiy sultonona lazzat.
                </p>
                <div className="flex justify-between items-center border-t border-[#121212]/5 pt-4">
                  <div className="flex items-center space-x-1">
                    <span className="text-[#D4AF37] text-xs">★★★★★</span>
                    <span className="text-[10px] text-[#121212]/40 ml-1 font-mono">4.9 (240+)</span>
                  </div>
                  <button
                    onClick={() => scrollToSection('reservation-section')}
                    className="text-[10px] font-bold uppercase tracking-widest border-b border-[#121212] pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer"
                  >
                    Band qilish
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Overlapping Saffron Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute bottom-6 right-6 md:bottom-12 md:right-12 bg-[#D4AF37] p-5 w-44 md:w-48 text-white z-30 shadow-2xl transform translate-x-2 translate-y-2 rounded-sm"
          >
            <p className="text-[9px] uppercase tracking-[0.2em] font-semibold text-white/95 mb-2">Bugun ochiqmiz</p>
            <p className="text-lg md:text-xl font-serif font-bold mb-4">11:00 — 23:00</p>
            <div className="h-[1px] w-full bg-white/30"></div>
            <p className="text-[9px] mt-4 text-white/90 leading-snug font-sans font-light">Toshkent, Markaziy Mirzo Ulugʻbek tumani</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
