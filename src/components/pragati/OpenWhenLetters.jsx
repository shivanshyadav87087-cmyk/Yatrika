import React, { useState } from 'react';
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
      <AnimatePresence>
        {activeLetter && (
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
              className="bg-slate-900/95 border-2 border-pink-400 p-6 sm:p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-md w-full relative overflow-hidden backdrop-blur-xl"
            >
              <button
                onClick={() => setActiveLetter(null)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-5xl animate-bounce">{activeLetter.emoji}</div>

              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-pink-400 bg-pink-950 px-3 py-1 rounded-full border border-pink-800">
                  PERSONAL LETTER FOR PRAGATI 💌
                </span>
                <h4 className="text-2xl font-serif font-black text-white">{activeLetter.title}</h4>
              </div>

              <p className="text-sm text-slate-100 font-sans leading-relaxed bg-gradient-to-br from-pink-950/80 to-slate-950 p-5 rounded-2xl border border-pink-500/40 italic shadow-inner">
                "{activeLetter.message}"
              </p>

              <button
                onClick={() => setActiveLetter(null)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 text-white font-black font-mono text-xs shadow-xl cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>CLOSE & SAVE LETTER ❤️</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
