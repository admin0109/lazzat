import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, X, Heart } from 'lucide-react';
import { dishes, categories } from '../data';
import { Dish } from '../types';

export default function FeaturedDishes() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const getCategoryName = (id: string) =>
    categories.find((category) => category.id === id)?.name ??
    (id === 'milliy' ? 'Milliy Taomlar' : id);

  // Filter dishes
  const filteredDishes = selectedCategory === 'all'
    ? dishes
    : dishes.filter(dish => dish.category === selectedCategory);

  // Featured dishes for separate focus if needed
  const featuredDishes = dishes.filter(dish => dish.isFeatured);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  return (
    <section id="maxsus-taomlar" className="relative py-24 md:py-32 bg-[#F8F8F8] overflow-hidden text-[#121212]">
      {/* Decorative ambient background lights */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-[#d4af37]/3 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-[#d4af37]/3 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="font-sans text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold"
          >
            Lazzat Nafisligi
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold mt-3 mb-6 text-[#121212]"
          >
            Bizning Maxsus Taomlarimiz
          </motion.h2>
          <div className="w-16 h-[1.5px] bg-[#d4af37] mx-auto mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.75, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-[#121212]/75 leading-relaxed font-light"
          >
            Oshpazlarimiz tomonidan mahorat bilan tayyorlangan tansiq taomlar va desertlarimiz roʻyxati. 
            Siz uchun eng mukammal va sarhil mahsulotlar asosida yaratilgan durdonalar.
          </motion.p>
        </div>

        {/* Featured Showcase Slider or Highlights (Top 3 grid) */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif text-xl md:text-2xl font-semibold tracking-wider flex items-center gap-2 text-[#121212]">
              <span className="w-2.5 h-2.5 bg-[#d4af37] rounded-full" />
              Shef-oshpaz Tavsiyalari
            </h3>
            <span className="font-sans text-[10px] md:text-xs uppercase tracking-widest text-[#d4af37] font-medium border-b border-[#d4af37]/40 pb-1">
              Eng talabgir
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                onClick={() => setSelectedDish(dish)}
                className="group bg-white border border-[#121212]/5 hover:border-[#d4af37]/30 rounded-sm overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl cursor-pointer flex flex-col relative transform -rotate-1 hover:rotate-0"
              >
                {/* Special Tags */}
                <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-1.5 pointer-events-none">
                  {dish.tags?.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 bg-[#121212] text-[#d4af37] font-sans text-[9px] uppercase tracking-wider rounded-sm font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Favorite Icon */}
                <button
                  onClick={(e) => toggleFavorite(dish.id, e)}
                  className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-[#121212]/5 flex items-center justify-center text-[#121212] hover:text-red-500 transition-all cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(dish.id) ? 'fill-red-500 text-red-500' : 'text-[#121212]'}`} />
                </button>

                {/* Dish Image */}
                <div className="relative aspect-4/3 overflow-hidden bg-gray-100">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>

                {/* Card Info */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-sans text-[10px] uppercase tracking-widest text-[#d4af37] font-medium">
                        {getCategoryName(dish.category)}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
                        <span className="font-mono text-xs font-semibold text-[#121212]/80">{dish.rating}</span>
                      </div>
                    </div>
                    
                    <h4 className="font-serif text-lg md:text-xl font-bold mb-2 text-[#121212] group-hover:text-[#d4af37] transition-colors">
                      {dish.name}
                    </h4>
                    
                    <p className="font-sans text-xs text-[#121212]/60 line-clamp-2 leading-relaxed mb-4 font-light">
                      {dish.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#121212]/5 mt-auto">
                    <span className="font-mono text-base font-bold text-[#d4af37]">
                      {dish.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Categories Navigation and Complete Menu Section */}
        <div id="menyu" className="pt-16 border-t border-[#121212]/5">
          <div className="flex flex-col items-center mb-12">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-center mb-6 text-[#121212]">
              Eng ommabop taomlarimiz
            </h3>
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 max-w-4xl">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-bold border rounded-full transition-all duration-300 cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#121212] border-[#121212] text-white shadow-lg'
                      : 'border-[#121212]/10 text-[#121212]/70 hover:border-[#d4af37] hover:text-[#d4af37]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Full Grid with animated items filtering */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredDishes.map((dish) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  key={dish.id}
                  onClick={() => setSelectedDish(dish)}
                  className="group bg-white border border-[#121212]/5 hover:border-black/10 rounded-sm overflow-hidden flex flex-col h-full hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-16/10 overflow-hidden bg-gray-50">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 z-10">
                      <button
                        onClick={(e) => toggleFavorite(dish.id, e)}
                        className="w-7 h-7 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#121212] transition-all cursor-pointer shadow-sm"
                      >
                        <Heart className={`w-3.5 h-3.5 ${favorites.includes(dish.id) ? 'fill-red-500 text-red-500' : 'text-[#121212]/80'}`} />
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-xs font-bold text-[#d4af37]">
                          {dish.price}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
                          <span className="font-mono text-[11px] text-[#121212]/80 font-medium">{dish.rating}</span>
                        </div>
                      </div>
                      
                      <h4 className="font-serif text-base md:text-lg font-bold mb-2 text-[#121212] group-hover:text-[#d4af37] transition-colors leading-snug">
                        {dish.name}
                      </h4>
                      
                      <p className="font-sans text-xs text-[#121212]/50 line-clamp-2 leading-relaxed mb-4 font-light">
                        {dish.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#121212]/5 mt-auto" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>

      {/* Dish Details Modal */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDish(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-2xl bg-white border border-gray-100 rounded-sm overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row"
            >
              {/* Image side */}
              <div className="relative w-full md:w-1/2 h-56 md:h-auto bg-gray-50">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Floating Tags */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-1">
                  {selectedDish.tags?.map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-[#121212] text-[#d4af37] text-[8px] uppercase tracking-wider rounded-sm font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content side */}
              <div className="p-6 md:p-8 w-full md:w-1/2 flex flex-col justify-between bg-white text-[#121212]">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-[#d4af37] font-medium block mb-1">
                        {getCategoryName(selectedDish.category)}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#121212] leading-snug">
                        {selectedDish.name}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelectedDish(null)}
                      className="text-[#121212]/60 hover:text-[#121212] hover:bg-gray-100 p-1.5 rounded-full transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                           key={i}
                           className={`w-3.5 h-3.5 ${
                             i < Math.floor(selectedDish.rating)
                               ? 'fill-[#d4af37] text-[#d4af37]'
                               : 'text-gray-200'
                           }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs text-gray-500">({selectedDish.rating})</span>
                  </div>

                  <p className="font-sans text-xs text-gray-600 leading-relaxed font-light mb-6">
                    {selectedDish.description}
                  </p>

                  <div className="bg-gray-50 p-4 rounded-sm border border-gray-100 mb-6">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-gray-400 block mb-1">
                      Narxi
                    </span>
                    <span className="font-mono text-xl font-bold text-[#d4af37]">
                      {selectedDish.price}
                    </span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={(e) => toggleFavorite(selectedDish.id, e)}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-sm text-[#121212] hover:text-red-500 hover:border-red-500/30 transition-all cursor-pointer flex items-center justify-center"
                  >
                    <Heart className={`w-4 h-4 ${favorites.includes(selectedDish.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
