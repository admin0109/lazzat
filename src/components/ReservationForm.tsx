import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, User, Phone, CheckCircle, Sparkles, X, ChevronDown } from 'lucide-react';
import { Reservation } from '../types';

export default function ReservationForm() {
  const [formData, setFormData] = useState<Reservation>({
    name: '',
    phone: '',
    date: '',
    time: '18:00',
    guests: 2,
    notes: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof Reservation, string>>>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Time slots for luxury dinner/lunch
  const timeSlots = [
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'
  ];

  const validate = (): boolean => {
    const tempErrors: Partial<Record<keyof Reservation, string>> = {};
    
    if (!formData.name.trim()) {
      tempErrors.name = 'Ismingizni kiriting';
    } else if (formData.name.trim().length < 3) {
      tempErrors.name = 'Ism kamida 3 ta harfdan iborat boʻlishi kerak';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Telefon raqamingizni kiriting';
    } else if (!/^\+?[0-9]{7,15}$/.test(formData.phone.replace(/[\s()-]/g, ''))) {
      tempErrors.phone = 'Telefon raqami notoʻgʻri formatda';
    }

    if (!formData.date) {
      tempErrors.date = 'Sana tanlang';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        tempErrors.date = 'Oʻtgan sanani tanlab boʻlmaydi';
      }
    }

    if (!formData.time) {
      tempErrors.time = 'Vaqt tanlang';
    }

    if (formData.guests < 1 || formData.guests > 20) {
      tempErrors.guests = 'Kishi soni 1 dan 20 gacha boʻlishi kerak';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 1 : value
    }));
    // Clear error on change
    if (errors[name as keyof Reservation]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate API call to register booking
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccessModal(true);
      }, 1200);
    }
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    // Reset form
    setFormData({
      name: '',
      phone: '',
      date: '',
      time: '18:00',
      guests: 2,
      notes: ''
    });
  };

  return (
    <section id="reservation-section" className="relative py-24 md:py-32 bg-[#fafafa] text-[#121212] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Info Side */}
          <div className="lg:col-span-5">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-sans text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold"
            >
              Stol Band Qilish
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-3xl md:text-5xl font-bold mt-3 mb-6 tracking-tight leading-tight"
            >
              Uchrashuv va Marosimlar <br />
              <span className="italic text-[#d4af37] font-medium text-shadow-gold">Uchun Joy Band Etish</span>
            </motion.h2>

            <div className="w-16 h-[1.5px] bg-[#d4af37] mb-8" />

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 0.75, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-sm md:text-base text-gray-600 leading-relaxed font-light mb-8"
            >
              Yaqinlaringiz bilan shinam muhitda tansiq taomlardan bahramand boʻlish uchun oldindan stol band qiling. Marosimlar, tugʻilgan kunlar va maxsus biznes kechalari uchun VIP zallarimiz mavjud.
            </motion.p>

            {/* Quick specifications */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#121212]/5 flex items-center justify-center text-[#d4af37]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-[#121212]">
                    Kafolatlangan Vaqt
                  </h4>
                  <p className="font-sans text-xs text-gray-500 font-light mt-0.5">
                    Band qilingan vaqtdan soʻng stolingiz 20 daqiqa davomida saqlanadi.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#121212]/5 flex items-center justify-center text-[#d4af37]">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-wider font-semibold text-[#121212]">
                    Katta Guruhlar
                  </h4>
                  <p className="font-sans text-xs text-gray-500 font-light mt-0.5">
                    10 kishidan koʻp boʻlgan guruhlar uchun administrator bilan bogʻlaning.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-white p-8 md:p-12 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-black/5"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest font-semibold text-gray-500 mb-2 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#d4af37]" />
                      Ismingiz *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Masalan: Abdulaziz"
                      className={`font-sans text-sm border-b py-2 focus:outline-none transition-colors ${
                        errors.name ? 'border-red-500' : 'border-gray-200 focus:border-[#d4af37]'
                      }`}
                    />
                    {errors.name && <span className="text-red-500 text-[10px] mt-1 font-sans">{errors.name}</span>}
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest font-semibold text-gray-500 mb-2 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                      Telefon raqamingiz *
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+998 (90) 123-45-67"
                      className={`font-sans text-sm border-b py-2 focus:outline-none transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-gray-200 focus:border-[#d4af37]'
                      }`}
                    />
                    {errors.phone && <span className="text-red-500 text-[10px] mt-1 font-sans">{errors.phone}</span>}
                  </div>

                  {/* Date field */}
                  <div className="flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest font-semibold text-gray-500 mb-2 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#d4af37]" />
                      Sana *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`font-sans text-sm border-b py-2 focus:outline-none transition-colors text-gray-700 bg-transparent ${
                        errors.date ? 'border-red-500' : 'border-gray-200 focus:border-[#d4af37]'
                      }`}
                    />
                    {errors.date && <span className="text-red-500 text-[10px] mt-1 font-sans">{errors.date}</span>}
                  </div>

                  {/* Time field */}
                  <div className="flex flex-col relative">
                    <label className="font-sans text-[10px] uppercase tracking-widest font-semibold text-gray-500 mb-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                      Vaqt *
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="font-sans text-sm border-b border-gray-200 py-2 focus:outline-none focus:border-[#d4af37] text-gray-700 bg-transparent appearance-none"
                    >
                      {timeSlots.map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                    <div className="absolute right-0 bottom-2.5 pointer-events-none text-gray-400">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Guests count */}
                  <div className="flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest font-semibold text-gray-500 mb-2 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#d4af37]" />
                      Mehmonlar soni *
                    </label>
                    <input
                      type="number"
                      name="guests"
                      min="1"
                      max="20"
                      value={formData.guests}
                      onChange={handleChange}
                      className={`font-sans text-sm border-b py-2 focus:outline-none transition-colors ${
                        errors.guests ? 'border-red-500' : 'border-gray-200 focus:border-[#d4af37]'
                      }`}
                    />
                    {errors.guests && <span className="text-red-500 text-[10px] mt-1 font-sans">{errors.guests}</span>}
                  </div>

                  {/* Empty cell spacer or notes label */}
                  <div className="hidden md:block" />

                  {/* Notes */}
                  <div className="flex flex-col md:col-span-2">
                    <label className="font-sans text-[10px] uppercase tracking-widest font-semibold text-gray-500 mb-2">
                      Maxsus istaklar (Ixtiyoriy)
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Allergiya, stol tanlash yoki boshqa takliflar..."
                      className="font-sans text-sm border-b border-gray-200 py-2 focus:outline-none focus:border-[#d4af37] resize-none"
                    />
                  </div>

                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#121212] hover:bg-[#d4af37] text-white hover:text-black font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 rounded-sm cursor-pointer shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Tasdiqlanmoqda...</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Stol band qilish
                    </>
                  )}
                </button>

              </form>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Booking Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-md bg-white border border-gray-100 rounded-sm overflow-hidden shadow-2xl z-10 p-8 text-center"
            >
              {/* Gold border decorative */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#d4af37]" />

              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-[#121212] p-1 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] mx-auto mb-6 border border-[#d4af37]/20">
                <CheckCircle className="w-8 h-8 animate-bounce" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl font-bold text-[#121212] mb-3">
                Muvaffaqiyatli band qilindi!
              </h3>
              
              <div className="w-12 h-[1px] bg-[#d4af37] mx-auto mb-6" />

              {/* Message */}
              <p className="font-sans text-xs text-gray-600 leading-relaxed font-light mb-6">
                Hurmatli <strong className="font-semibold text-black">{formData.name}</strong>, stolingiz muvaffaqiyatli band etildi. Tez orada buyurtmani yakunlash uchun siz bilan bogʻlanamiz.
              </p>

              {/* Details card */}
              <div className="bg-gray-50 p-4 rounded-sm text-left border border-gray-100 space-y-2 mb-6 font-sans text-xs text-gray-700">
                <div className="flex justify-between">
                  <span className="text-gray-400">Sana:</span>
                  <strong className="font-medium text-black">{formData.date}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Vaqt:</span>
                  <strong className="font-medium text-black">{formData.time}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Mehmonlar soni:</span>
                  <strong className="font-medium text-black">{formData.guests} kishi</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Telefon:</span>
                  <strong className="font-medium text-black">{formData.phone}</strong>
                </div>
              </div>

              {/* Confirm OK */}
              <button
                onClick={handleCloseModal}
                className="w-full py-3 bg-[#d4af37] hover:bg-[#121212] text-black hover:text-white font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 rounded-sm cursor-pointer shadow-md"
              >
                Ajoyib, tushunarli
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
