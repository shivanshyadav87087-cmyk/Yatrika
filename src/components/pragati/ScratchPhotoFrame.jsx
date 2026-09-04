import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Camera, RotateCcw, Lock } from 'lucide-react';
import { CONFIG } from './data';

export default function ScratchPhotoFrame({ 
  onScratchReveal, 
  onTriggerEasterEgg, 
  flyingHearts = [] 
}) {
  const [isScratched, setIsScratched] = useState(() => {
    try {
      return localStorage.getItem('pragati_photo_scratched') === 'true';
    } catch {
      return false;
    }
  });

  const [scratchProgress, setScratchProgress] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem('pragati_photo_scratched', String(isScratched));
    } catch (e) {
      console.error(e);
    }
  }, [isScratched]);

  // Scratch / Reveal Action
  const handleScratchAction = () => {
    if (!isScratched) {
      setIsScratched(true);
      if (onScratchReveal) onScratchReveal(); // Automatically plays music!
      if (onTriggerEasterEgg) onTriggerEasterEgg('scratch_cutie_photo');
    }
  };

  // Re-scratch Card Action
  const resetScratchCard = (e) => {
    e.stopPropagation();
    setIsScratched(false);
  };

  return (
    <div className="relative flex flex-col items-center gap-3">
      <motion.div 
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        onClick={handleScratchAction}
        className="relative group cursor-pointer"
      >
        {/* Pulsing Halo Background */}
        <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 blur-xl opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" />
        
        {/* Outer Circular Container */}
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-pink-400/80 shadow-[0_0_50px_rgba(236,72,153,0.6)] bg-slate-900 flex items-center justify-center">
          
          {/* Pragati Photo (Revealed State) */}
          <img 
            src={CONFIG.PRAGATI_PHOTO} 
            alt="Pragati Cutie" 
            className={`w-full h-full object-cover transition-transform duration-500 ${isScratched ? 'scale-100 group-hover:scale-105' : 'blur-md opacity-20'}`}
            onError={(e) => {
              e.target.style.display = 'none';
              const fallback = e.target.nextElementSibling;
              if (fallback) fallback.style.display = 'flex';
            }}
          />

          {/* Graceful Fallback if photo missing */}
          <div className="hidden flex-col items-center justify-center p-4 text-center space-y-2 bg-gradient-to-br from-pink-950 to-slate-900 w-full h-full text-pink-200">
            <Camera className="w-10 h-10 text-pink-400 animate-bounce" />
            <span className="font-serif font-bold text-sm">Pragati's Avatar 🌸</span>
          </div>

          {/* UNSCRATCHED / SEE CUTIE COVER SHIELD */}
          <AnimatePresence>
            {!isScratched && (
              <motion.div
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.15, rotate: 6 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="absolute inset-0 bg-gradient-to-br from-pink-600 via-rose-500 to-amber-500 p-6 flex flex-col items-center justify-center text-center text-white space-y-2 shadow-2xl z-20"
              >
                {/* Shimmer Effect */}
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 pointer-events-none"
                />

                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-lg animate-bounce">
                  <Sparkles className="w-6 h-6 text-amber-200" />
                </div>

                <div className="space-y-0.5">
                  <h3 className="font-serif font-black text-2xl tracking-tight drop-shadow-md text-amber-100">
                    SEE CUTIE ✨
                  </h3>
                  <p className="text-[11px] font-mono text-pink-100 font-bold uppercase tracking-wider">
                    Scratch / Tap To Reveal! 🌸
                  </p>
                </div>

                <span className="text-[10px] font-mono bg-black/40 text-amber-200 px-3 py-1 rounded-full border border-amber-300/40">
                  🎵 Plays Song Automatically!
                </span>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Flying Hearts Animation toward Photo */}
        {flyingHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: 20, opacity: 1, scale: 0.6 }}
            animate={{ y: -80, opacity: 0, scale: 1.5 }}
            transition={{ duration: 1.5 }}
            className="absolute top-1/2 left-1/2 text-2xl pointer-events-none z-30"
          >
            💖
          </motion.div>
        ))}
      </motion.div>

      {/* Scratch Again Button if already revealed */}
      {isScratched && (
        <motion.button
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={resetScratchCard}
          className="px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-pink-500/40 text-pink-300 font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-md cursor-pointer transition-transform active:scale-95"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Cover Card & Scratch Again 🪄</span>
        </motion.button>
      )}
    </div>
  );
}
