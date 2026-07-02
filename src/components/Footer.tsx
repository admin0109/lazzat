import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, ArrowRight, Instagram, MessageCircle, Facebook, Youtube, Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Elektron pochtangizni kiriting');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Elektron pochta manzili xato');
      return;
    }

    setError('');
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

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
    <footer className="bg-[#0a0a0a] border-t border-white/5 text-white pt-20 pb-8 relative overflow-hidden">
      {/* Subtle bottom shine */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <button
              onClick={() => scrollToSection('bosh-sahifa')}
              className="flex items-center gap-2 group focus:outline-none cursor-pointer"
            >
              <span className="font-serif text-3xl font-extrabold uppercase tracking-widest text-[#d4af37] group-hover:text-white transition-colors">
                Lazzat
              </span>
              <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full self-end mb-1.5" />
            </button>
            
            <p className="font-sans text-xs text-white/50 leading-relaxed font-light">
              Toshkent markazidagi eng hashamatli va shinam premium restoran. Biz asriy milliy oshpazlik sirlarini zamonaviy trendlar bilan birlashtiramiz.
            </p>

            {/* Social Links */}
            <div className="flex gap-3.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all hover:-translate-y-1 duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all hover:-translate-y-1 duration-300"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all hover:-translate-y-1 duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all hover:-translate-y-1 duration-300"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links Col */}
          <div>
            <h3 className="font-serif text-base font-bold tracking-wider mb-6 text-white uppercase relative inline-block">
              Foydali Havolalar
              <span className="absolute bottom-0 left-0 w-8 h-[1px] bg-[#d4af37]" />
            </h3>
            <ul className="space-y-3 font-sans text-xs text-white/60 font-light">
              <li>
                <button onClick={() => scrollToSection('bosh-sahifa')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('maxsus-taomlar')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Maxsus taomlar
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('menyu')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Menyu va Taomnoma
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('biz-haqimizda')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Biz haqimizda
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('galereya')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Foto Galereya
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('mijozlar-fikri')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Mijozlar fikri
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('boglanish')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Biz bilan bogʻlanish
                </button>
              </li>
            </ul>
          </div>

          {/* Contact hours Col */}
          <div>
            <h3 className="font-serif text-base font-bold tracking-wider mb-6 text-white uppercase relative inline-block">
              Ish Vaqtlari
              <span className="absolute bottom-0 left-0 w-8 h-[1px] bg-[#d4af37]" />
            </h3>
            <ul className="space-y-4 font-sans text-xs text-white/60 font-light">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Dushanba – Juma:</span>
                <span className="font-medium text-white">11:00 – 23:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Shanba – Yakshanba:</span>
                <span className="font-medium text-white">11:00 – 00:00</span>
              </li>
              <li className="pt-2 text-white/50 italic leading-relaxed">
                Tugʻilgan kunlar va maxsus bayramlar uchun stolni kamida 2 kun oldin band qilishingizni maslahat beramiz.
              </li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div>
            <h3 className="font-serif text-base font-bold tracking-wider mb-6 text-white uppercase relative inline-block">
              Yangi Yangiliklar
              <span className="absolute bottom-0 left-0 w-8 h-[1px] bg-[#d4af37]" />
            </h3>
            <p className="font-sans text-xs text-white/50 font-light leading-relaxed mb-4">
              Aksiyalar, yangi taomlar va maxsus oshpazlik shoulari haqida birinchilardan boʻlib xabardor boʻling.
            </p>

            <form onSubmit={handleSubscribe} className="relative mt-4">
              <div className="flex flex-col gap-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="Elektron pochtangiz"
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-[#d4af37] focus:outline-none py-3.5 pl-4 pr-12 text-xs text-white rounded-sm placeholder-white/30 transition-all font-sans"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-[#d4af37] text-black hover:bg-white hover:text-black transition-colors rounded-sm flex items-center justify-center cursor-pointer"
                  >
                    {subscribed ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
                  </button>
                </div>
                
                {error && (
                  <span className="text-red-500 text-[10px] font-sans mt-0.5">{error}</span>
                )}

                <AnimatePresence>
                  {subscribed && (
                    <motion.span
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[#d4af37] text-[10px] font-sans mt-0.5 block"
                    >
                      Muvaffaqiyatli aʼzo boʻldingiz! Rahmat.
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 text-center text-xs text-white/40 font-sans flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 Lazzat Royal Dining. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-6 text-[11px] font-light">
            <a href="#bosh-sahifa" className="hover:text-[#d4af37] transition-colors">Maxfiylik siyosati</a>
            <a href="#bosh-sahifa" className="hover:text-[#d4af37] transition-colors">Foydalanish shartlari</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
