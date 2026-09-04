import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, RefreshCw } from 'lucide-react';
import { CONFUSION_SOLUTIONS } from './data';

export default function ConfusionResolver() {
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const spinWheel = () => {
    setIsSpinning(true);
    setSelectedSolution(null);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * CONFUSION_SOLUTIONS.length);
      setSelectedSolution(CONFUSION_SOLUTIONS[randomIndex]);
      setIsSpinning(false);
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25 }}
      className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-pink-500/50 shadow-2xl relative overflow-hidden space-y-6 text-center"
    >
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/40 text-pink-300 text-xs font-mono font-bold uppercase">
          <Compass className="w-4 h-4 text-pink-400 animate-spin" style={{ animationDuration: '10s' }} />
          <span>Pragati's Confusion Resolver 🎯</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">Feeling Confused, Pragati?</h3>
        <p className="text-xs text-slate-300 font-mono">
          Don't overthink! Click the Magic Button below and let Teddy pick the perfect next step for you! 🧸✨
        </p>
      </div>

      {/* Personalized Result Card */}
      <AnimatePresence mode="wait">
        {selectedSolution && (
          <motion.div
            key={selectedSolution.title}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-pink-950/80 to-slate-950 border-2 border-pink-400 space-y-3 text-center shadow-xl relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center mx-auto border border-pink-500/40">
              <selectedSolution.icon className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-serif font-bold text-pink-200">{selectedSolution.title}</h4>
            <p className="text-xs text-slate-300 font-sans">{selectedSolution.desc}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={spinWheel}
        disabled={isSpinning}
        className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 text-white font-black font-mono text-sm shadow-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
      >
        <RefreshCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
        <span>{isSpinning ? 'SPINNING THE MAGIC WHEEL...' : '✨ RESOLVE MY CONFUSION NOW! ✨'}</span>
      </button>
    </motion.div>
  );
}
