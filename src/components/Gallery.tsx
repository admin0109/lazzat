import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { galleryItems } from '../data';
import { ZoomIn, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Categories
  const categories = [
    { id: 'all', name: 'Barchasi' },
    { id: 'interior', name: 'Klub & Muhit' },
    { id: 'food', name: 'Gurme Taomlar' },
    { id: 'service', name: 'Xizmatlarimiz' }
  ];

  // Filter items
  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (id: string) => {
    const index = galleryItems.findIndex(item => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % galleryItems.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <section id="galereya" className="relative py-24 md:py-32 bg-[#F8F8F8] text-[#121212] overflow-hidden">
      {/* Decorative luxury circles */}
      <div className="absolute top-0 left-0 w-[40rem] h-[40rem] bg-[#d4af37]/3 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-sans text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold"
          >
            Vizual Sayohat
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold mt-3 mb-6 text-[#121212]"
          >
            Lazzat Foto Galereyasi
          </motion.h2>
          <div className="w-16 h-[1.5px] bg-[#d4af37] mx-auto mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.75, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-gray-600 leading-relaxed font-light"
          >
            Restoranimizning betakror interyeri, hashamatli muhitimiz, shinam va yorugʻ zallarimiz va professional taqdimotlarimiz vizual tasvirlari.
          </motion.p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-bold border rounded-full transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#121212] border-[#121212] text-white shadow-lg'
                  : 'border-black/10 text-black/60 hover:border-[#d4af37] hover:text-[#d4af37]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={item.id}
                onClick={() => openLightbox(item.id)}
                className="group relative aspect-square overflow-hidden bg-gray-200 rounded-sm shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95 group-hover:brightness-90"
                />

                {/* Glassmorphic overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                {/* Floating details on hover */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                  <div className="self-end bg-black/60 backdrop-blur-md p-2 rounded-full border border-white/10 text-[#d4af37]">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-widest text-[#d4af37] font-semibold bg-[#121212]/80 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/5 inline-block">
                      {categories.find(c => c.id === item.category)?.name}
                    </span>
                    <h4 className="font-serif text-lg md:text-xl font-bold text-white mt-2 drop-shadow-md">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.95 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="absolute inset-0 bg-black"
            />

            {/* Content Container */}
            <div className="relative w-full max-w-5xl aspect-16/9 md:aspect-auto max-h-[85vh] z-10 flex flex-col justify-center items-center">
              
              {/* Image */}
              <motion.img
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                key={lightboxIndex}
                src={galleryItems[lightboxIndex].image}
                alt={galleryItems[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain rounded-sm"
              />

              {/* Title Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-center text-white bg-black/50 backdrop-blur-md py-3 px-6 rounded-sm border border-white/10 max-w-xl mx-auto">
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold">
                  {categories.find(c => c.id === galleryItems[lightboxIndex].category)?.name}
                </span>
                <h4 className="font-serif text-base md:text-lg font-bold mt-1">
                  {galleryItems[lightboxIndex].title}
                </h4>
              </div>

              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white hover:text-[#d4af37] p-2 rounded-full border border-white/10 transition-colors z-20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Arrows */}
              <button
                onClick={showPrev}
                className="absolute left-4 bg-black/60 hover:bg-black text-white hover:text-[#d4af37] p-3 rounded-full border border-white/10 transition-colors z-20 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={showNext}
                className="absolute right-4 bg-black/60 hover:bg-black text-white hover:text-[#d4af37] p-3 rounded-full border border-white/10 transition-colors z-20 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Index counter */}
              <div className="absolute top-4 left-4 bg-black/60 text-white font-mono text-xs px-4 py-2 rounded-sm border border-white/10">
                {lightboxIndex + 1} / {galleryItems.length}
              </div>

            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
