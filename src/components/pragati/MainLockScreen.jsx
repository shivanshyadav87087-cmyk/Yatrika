import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Key, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { CONFIG } from './data';
import { TeddyBearSVG } from './TeddyCompanion';
import RosePetalsOverlay from './RosePetalsOverlay';

export default function MainLockScreen({ onUnlockSuccess, onAbToMaanJaa, onMaanGyi }) {
  const [codeInput, setCodeInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (cleaned === CONFIG.MAIN_SECRET_CODE || cleaned === 'KUCHUPUCHU' || cleaned === 'KUCHU PUCHU') {
      setErrorMessage('');
      if (onUnlockSuccess) onUnlockSuccess();
    } else {
      setIsShaking(true);
      setErrorMessage('Incorrect secret code! Ask your best friend for the key 🗝️');
      setTimeout(() => setIsShaking(false), 800);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999999] bg-slate-950 text-white flex items-center justify-center p-4 overflow-hidden selection:bg-pink-500 selection:text-white font-sans">
      <RosePetalsOverlay showPetals={true} />

      {/* TOP ACTION BUTTONS BAR */}
      {(onAbToMaanJaa || onMaanGyi) && (
        <div className="absolute top-4 left-0 right-0 z-[99999999] flex items-center justify-center gap-2 sm:gap-3 px-4">
          {onAbToMaanJaa && (
            <button
              type="button"
              onClick={onAbToMaanJaa}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-mono text-xs font-black tracking-wider uppercase shadow-xl border border-pink-300/60 cursor-pointer active:scale-95 transition-transform"
            >
              🥺 AB TO MAAN JAA
            </button>
          )}
          {onMaanGyi && (
            <button
              type="button"
              onClick={onMaanGyi}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-white font-mono text-xs font-black tracking-wider uppercase shadow-xl border border-amber-300/60 cursor-pointer active:scale-95 transition-transform animate-pulse"
            >
              🎉 MAAN GYIIIIIII
            </button>
          )}
        </div>
      )}
      
      {/* Twinkling ambient stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.2 }}
            style={{ top: `${(i * 17) % 95}%`, left: `${(i * 23) % 95}%` }}
            className="absolute text-pink-300/40 text-sm"
          >
            ✨
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', damping: 20 }}
        className={`w-full max-w-lg bg-slate-900/95 backdrop-blur-2xl border-2 border-pink-500/80 p-8 sm:p-12 rounded-[2.5rem] shadow-[0_0_80px_rgba(236,72,153,0.35)] text-center space-y-6 relative overflow-hidden z-10 ${isShaking ? 'animate-shake' : ''}`}
      >
        <div className="w-24 h-24 mx-auto relative flex items-center justify-center">
          <TeddyBearSVG className="w-20 h-20 animate-bounce" />
          <div className="absolute -bottom-1 -right-1 bg-pink-600 p-2 rounded-full border-2 border-pink-300 text-amber-300 shadow-lg">
            <Key className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-pink-300 bg-pink-950/80 px-4 py-1.5 rounded-full border border-pink-800 tracking-widest inline-block">
            🔒 PASSCODE PROTECTED WEBSITE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-white tracking-tight drop-shadow">
            Enter Unique Code 🌸
          </h2>
          <p className="text-xs sm:text-sm text-pink-200 font-mono">
            Please enter the unique code to unlock Pragati's dedicated website!
          </p>
        </div>

        <form onSubmit={handleUnlockSubmit} className="space-y-4 pt-2">
          <div className="relative max-w-sm mx-auto flex items-center">
            <input
              type={showPassword ? 'text' : 'password'}
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Enter secret code..."
              className="w-full bg-slate-950 border-2 border-pink-500/50 focus:border-pink-400 rounded-2xl px-5 py-4 text-base font-mono text-white placeholder-slate-500 outline-none shadow-inner tracking-wider pr-12 text-center uppercase font-bold"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 text-slate-400 hover:text-pink-300 p-1 cursor-pointer transition-colors"
              title={showPassword ? 'Hide Passcode' : 'Show Passcode'}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full max-w-sm py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 text-white font-black font-mono text-sm sm:text-base shadow-2xl shadow-pink-500/30 cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2 border border-pink-300/40 mx-auto"
          >
            <ShieldCheck className="w-5 h-5 fill-white" />
            <span>UNLOCK WEBSITE ❤️</span>
          </button>
        </form>

        {errorMessage && (
          <p className="text-xs font-mono font-bold text-rose-400 animate-pulse bg-rose-950/90 border border-rose-800 p-2.5 rounded-xl">
            {errorMessage}
          </p>
        )}
      </motion.div>
    </div>
  );
}
