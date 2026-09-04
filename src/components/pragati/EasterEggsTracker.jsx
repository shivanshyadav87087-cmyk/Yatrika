import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trophy, X } from 'lucide-react';

export default function EasterEggsTracker({ discoveredEggs = [], totalEggs = 10 }) {
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (discoveredEggs.length >= totalEggs && !showCelebration) {
      setShowCelebration(true);
    }
  }, [discoveredEggs, totalEggs]);

  return (
    <>
      {/* Floating Counter Badge in Top-Right */}
      <div className="fixed top-4 right-4 z-40 font-mono text-xs">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-slate-900/90 backdrop-blur-xl border border-amber-500/50 px-3.5 py-1.5 rounded-full shadow-lg text-amber-300 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Secrets found: <strong>{discoveredEggs.length}/{totalEggs}</strong></span>
        </motion.div>
      </div>

      {/* Celebration Modal when 10/10 found */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.6, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-amber-400 p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-md w-full relative overflow-hidden"
            >
              <button
                onClick={() => setShowCelebration(false)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-20 h-20 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center mx-auto shadow-xl animate-bounce">
                <Trophy className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase text-amber-400 bg-amber-950 px-3.5 py-1 rounded-full border border-amber-800">
                  ALL EASTER EGGS DISCOVERED! 👀
                </span>
                <h3 className="text-3xl font-serif font-black text-white">YOU FOUND EVERYTHING! 👀❤️</h3>
              </div>

              <p className="text-xs text-slate-200 font-mono bg-slate-950 p-4 rounded-xl border border-slate-800 leading-relaxed">
                Pragati, you discovered all 10 secret Easter Eggs hidden across the site! You are officially an Master Explorer! 🏆✨
              </p>

              <button
                onClick={() => setShowCelebration(false)}
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black font-mono text-xs shadow-xl cursor-pointer transition-transform active:scale-95"
              >
                KEEP EXPLORING! 🌟
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
