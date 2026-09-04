import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function InfiniteHugButton() {
  const [hugCount, setHugCount] = useState(() => {
    try {
      const saved = localStorage.getItem('pragati_infinite_hugs');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [milestoneMsg, setMilestoneMsg] = useState('');
  const [flyingHearts, setFlyingHearts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem('pragati_infinite_hugs', String(hugCount));
    } catch (e) {
      console.error(e);
    }

    if (hugCount >= 100) setMilestoneMsg("Infinite hugs unlocked ♾️🫂");
    else if (hugCount >= 50) setMilestoneMsg("Okay, that's a LOT of hugs 😂");
    else if (hugCount >= 10) setMilestoneMsg("Warm hugs incoming! 🧸");
    else if (hugCount >= 1) setMilestoneMsg("First hug ❤️");
  }, [hugCount]);

  const handleGiveHug = () => {
    setHugCount(prev => prev + 1);

    // Create flying heart animation node
    const newHeart = {
      id: Date.now() + Math.random(),
      left: `${Math.floor(Math.random() * 60) + 20}%`
    };
    setFlyingHearts(prev => [...prev.slice(-10), newHeart]);
  };

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-rose-500/40 shadow-2xl space-y-5 text-center relative overflow-hidden">
      
      {/* Flying Hearts Animation Container */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {flyingHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: '100%', opacity: 1, scale: 0.8 }}
            animate={{ y: '-20%', opacity: 0, scale: 1.5 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            style={{ left: h.left }}
            className="absolute text-2xl"
          >
            🫂💖
          </motion.div>
        ))}
      </div>

      <div className="space-y-1">
        <span className="text-xs font-mono text-rose-300 font-bold uppercase tracking-wider block">
          Infinite Warm Hug Dispenser
        </span>
        <h3 className="text-2xl font-serif font-black text-white">Give Pragati a Hug! 🫂</h3>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.93 }}
        onClick={handleGiveHug}
        className="w-full max-w-md py-4 rounded-3xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-white font-black font-mono text-base shadow-2xl shadow-rose-500/30 cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-3 mx-auto"
      >
        <span className="text-2xl animate-bounce">🫂</span>
        <span>GIVE PRAGATI A HUG! ({hugCount})</span>
      </motion.button>

      {milestoneMsg && (
        <p className="text-xs font-mono font-bold text-rose-300 bg-rose-950/80 px-4 py-1.5 rounded-full inline-block border border-rose-800 animate-pulse">
          {milestoneMsg}
        </p>
      )}
    </div>
  );
}
