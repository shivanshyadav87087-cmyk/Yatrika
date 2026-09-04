import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X, Star } from 'lucide-react';
import { TeddyBearSVG } from './TeddyCompanion';

export default function FinalSurpriseModal({ onTriggerEasterEgg }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    if (onTriggerEasterEgg) onTriggerEasterEgg('final_surprise');
  };

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-rose-500/50 shadow-2xl space-y-5 text-center my-8">
      <div className="space-y-1">
        <span className="text-xs font-mono text-pink-300 font-bold uppercase tracking-widest block">
          One Last Thing... 🌸
        </span>
        <h3 className="text-2xl font-serif font-black text-white">Before You Leave Today ❤️</h3>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleOpen}
        className="px-8 py-4 rounded-3xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 text-white font-black font-mono text-sm shadow-2xl shadow-pink-500/30 cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2 mx-auto"
      >
        <Heart className="w-5 h-5 fill-white animate-pulse" />
        <span>CLICK THIS BEFORE YOU LEAVE ❤️</span>
      </motion.button>

      {/* Fullscreen Cinematic Experience Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 overflow-hidden"
          >
            {/* Ambient Stars Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: 35 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.2 }}
                  style={{
                    top: `${(i * 17) % 95}%`,
                    left: `${(i * 23) % 95}%`
                  }}
                  className="absolute text-amber-300"
                >
                  ✨
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-pink-500 p-8 sm:p-12 rounded-3xl text-center shadow-2xl space-y-6 max-w-xl w-full relative overflow-hidden backdrop-blur-xl"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-20 h-20 mx-auto relative">
                <TeddyBearSVG className="w-20 h-20 animate-bounce" />
                <div className="absolute inset-0 bg-pink-500/30 rounded-full blur-xl pointer-events-none" />
              </div>

              <div className="space-y-4 text-left font-serif text-slate-100 leading-relaxed text-sm sm:text-base bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 italic shadow-inner">
                <p className="font-bold text-pink-300 text-lg">Pragati,</p>
                <p>
                  This website isn’t perfect. But every little thing here was made with you in mind. ❤️
                </p>
                <p>
                  I hope whenever you visit it, you leave with at least one smile.
                </p>
                <p className="text-pink-200 font-medium">
                  And if today wasn’t a good day... come back tomorrow. Teddy will still be here. 🧸❤️
                </p>
              </div>

              <div className="pt-2 flex flex-col items-center gap-2">
                <span className="text-xs font-mono font-bold text-pink-400 bg-pink-950 px-4 py-1.5 rounded-full border border-pink-800">
                  Made especially for Pragati 🌸
                </span>

                <button
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-mono text-xs font-bold shadow-lg cursor-pointer transition-transform active:scale-95 mt-2"
                >
                  Close & Keep Smiling 😊
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
