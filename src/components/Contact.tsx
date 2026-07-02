import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail, Navigation, Instagram, MessageCircle, Facebook, Youtube } from 'lucide-react';

export default function Contact() {
  const contacts = [
    {
      icon: <MapPin className="w-5 h-5 text-[#d4af37]" />,
      title: 'Manzilimiz',
      details: 'Toshkent shahri, Amir Temur shoh koʻchasi, 12-uy',
      subDetails: 'Oloy bozori roʻparasida, Lazzat Saroyi binosi'
    },
    {
      icon: <Clock className="w-5 h-5 text-[#d4af37]" />,
      title: 'Ish Tartibimiz',
      details: 'Dushanba – Yakshanba',
      subDetails: 'Har kuni soat 11:00 dan 23:00 gacha xizmatingizdamiz'
    },
    {
      icon: <Phone className="w-5 h-5 text-[#d4af37]" />,
      title: 'Telefon Raqamlarimiz',
      details: '+998 (71) 200-02-02',
      subDetails: '+998 (90) 123-45-67 • +998 (93) 765-43-21'
    },
    {
      icon: <Mail className="w-5 h-5 text-[#d4af37]" />,
      title: 'Elektron Pochtamiz',
      details: 'info@lazzat.uz',
      subDetails: 'Hamkorlik va takliflar uchun'
    }
  ];

  return (
    <section id="boglanish" className="relative py-24 md:py-32 bg-[#F8F8F8] text-[#121212] overflow-hidden">
      {/* Background glowing rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-[#d4af37]/3 blur-[150px] rounded-full pointer-events-none" />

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
            Bogʻlanish
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl font-bold mt-3 mb-6 text-[#121212]"
          >
            Sizni Kutib Qolamiz
          </motion.h2>
          <div className="w-16 h-[1.5px] bg-[#d4af37] mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contacts grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {contacts.map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white border border-[#121212]/5 hover:border-[#d4af37]/20 p-6 rounded-sm shadow-xl transition-all duration-300 flex gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center border border-[#d4af37]/20 shrink-0">
                  {contact.icon}
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#121212] mb-1.5">
                    {contact.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm font-semibold text-[#d4af37]">
                    {contact.details}
                  </p>
                  <p className="font-sans text-[11px] text-[#121212]/60 mt-1 leading-normal font-light">
                    {contact.subDetails}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Luxury Stylized Interactive Mock Google Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 aspect-16/10 lg:aspect-auto lg:h-[450px] w-full bg-[#F4F4F4] border border-[#121212]/5 hover:border-[#121212]/10 rounded-sm overflow-hidden relative shadow-2xl group"
          >
            {/* Custom stylized light grid of Tashkent streets */}
            <div className="absolute inset-0 bg-[#FBFBFB] opacity-95 p-4 flex flex-col justify-between">
              
              {/* Map background patterns simulated via SVG paths */}
              <svg className="absolute inset-0 w-full h-full text-gray-200 stroke-current stroke-1 fill-none" xmlns="http://www.w3.org/2000/svg">
                <path d="M-100 100 L800 100 M-100 300 L800 300 M-100 500 L800 500" />
                <path d="M100 -100 L100 800 M400 -100 L400 800 M700 -100 L700 800" />
                <path d="M-50 -50 L750 750 M-100 400 L400 -100 M200 800 L800 200" strokeDasharray="5,5" />
                <circle cx="350" cy="220" r="140" stroke="#d4af37" strokeWidth="0.5" strokeOpacity="0.1" />
                <circle cx="350" cy="220" r="70" stroke="#d4af37" strokeWidth="0.5" strokeOpacity="0.15" />
              </svg>

              {/* Bouncing gold Pinpoint */}
              <div className="absolute top-[220px] left-[350px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                {/* Ping wave */}
                <span className="absolute w-12 h-12 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/50 animate-ping pointer-events-none" />
                {/* Inner marker */}
                <div className="relative w-8 h-8 rounded-full bg-white border-2 border-[#d4af37] flex items-center justify-center shadow-2xl z-10">
                  <span className="font-serif text-xs text-[#d4af37] font-bold">S</span>
                </div>
                {/* Triangular shadow underneath */}
                <div className="w-1.5 h-1.5 bg-[#d4af37] rotate-45 -mt-1 shadow-xl" />
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-gray-100 p-2 rounded-sm space-y-1 z-10 flex flex-col shadow-md">
                <button className="w-7 h-7 bg-gray-100 hover:bg-[#d4af37] text-[#121212] hover:text-white transition-colors rounded-sm font-mono text-sm font-bold focus:outline-none cursor-pointer">+</button>
                <button className="w-7 h-7 bg-gray-100 hover:bg-[#d4af37] text-[#121212] hover:text-white transition-colors rounded-sm font-mono text-sm font-bold focus:outline-none cursor-pointer">-</button>
              </div>

              {/* Location Floating Label */}
              <div className="absolute bottom-6 left-6 right-6 bg-white border border-gray-100 p-5 rounded-sm z-10 flex items-center justify-between shadow-2xl">
                <div>
                  <h4 className="font-serif text-sm font-bold text-black">Lazzat Premium Restorani</h4>
                  <p className="font-sans text-[11px] text-gray-500 mt-0.5">Amir Temur shoh koʻchasi, 12-uy</p>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#121212] hover:bg-[#d4af37] text-white hover:text-black p-2.5 rounded-sm transition-colors duration-300 flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-wider font-bold shadow-lg"
                >
                  <Navigation className="w-3.5 h-3.5 fill-current" />
                  Yoʻnalish
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
