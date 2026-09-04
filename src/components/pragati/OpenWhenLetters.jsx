import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, X, Heart, Sparkles } from 'lucide-react';
import { OPEN_WHEN_LETTERS } from './data';

export default function OpenWhenLetters() {
  const [activeLetter, setActiveLetter] = useState(null);

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-pink-500/40 shadow-2xl space-y-6 text-center">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/40 text-pink-300 text-xs font-mono font-bold uppercase">
          <Mail className="w-4 h-4 text-pink-400" />
          <span>Open When... 💌</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">Special Sealed Letters for Pragati</h3>
        <p className="text-xs text-slate-300 font-mono">
          Pick an envelope that matches how you're feeling right now!
        </p>
      </div>

      {/* Grid of 5 Sealed Envelopes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
        {OPEN_WHEN_LETTERS.map((letter) => (
          <motion.button
            key={letter.id}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setActiveLetter(letter)}
            className={`p-4 rounded-2xl bg-gradient-to-br ${letter.color} border shadow-lg flex flex-col items-center justify-between text-center gap-2 cursor-pointer transition-all min-h-[110px]`}
          >
            <span className="text-3xl">{letter.emoji}</span>
            <span className="text-xs font-bold font-serif">{letter.title}</span>
            <span className="text-[10px] font-mono opacity-80 uppercase tracking-wider">Sealed Envelope 💌</span>
          </motion.button>
        ))}
      </div>

      {/* Letter Modal */}
      {activeLetter && createPortal(
        <AnimatePresence>
          <div
            className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveLetter(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-gradient-to-b from-slate-900 via-slate-950 to-pink-950/95 border-2 border-pink-400/80 p-6 sm:p-10 rounded-[2.5rem] shadow-[0_0_70px_rgba(244,63,94,0.3)] space-y-6 max-w-2xl sm:max-w-3xl w-full max-h-[85vh] sm:max-h-[90vh] my-auto overflow-y-auto relative backdrop-blur-2xl text-left border-t-4 border-t-pink-400 z-[100000]"
            >
              <button
                onClick={() => setActiveLetter(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-2xl bg-slate-800/80 hover:bg-rose-600 text-slate-300 hover:text-white cursor-pointer transition-all border border-slate-700 shadow-lg z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center justify-center text-center space-y-2 pt-2 border-b border-pink-500/30 pb-5">
                <div className="text-5xl animate-bounce mb-1">{activeLetter.emoji}</div>
                <span className="text-xs font-mono font-bold uppercase text-pink-300 bg-pink-950/90 px-4 py-1 rounded-full border border-pink-800">
                  PERSONAL SEALED LETTER FOR PRAGATI 💌
                </span>
                <h4 className="text-2xl sm:text-3xl font-serif font-black text-white">{activeLetter.title}</h4>
              </div>

              <div className="bg-slate-950/80 p-6 sm:p-8 rounded-3xl border border-pink-500/30 shadow-inner space-y-4 text-slate-100 font-serif leading-relaxed text-base sm:text-lg italic">
                <p className="font-bold text-pink-300 text-xl not-italic border-b border-slate-800 pb-2">
                  Dearest Pragati,
                </p>
                <p className="text-slate-100 font-serif leading-relaxed sm:leading-loose">
                  "{activeLetter.message}"
                </p>
                <div className="pt-4 border-t border-slate-800 text-right font-serif not-italic">
                  <span className="text-xs text-slate-300 block font-mono">With warm hugs & best wishes,</span>
                  <span className="text-lg font-bold text-pink-400 italic">Your Best Friend ❤️</span>
                </div>
              </div>

              <button
                onClick={() => setActiveLetter(null)}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-600 to-amber-600 hover:from-pink-500 hover:to-amber-500 text-white font-black font-mono text-xs shadow-xl shadow-pink-500/30 cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>CLOSE & SAVE LETTER ❤️</span>
              </button>
            </motion.div>
          </div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
