import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
  key?: string;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return 100;
        }
        return prev + 1;
      });
    }, 18);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 bg-[#0c0c0c] z-50 flex flex-col items-center justify-center text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />

      <div className="relative flex flex-col items-center">
        {/* Monogram logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative w-28 h-28 mb-8 flex items-center justify-center"
        >
          {/* Animated decorative gold rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 border-2 border-dashed border-[#d4af37]/30 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 border border-double border-[#d4af37]/50 rounded-full"
          />
          <span className="font-serif text-5xl font-bold text-[#d4af37] tracking-wider text-shadow-gold">
            S
          </span>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ letterSpacing: '0.2em', opacity: 0 }}
          animate={{ letterSpacing: '0.4em', opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="font-serif text-3xl md:text-4xl font-bold uppercase text-white tracking-widest text-center"
        >
          Lazzat
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-sans text-xs uppercase tracking-widest text-[#d4af37] mt-2 font-light"
        >
          Premium va Milliy Restoran
        </motion.p>

        {/* Loading Progress Bar */}
        <div className="w-48 h-[1px] bg-white/10 rounded-full mt-12 overflow-hidden relative">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-transparent via-[#d4af37] to-[#d4af37]"
          />
        </div>

        {/* Percentage text */}
        <motion.span
          className="font-mono text-xs text-white/40 mt-3 tracking-widest"
        >
          {progress}%
        </motion.span>
      </div>

      {/* Decorative footer text */}
      <div className="absolute bottom-8 text-center text-[10px] uppercase tracking-widest text-white/30 font-light">
        Xush Kelibsiz • Lazzat Royal Dining
      </div>
    </motion.div>
  );
}
