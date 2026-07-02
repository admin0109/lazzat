import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { reviews } from '../data';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="mijozlar-fikri" className="relative py-24 md:py-32 bg-[#F8F8F8] text-[#121212] overflow-hidden">
      {/* Decorative quotes background graphic */}
      <div className="absolute top-1/4 left-1/12 text-black/5 opacity-5 pointer-events-none select-none">
        <Quote className="w-80 h-80" />
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-sans text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold"
          >
            Mehmonlarimiz Fikri
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold mt-3 mb-6 text-[#121212]"
          >
            Sizning Bahongiz Biz Uchun Muhim
          </motion.h2>
          <div className="w-16 h-[1.5px] bg-[#d4af37] mx-auto" />
        </div>

        {/* Carousel Container */}
        <div className="relative bg-white border border-[#121212]/5 p-8 md:p-16 rounded-sm shadow-xl relative">
          
          <Quote className="absolute top-8 left-8 w-10 h-10 text-[#d4af37]/10" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              {/* Star rating */}
              <div className="flex gap-1 mb-6 text-[#d4af37]">
                {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Comment text */}
              <p className="font-serif text-lg md:text-2xl font-light italic leading-relaxed text-[#121212]/95 max-w-2xl mb-8">
                “{reviews[activeIndex].comment}”
              </p>

              {/* Customer Photo */}
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#d4af37] mb-4 bg-gray-50">
                <img
                  src={reviews[activeIndex].image}
                  alt={reviews[activeIndex].name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Customer info */}
              <h4 className="font-serif text-base md:text-lg font-bold text-[#121212] tracking-wide">
                {reviews[activeIndex].name}
              </h4>
              <span className="font-sans text-xs uppercase tracking-widest text-[#d4af37] mt-1 font-medium">
                {reviews[activeIndex].role}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Nav Buttons */}
          <div className="flex justify-between items-center mt-12 pt-6 border-t border-[#121212]/5">
            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-[#121212]/10 hover:border-[#d4af37] text-[#121212] hover:text-[#d4af37] flex items-center justify-center transition-all cursor-pointer bg-transparent"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === index ? 'bg-[#d4af37] w-6' : 'bg-[#121212]/10'
                  }`}
                />
              ))}
            </div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-[#121212]/10 hover:border-[#d4af37] text-[#121212] hover:text-[#d4af37] flex items-center justify-center transition-all cursor-pointer bg-transparent"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
