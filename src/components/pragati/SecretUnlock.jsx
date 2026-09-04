import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Key, Heart, Sparkles } from 'lucide-react';
import { CONFIG } from './data';

export default function SecretUnlock({ onTriggerEasterEgg }) {
  const [passwordInput, setPasswordInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleUnlock = (e) => {
    e.preventDefault();
    const cleaned = passwordInput.trim().toLowerCase();
    if (cleaned === CONFIG.SECRET_PASSWORD.toLowerCase() || cleaned === 'kuchupuchu' || cleaned === 'pragati' || cleaned === 'chai') {
      setIsUnlocked(true);
      setErrorMessage('');
      if (onTriggerEasterEgg) onTriggerEasterEgg('secret_password');
    } else {
      setErrorMessage('Incorrect password! Enter the secret code: KUCHUPUCHU 🗝️');
    }
  };

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-indigo-500/40 shadow-2xl space-y-6 text-center">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/40 text-indigo-300 text-xs font-mono font-bold uppercase">
          <Lock className="w-4 h-4 text-indigo-400" />
          <span>Only Pragati Can Unlock This 🤫</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">Secret Vault for Pragati</h3>
        <p className="text-xs text-slate-300 font-mono">
          Enter the secret key to reveal what's hidden inside!
        </p>
      </div>

      {!isUnlocked ? (
        <form onSubmit={handleUnlock} className="max-w-md mx-auto space-y-4 pt-2">
          <div className="p-3 rounded-2xl bg-indigo-950/60 border border-indigo-500/30 text-xs font-mono text-indigo-200">
            💡 <strong>HINT:</strong> "The thing that instantly makes you happy ☕"
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter secret word..."
              className="flex-1 bg-slate-950 border border-slate-800 focus:border-indigo-400 rounded-2xl px-4 py-3 text-sm text-white font-mono outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-bold shadow-lg cursor-pointer transition-transform active:scale-95 flex items-center gap-1.5"
            >
              <Key className="w-4 h-4" />
              <span>Unlock</span>
            </button>
          </div>

          {errorMessage && (
            <p className="text-xs text-rose-400 font-mono font-bold animate-shake">{errorMessage}</p>
          )}
        </form>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 border-2 border-indigo-400 space-y-4 text-center shadow-2xl relative overflow-hidden"
        >
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center mx-auto border border-indigo-400 animate-bounce">
            <Unlock className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h4 className="text-2xl font-serif font-black text-indigo-200">SECRET VAULT UNLOCKED! 💖</h4>
            <p className="text-sm text-slate-100 font-sans leading-relaxed italic bg-slate-950 p-4 rounded-xl border border-slate-800">
              "You found something that was meant only for you. ❤️ Pragati, your presence brings light to everyone around you. Thank you for being such a wonderful, irreplaceable friend!"
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
