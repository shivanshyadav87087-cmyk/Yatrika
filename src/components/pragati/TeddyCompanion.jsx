import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Sparkles } from 'lucide-react';
import { TEDDY_DIALOGUES, TEDDY_QUOTES } from './data';

// Cute Vector Teddy Bear Component
export const TeddyBearSVG = ({ className = "w-24 h-24", highFiveActive = false }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="18" fill="#d97706" />
    <circle cx="32" cy="32" r="11" fill="#fef3c7" />
    <circle cx="88" cy="32" r="18" fill="#d97706" />
    <circle cx="88" cy="32" r="11" fill="#fef3c7" />
    <circle cx="60" cy="80" r="32" fill="#b45309" />
    <circle cx="60" cy="82" r="20" fill="#fde68a" />
    {highFiveActive && (
      <g>
        <circle cx="96" cy="45" r="13" fill="#d97706" />
        <circle cx="96" cy="45" r="7" fill="#fde68a" />
      </g>
    )}
    <circle cx="60" cy="52" r="30" fill="#d97706" />
    <ellipse cx="60" cy="58" rx="14" ry="11" fill="#fef3c7" />
    <ellipse cx="60" cy="53" rx="6" ry="4" fill="#451a03" />
    <circle cx="48" cy="46" r="4.5" fill="#451a03" />
    <circle cx="72" cy="46" r="4.5" fill="#451a03" />
    <circle cx="49.5" cy="44.5" r="1.5" fill="#ffffff" />
    <circle cx="73.5" cy="44.5" r="1.5" fill="#ffffff" />
    <circle cx="40" cy="56" r="5" fill="#f43f5e" opacity="0.5" />
    <circle cx="80" cy="56" r="5" fill="#f43f5e" opacity="0.5" />
    <path d="M54 62 Q60 67 66 62" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M60 76 C55 70 45 74 48 82 C51 90 60 95 60 95 C60 95 69 90 72 82 C75 74 65 70 60 76 Z" fill="#f43f5e" />
  </svg>
);

export default function TeddyCompanion({ onTriggerEasterEgg }) {
  const [showModal, setShowModal] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [dialogueIdx, setDialogueIdx] = useState(0);
  const [highFiveAnimating, setHighFiveAnimating] = useState(false);

  // Rotate speech dialogue bubbles every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setDialogueIdx((prev) => (prev + 1) % TEDDY_DIALOGUES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const openHugModal = () => {
    setQuoteIdx((prev) => (prev + 1) % TEDDY_QUOTES.length);
    setShowModal(true);
  };

  const handleNoseClick = (e) => {
    e.stopPropagation();
    if (onTriggerEasterEgg) onTriggerEasterEgg('teddy_nose');
    setDialogueIdx((prev) => (prev + 1) % TEDDY_DIALOGUES.length);
  };

  return (
    <>
      {/* FLOATING TEDDY BEAR COMPANION */}
      <div className="fixed bottom-6 left-6 z-40">
        <div className="relative group">
          
          {/* Animated Speech Bubble */}
          <motion.div
            key={dialogueIdx}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute -top-14 left-0 bg-slate-900/95 border border-pink-400/60 text-pink-200 px-3.5 py-1.5 rounded-2xl shadow-xl font-mono text-[11px] font-bold whitespace-nowrap backdrop-blur-md pointer-events-none"
          >
            {TEDDY_DIALOGUES[dialogueIdx]}
            <div className="absolute -bottom-1 left-6 w-2.5 h-2.5 bg-slate-900 border-r border-b border-pink-400/60 rotate-45" />
          </motion.div>

          {/* Floating Teddy Card */}
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
            whileTap={{ scale: 0.95 }}
            onClick={openHugModal}
            className="bg-slate-900/90 backdrop-blur-2xl border-2 border-pink-500/70 p-3 rounded-3xl shadow-2xl flex items-center gap-3 cursor-pointer drop-shadow-[0_0_20px_rgba(236,72,153,0.4)]"
          >
            <div className="relative" onClick={handleNoseClick} title="Tap Teddy's Nose for dialogues!">
              <TeddyBearSVG className="w-14 h-14" highFiveActive={highFiveAnimating} />
              <motion.div 
                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -top-1 -right-1 text-pink-400"
              >
                <Heart className="w-4 h-4 fill-pink-500" />
              </motion.div>
            </div>

            <div className="hidden sm:flex flex-col text-left pr-1">
              <span className="text-xs font-bold text-pink-300 font-serif flex items-center gap-1">
                Teddy Companion 🧸
              </span>
              <span className="text-[10px] text-slate-300 font-mono">Click for a Warm Hug!</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* TEDDY HUG MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-pink-500 p-6 sm:p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-md w-full relative overflow-hidden backdrop-blur-xl"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-24 h-24 mx-auto relative">
                <TeddyBearSVG className="w-24 h-24 animate-bounce" />
                <div className="absolute inset-0 bg-pink-500/20 rounded-full blur-xl pointer-events-none" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase text-pink-400 bg-pink-950 px-3 py-1 rounded-full border border-pink-800">
                  TEDDY'S SPECIAL CHEER-UP 🧸
                </span>
                <h3 className="text-2xl font-serif font-black text-white">Warm Hug for Pragati! 🤗</h3>
              </div>

              <p className="text-sm text-slate-200 font-sans leading-relaxed bg-slate-950 p-4 rounded-2xl border border-slate-800 italic shadow-inner">
                "{TEDDY_QUOTES[quoteIdx]}"
              </p>

              <button
                onClick={openHugModal}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 text-white font-black font-mono text-xs shadow-xl cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>ANOTHER TEDDY HUG & QUOTE 🤗</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
