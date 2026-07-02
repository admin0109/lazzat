import { useEffect, useState } from 'react';
import { motion, useInView } from 'motion/react';
import React from 'react';
import { History, Award, Users, Utensils, Heart } from 'lucide-react';

export default function About() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [experience, setExperience] = useState(0);
  const [customers, setCustomers] = useState(0);
  const [dishes, setDishes] = useState(0);

  useEffect(() => {
    if (isInView) {
      // Experience counter (0 to 10)
      const expTimer = setInterval(() => {
        setExperience((prev) => {
          if (prev >= 10) {
            clearInterval(expTimer);
            return 10;
          }
          return prev + 1;
        });
      }, 100);

      // Customers counter (0 to 5000, stepping up)
      const custTimer = setInterval(() => {
        setCustomers((prev) => {
          if (prev >= 5000) {
            clearInterval(custTimer);
            return 5000;
          }
          return prev + 125;
        });
      }, 35);

      // Dishes counter (0 to 100, stepping up)
      const dishTimer = setInterval(() => {
        setDishes((prev) => {
          if (prev >= 100) {
            clearInterval(dishTimer);
            return 100;
          }
          return prev + 4;
        });
      }, 40);

      return () => {
        clearInterval(expTimer);
        clearInterval(custTimer);
        clearInterval(dishTimer);
      };
    }
  }, [isInView]);

  return (
    <section id="biz-haqimizda" className="relative py-24 md:py-32 bg-[#F8F8F8] text-[#121212] overflow-hidden" ref={ref}>
      {/* Decorative luxury elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#d4af37]/3 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Images Layout (Luxury Collage with overlapping cards) */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-12 gap-4">
              
              {/* Large Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="col-span-8 aspect-4/5 rounded-sm overflow-hidden bg-gray-200 shadow-2xl relative group"
              >
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
                  alt="Lazzat Kitchen Story"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </motion.div>

              {/* Smaller Overlapping Image */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                className="col-span-6 col-start-7 -mt-[60%] aspect-square rounded-sm overflow-hidden bg-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-4 border-white relative group z-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600"
                  alt="Premium Chef in Action"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </div>

            {/* Float Gold Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-6 left-6 bg-[#121212] text-white p-6 md:p-8 rounded-sm shadow-2xl border border-[#d4af37]/30 z-20 flex items-center gap-4 max-w-xs"
            >
              <div className="w-12 h-12 rounded-full border border-[#d4af37]/50 flex items-center justify-center text-[#d4af37] shrink-0">
                <Award className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#d4af37]">
                  Mishel Standartlari
                </h4>
                <p className="font-sans text-[11px] text-white/60 mt-1 leading-normal font-light">
                  Biz har bir mehmonga shohona munosabat va oliy darajadagi xizmatni kafolatlaymiz.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Story & Content Side */}
          <div className="order-1 lg:order-2">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-sans text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold"
            >
              Bizning Tariximiz
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-3xl md:text-5xl font-bold mt-3 mb-6 tracking-tight leading-tight"
            >
              Lazzat – Qirollik <br />
              <span className="italic text-[#d4af37] font-medium text-shadow-gold">
                Taʼmi va Mehmondoʻstligi
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 font-sans text-sm md:text-base text-[#121212]/80 leading-relaxed font-light"
            >
              <p>
                Lazzat restorani 2016-yilda Toshkent shahrining tarixiy va madaniy markazida tashkil etilgan boʻlib, u milliy oshpazlik merosini zamonaviy gastronomik sanʼat bilan uygʻunlashtirishni maqsad qilgan. Biz shunchaki taom bermaymiz; biz unutilmas his-tuygʻular va qirollik muhitini ulashamiz.
              </p>
              <p className="border-l-2 border-[#d4af37] pl-4 italic text-[#121212]/90 font-serif">
                “Eng yaxshi masalliqlar, asrlar davomida sinalgan retseptlar va oʻz kasbining haqiqiy ustalari – bizning mukammallik formulamizdir.”
              </p>
              <p>
                Bizning har bir menyu boʻlimimiz maxsus tanlov va sinovlardan oʻtgan. Biz anʼanaviy oʻchoq taomlaridan tortib, Italiya truffle va Vena shirinliklarigacha boʻlgan keng qamrovli gurme menyuni taqdim etamiz.
              </p>
            </motion.div>

            {/* Counters Section (Animated counts on Scroll into view) */}
            <div className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-black/10">
              
              {/* Stat 1 */}
              <div className="text-center md:text-left">
                <span className="font-serif text-3xl md:text-5xl font-extrabold text-[#d4af37] block">
                  {experience}+
                </span>
                <span className="font-sans text-[11px] md:text-xs uppercase tracking-widest text-[#121212]/60 mt-2 block font-medium">
                  Yillik tajriba
                </span>
              </div>

              {/* Stat 2 */}
              <div className="text-center md:text-left">
                <span className="font-serif text-3xl md:text-5xl font-extrabold text-[#d4af37] block">
                  {customers}+
                </span>
                <span className="font-sans text-[11px] md:text-xs uppercase tracking-widest text-[#121212]/60 mt-2 block font-medium">
                  Mamnun mijoz
                </span>
              </div>

              {/* Stat 3 */}
              <div className="text-center md:text-left">
                <span className="font-serif text-3xl md:text-5xl font-extrabold text-[#d4af37] block">
                  {dishes}+
                </span>
                <span className="font-sans text-[11px] md:text-xs uppercase tracking-widest text-[#121212]/60 mt-2 block font-medium">
                  Turdagi taomlar
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
