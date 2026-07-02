import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Calendar } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('bosh-sahifa');

  const menuItems = [
    { id: 'bosh-sahifa', label: 'Bosh sahifa' },
    { id: 'maxsus-taomlar', label: 'Maxsus taomlar' },
    { id: 'menyu', label: 'Menyu' },
    { id: 'biz-haqimizda', label: 'Biz haqimizda' },
    { id: 'galereya', label: 'Galereya' },
    { id: 'mijozlar-fikri', label: 'Mijozlar fikri' },
    { id: 'boglanish', label: 'Bogʻlanish' }
  ];

  // Track scroll position to change background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check which section is in view
      const scrollPosition = window.scrollY + 150;
      for (const item of menuItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 1 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F8F8F8]/95 backdrop-blur-md border-b border-[#121212]/5 py-4 shadow-md'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('bosh-sahifa')}
            className="flex items-center gap-3 group focus:outline-none cursor-pointer"
          >
            <div className="w-9 h-9 border-2 border-[#D4AF37] rotate-45 flex items-center justify-center transition-transform duration-500 group-hover:rotate-135">
              <span className="-rotate-45 font-serif font-black text-xs text-[#D4AF37]">L</span>
            </div>
            <span className={`font-serif text-2xl md:text-3xl font-bold uppercase tracking-widest transition-colors ${
              isScrolled ? 'text-[#121212]' : 'text-white'
            }`}>
              Lazzat
            </span>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative font-sans text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer py-1 ${
                  activeSection === item.id
                    ? 'text-[#d4af37]'
                    : isScrolled
                    ? 'text-[#121212]/60 hover:text-[#121212]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#d4af37]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right CTA Button */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="tel:+998712000202"
              className={`flex items-center gap-2 transition-colors font-mono text-xs tracking-wider ${
                isScrolled ? 'text-[#121212]/70 hover:text-[#121212]' : 'text-white/80 hover:text-[#d4af37]'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
              +998 (71) 200-02-02
            </a>
            <button
              onClick={() => scrollToSection('reservation-section')}
              className="relative px-6 py-2.5 bg-[#121212] text-white hover:bg-transparent hover:text-[#121212] border border-[#121212] font-sans text-xs uppercase tracking-widest font-bold rounded-sm transition-all duration-300 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                Stol band qilish
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden transition-colors focus:outline-none p-1.5 cursor-pointer ${
              isScrolled ? 'text-[#121212] hover:text-[#d4af37]' : 'text-white hover:text-[#d4af37]'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-[#F8F8F8] flex flex-col justify-center"
          >
            {/* Top border decoration */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#D4AF37]" />

            <div className="flex flex-col items-center gap-6 px-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 border-2 border-[#D4AF37] rotate-45 flex items-center justify-center">
                  <span className="-rotate-45 font-serif font-black text-sm text-[#D4AF37]">S</span>
                </div>
                <span className="font-serif text-3xl font-bold uppercase tracking-widest text-[#121212]">
                  Lazzat
                </span>
              </div>

              {menuItems.map((item, index) => (
                <motion.button
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-sans text-lg uppercase tracking-widest font-semibold cursor-pointer ${
                    activeSection === item.id ? 'text-[#d4af37]' : 'text-[#121212]/70 hover:text-[#121212]'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: menuItems.length * 0.08 }}
                className="w-full max-w-xs h-[1px] bg-[#121212]/10 my-4"
              />

              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (menuItems.length + 1) * 0.08 }}
                onClick={() => scrollToSection('reservation-section')}
                className="w-full max-w-xs py-3.5 bg-[#121212] text-white font-sans text-xs uppercase tracking-widest font-bold rounded-sm flex items-center justify-center gap-2 cursor-pointer hover:bg-[#d4af37] hover:text-black transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Stol band qilish
              </motion.button>

              <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: (menuItems.length + 2) * 0.08 }}
                href="tel:+998712000202"
                className="text-[#121212] font-mono text-sm tracking-widest mt-2 flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                +998 (71) 200-02-02
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
