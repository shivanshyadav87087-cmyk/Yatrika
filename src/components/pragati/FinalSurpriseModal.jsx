import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X, Star, Copy, Check, Feather, Mail, Bookmark } from 'lucide-react';
import { TeddyBearSVG } from './TeddyCompanion';

export default function FinalSurpriseModal({ onTriggerEasterEgg }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    if (onTriggerEasterEgg) onTriggerEasterEgg('final_surprise');
  };

  const letterText = `Dearest Pragati,

Before you close this page today, I wanted to leave you with something truly special.

This entire website isn’t just a collection of buttons or animations — every single color, rose petal, teddy hug, decision wheel option, and line of code was crafted specifically for you.

Life can get busy, confusing, and stressful at times. But whenever you feel overwhelmed, I want you to remember:
• Your smile has an unbelievable charm that brightens up any room.
• You don't have to figure out everything today. Take it step by step, one cup of chai at a time ☕
• You are far smarter, stronger, and more special than you give yourself credit for.

No matter where life takes you or how tough a day feels, remember that this page, Teddy 🧸, and a true friend will always be in your corner, cheering for your happiness, peace, and success.

Thank you for being such a wonderful, sweet, and awesome person. Keep smiling, stay happy, and never forget how truly valued you are! ❤️`;

  const handleCopy = () => {
    navigator.clipboard.writeText(letterText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-rose-500/50 shadow-2xl space-y-5 text-center my-8">
      <div className="space-y-1">
        <span className="text-xs font-mono text-pink-300 font-bold uppercase tracking-widest block">
          One Last Thing... 🌸
        </span>
        <h3 className="text-2xl sm:text-3xl font-serif font-black text-white">Before You Leave Today ❤️</h3>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleOpen}
        className="px-8 py-4 rounded-3xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 text-white font-black font-mono text-sm sm:text-base shadow-2xl shadow-pink-500/30 cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2.5 mx-auto border border-pink-300/40"
      >
        <Heart className="w-5 h-5 fill-white animate-pulse" />
        <span>CLICK THIS BEFORE YOU LEAVE ❤️</span>
      </motion.button>

      {/* Fullscreen Cinematic Experience Modal rendered directly onto document.body via Portal */}
      {isOpen && createPortal(
        <AnimatePresence>
          <div
            className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 backdrop-blur-xl p-3 sm:p-6 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            {/* Ambient Stars & Floating Petals Overlay */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    opacity: [0.2, 0.9, 0.2],
                    y: [-20, 20],
                    scale: [0.8, 1.2, 0.8]
                  }}
                  transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.15 }}
                  style={{
                    top: `${(i * 13) % 95}%`,
                    left: `${(i * 19) % 95}%`
                  }}
                  className="absolute text-pink-300/60 text-sm sm:text-base"
                >
                  {i % 2 === 0 ? '✨' : '🌸'}
                </motion.div>
              ))}
            </div>

            {/* GRAND LARGE LETTER CONTAINER */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-gradient-to-b from-slate-900 via-slate-950 to-pink-950/95 border-2 border-pink-400/80 p-6 sm:p-12 rounded-[2.5rem] shadow-[0_0_80px_rgba(244,63,94,0.35)] space-y-6 max-w-3xl sm:max-w-4xl w-full max-h-[85vh] sm:max-h-[90vh] my-auto overflow-y-auto relative backdrop-blur-2xl text-left border-t-4 border-t-pink-400 z-[100000]"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-2xl bg-slate-800/80 hover:bg-rose-600 text-slate-300 hover:text-white cursor-pointer transition-all border border-slate-700 shadow-lg z-10"
                title="Close Letter"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Letter Top Header with Wax Seal & Badges */}
              <div className="flex flex-col items-center justify-center text-center space-y-3 pt-2 border-b border-pink-500/30 pb-6 relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-amber-500 p-0.5 shadow-xl shadow-rose-500/30 flex items-center justify-center relative animate-pulse">
                  <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-pink-400 border border-pink-400/50">
                    <Feather className="w-8 h-8 sm:w-10 sm:h-10 text-pink-300" />
                  </div>
                  <span className="absolute -bottom-2 bg-pink-600 text-white text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider font-bold border border-pink-300 shadow">
                    WAX SEALED 💌
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-mono text-pink-300 font-bold uppercase tracking-widest bg-pink-950/80 px-4 py-1 rounded-full border border-pink-800">
                    PERSONAL FAREWELL LETTER FOR PRAGATI 🌸
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-serif font-black text-white drop-shadow-md">
                    A Special Message Just For You
                  </h2>
                </div>
              </div>

              {/* REALISTIC LARGE LETTER BODY */}
              <div className="bg-slate-950/80 p-6 sm:p-10 rounded-3xl border border-pink-500/30 shadow-inner space-y-5 text-slate-100 font-serif leading-relaxed sm:leading-loose text-base sm:text-lg md:text-xl font-medium relative">
                
                {/* Salutation */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="font-bold text-pink-300 text-xl sm:text-2xl italic">
                    Dearest Pragati,
                  </span>
                  <span className="text-xs font-mono text-slate-300 italic flex items-center gap-1">
                    <Bookmark className="w-3.5 h-3.5 text-pink-400" />
                    Written with warmth & care ❤️
                  </span>
                </div>

                {/* Paragraphs */}
                <p className="text-slate-100">
                  Before you close this page today, I wanted to leave you with something truly special.
                </p>

                <p className="text-slate-200">
                  This entire website isn’t just a collection of buttons or animations — every single color, rose petal, teddy hug, decision wheel option, and line of code was crafted specifically for you.
                </p>

                <div className="bg-gradient-to-r from-pink-950/60 to-slate-900 p-4 sm:p-6 rounded-2xl border-l-4 border-l-pink-400 space-y-2 text-sm sm:text-base text-pink-100 font-sans italic">
                  <p className="font-bold text-pink-300 font-serif text-base sm:text-lg">Life can get busy, confusing, and stressful at times. But whenever you feel overwhelmed, remember:</p>
                  <ul className="space-y-2 pt-1 font-serif text-slate-200">
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400">🌹</span>
                      <span>Your smile has an unbelievable charm that brightens up any room.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400">☕</span>
                      <span>You don't have to figure out everything today. Take it step by step, one cup of chai at a time.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400">✨</span>
                      <span>You are far smarter, stronger, and more special than you give yourself credit for.</span>
                    </li>
                  </ul>
                </div>

                <p className="text-slate-100">
                  No matter where life takes you or how tough a day feels, remember that this page, Teddy 🧸, and a true friend will always be in your corner, cheering for your happiness, peace, and success.
                </p>

                <p className="text-pink-200 font-serif font-bold text-base sm:text-xl">
                  Thank you for being such a wonderful, sweet, and awesome person. Keep smiling, stay happy, and never forget how truly valued you are! ❤️
                </p>

                {/* LETTER SIGNATURE FOOTER */}
                <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
                  {/* Left: Cute Teddy Companion Graphic */}
                  <div className="flex items-center gap-3 bg-slate-900/90 p-3.5 rounded-2xl border border-pink-500/30">
                    <TeddyBearSVG className="w-12 h-12 sm:w-14 sm:h-14 animate-bounce" />
                    <div className="text-left font-mono">
                      <span className="text-xs text-pink-300 font-bold block">Teddy Companion 🧸</span>
                      <span className="text-[11px] text-slate-300 italic">"I'm always cheering for you, Pragati!"</span>
                    </div>
                  </div>

                  {/* Right: Signature */}
                  <div className="text-right font-serif space-y-1">
                    <span className="text-xs text-slate-300 block font-mono">With endless care & true friendship,</span>
                    <span className="text-xl sm:text-2xl font-bold text-pink-400 italic block">Your Best Friend ❤️</span>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleCopy}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-pink-200 font-mono text-xs font-bold border border-pink-500/40 shadow-lg cursor-pointer transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  {isCopied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-pink-400" />}
                  <span>{isCopied ? 'LETTER COPIED TO CLIPBOARD! ✨' : 'COPY LETTER TEXT 📋'}</span>
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-600 to-amber-600 hover:from-pink-500 hover:to-amber-500 text-white font-mono text-xs font-black shadow-xl shadow-pink-500/30 cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>CLOSE & KEEP SMILING ALWAYS 😊</span>
                </button>
              </div>

            </motion.div>
          </div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
