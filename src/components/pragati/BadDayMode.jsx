import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X, Sun, CloudRain } from 'lucide-react';
import { TeddyBearSVG } from './TeddyCompanion';

export default function BadDayMode({ badDayActive, setBadDayActive }) {
  const [smileSparkle, setSmileSparkle] = useState(false);
  const [hugGiven, setHugGiven] = useState(false);

  const triggerMakeMeSmile = () => {
    setSmileSparkle(true);
    setTimeout(() => setSmileSparkle(false), 3500);
  };

  return (
    <>
      {/* BAD DAY MODE FLOATING TOGGLE BUTTON */}
      <button
        onClick={() => setBadDayActive(!badDayActive)}
        className={`px-4 py-2.5 rounded-2xl font-mono text-xs font-bold shadow-xl flex items-center gap-2 cursor-pointer transition-all border ${
          badDayActive
            ? 'bg-amber-950 text-amber-300 border-amber-500/80 shadow-amber-500/30'
            : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:text-white'
        }`}
      >
        <CloudRain className={`w-4 h-4 ${badDayActive ? 'text-amber-400 animate-bounce' : 'text-slate-400'}`} />
        <span>{badDayActive ? '☀️ Exit Bad Day Mode' : '🥺 I’m Having a Bad Day'}</span>
      </button>

      {/* BAD DAY MODE CALM FULLSCREEN OVERLAY */}
      <AnimatePresence>
        {badDayActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-45 bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center space-y-6 overflow-hidden"
          >
            {/* Gentle Rain Droplets Effect */}
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]" />

            {/* Sparkle Blast on "Make Me Smile" */}
            {smileSparkle && (
              <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                {Array.from({ length: 30 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 1, scale: 0, x: '50vw', y: '50vh' }}
                    animate={{
                      opacity: [1, 0],
                      scale: [0.5, 1.8],
                      x: `${Math.floor(Math.random() * 100)}vw`,
                      y: `${Math.floor(Math.random() * 100)}vh`
                    }}
                    transition={{ duration: 2.5, ease: 'easeOut' }}
                    className="absolute text-2xl"
                  >
                    🌸✨💖⭐🌹
                  </motion.div>
                ))}
              </div>
            )}

            <div className="relative">
              <TeddyBearSVG className="w-28 h-28 animate-bounce" />
              <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl pointer-events-none" />
            </div>

            <div className="space-y-3 max-w-lg">
              <span className="text-xs font-mono font-bold uppercase text-amber-400 bg-amber-950 px-3.5 py-1 rounded-full border border-amber-800">
                CALM HEALING SPACE FOR PRAGATI 🌸
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-white leading-snug">
                Aaj productive hona zaroori nahi hai.
              </h2>
              <p className="text-sm text-slate-300 font-sans leading-relaxed bg-slate-900/90 p-5 rounded-2xl border border-slate-800 italic shadow-inner">
                "Bas thoda sa breathe karo. You don't have to handle everything at once. Take your time, Pragati. Teddy and I are right here with you. ❤️"
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setHugGiven(true)}
                className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold shadow-xl cursor-pointer transition-transform active:scale-95 flex items-center gap-2"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{hugGiven ? '🫂 Warm Hug Dispatched! ❤️' : '🫂 Get a Hug'}</span>
              </button>

              <button
                onClick={triggerMakeMeSmile}
                className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-black shadow-xl cursor-pointer transition-transform active:scale-95 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-slate-950" />
                <span>🌸 Make Me Smile</span>
              </button>
            </div>

            <button
              onClick={() => setBadDayActive(false)}
              className="text-xs font-mono text-slate-400 hover:text-white underline cursor-pointer pt-4"
            >
              Exit Calm Mode & Return to Full Site →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
