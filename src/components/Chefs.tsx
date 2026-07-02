import { motion } from 'motion/react';
import { chefs } from '../data';
import { Award, GraduationCap, UtensilsCrossed } from 'lucide-react';

export default function Chefs() {
  return (
    <section id="shef-oshpazlar" className="relative py-24 md:py-32 bg-white text-[#121212] overflow-hidden">
      {/* Decorative luxury gradient lights */}
      <div className="absolute top-1/4 right-0 w-[30rem] h-[30rem] bg-[#d4af37]/2 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[30rem] h-[30rem] bg-[#d4af37]/2 blur-[120px] rounded-full pointer-events-none" />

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
            Sanʼatkorlarimiz
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold mt-3 mb-6 text-[#121212]"
          >
            Oshpazlik Sanʼati Ustasi
          </motion.h2>
          <div className="w-16 h-[1.5px] bg-[#d4af37] mx-auto mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.75, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-[#121212]/70 leading-relaxed font-light"
          >
            Lazzat oshxonasida sehr yaratuvchi, xalqaro miqyosda malaka oshirgan tajribali va taniqli shef-oshpazlar jamoasi bilan tanishing.
          </motion.p>
        </div>

        {/* Chefs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {chefs.map((chef, index) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9, delay: index * 0.2, ease: 'easeOut' }}
              className="group relative bg-white border border-[#121212]/5 hover:border-[#d4af37]/30 rounded-sm overflow-hidden flex flex-col shadow-xl hover:shadow-2xl transition-all duration-500 transform rotate-1 hover:rotate-0"
            >
              {/* Image Container with Hover zoom */}
              <div className="relative aspect-3/4 overflow-hidden bg-gray-100">
                <img
                  src={chef.image}
                  alt={chef.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-[0.9] group-hover:brightness-[1.0]"
                />
                
                {/* Gold glowing border overlay */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#d4af37]/30 transition-colors duration-500 pointer-events-none" />
                
                {/* Overlay with Specialty and quick stats */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/30 to-transparent opacity-90" />
                
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold flex items-center gap-1">
                    <UtensilsCrossed className="w-3 h-3" />
                    {chef.experience}
                  </span>
                  
                  <h3 className="font-serif text-xl md:text-2xl font-bold mt-2 text-white">
                    {chef.name}
                  </h3>
                  
                  <p className="font-sans text-xs uppercase tracking-widest text-white/60 mt-1 font-medium">
                    {chef.position}
                  </p>
                </div>
              </div>

              {/* Chef bio details visible below */}
              <div className="p-6 flex-1 flex flex-col justify-between text-[#121212]">
                <p className="font-sans text-xs text-[#121212]/70 leading-relaxed font-light mb-6">
                  {chef.description}
                </p>
                
                <div className="pt-4 border-t border-[#121212]/5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] shrink-0 border border-[#d4af37]/20">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-[#121212]/40 block">
                      Mutaxassisligi
                    </span>
                    <span className="font-sans text-xs font-semibold text-[#121212]/90">
                      {chef.specialty}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
