import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X, Sparkles, Trophy } from 'lucide-react';
import { MYSTERY_GIFTS } from './data';

export default function MysteryGifts({ onTriggerEasterEgg }) {
  const [openedGift, setOpenedGift] = useState(null);

  const handleOpenGift = (gift) => {
    setOpenedGift(gift);
    if (gift.type === 'secret' && onTriggerEasterEgg) {
      onTriggerEasterEgg('do_not_open_box');
    }
  };

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-amber-500/40 shadow-2xl space-y-6 text-center">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold uppercase">
          <Gift className="w-4 h-4 text-amber-400" />
          <span>Mystery Gifts 🎁</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">Surprise Gift Boxes for Pragati</h3>
        <p className="text-xs text-slate-300 font-mono">
          Tap any glowing box to unwrap a secret surprise!
        </p>
      </div>

      {/* Grid of 6 Mystery Gift Boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
        {MYSTERY_GIFTS.map((gift) => (
          <motion.div
            key={gift.id}
            whileHover={{ scale: 1.05, rotate: [0, -3, 3, 0] }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleOpenGift(gift)}
            className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/80 to-slate-950 border-2 border-amber-500/50 hover:border-amber-400 flex flex-col items-center justify-center gap-2 cursor-pointer shadow-xl relative overflow-hidden group"
          >
            <div className="text-4xl animate-bounce" style={{ animationDuration: `${2 + gift.id * 0.3}s` }}>
              {gift.type === 'secret' ? '👀' : '🎁'}
            </div>
            <span className="text-xs font-bold text-amber-200 font-serif">{gift.title}</span>
            <span className="text-[10px] font-mono text-amber-400/80 font-bold bg-amber-950 px-2.5 py-0.5 rounded-full border border-amber-800">
              {gift.badge}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Gift Reveal Modal */}
      <AnimatePresence>
        {openedGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-amber-400 p-6 sm:p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-md w-full relative overflow-hidden backdrop-blur-xl"
            >
              <button
                onClick={() => setOpenedGift(null)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto shadow-lg animate-bounce">
                {openedGift.type === 'secret' ? <Trophy className="w-8 h-8 text-amber-400" /> : <Sparkles className="w-8 h-8 text-amber-400" />}
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-amber-400 bg-amber-950 px-3 py-1 rounded-full border border-amber-800">
                  UNWRAPPED SURPRISE 🎁
                </span>
                <h4 className="text-2xl font-serif font-black text-white">{openedGift.title}</h4>
              </div>

              <p className="text-sm text-slate-100 font-sans leading-relaxed bg-slate-950 p-5 rounded-2xl border border-slate-800 italic shadow-inner">
                "{openedGift.content}"
              </p>

              <button
                onClick={() => setOpenedGift(null)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-black font-mono text-xs shadow-xl cursor-pointer transition-transform active:scale-95"
              >
                THANK YOU, TEDDY! 🎁❤️
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
