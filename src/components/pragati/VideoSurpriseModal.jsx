import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, X, Sparkles, Heart, Play } from 'lucide-react';
import { CONFIG } from './data';

export default function VideoSurpriseModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-pink-500/50 shadow-2xl space-y-5 text-center">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/40 text-pink-300 text-xs font-mono font-bold uppercase">
          <Video className="w-4 h-4 text-pink-400" />
          <span>Video Memory Surprise 🎬</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">A Little Cinematic Gift</h3>
      </div>

      {/* Mysterious Preview Card */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsOpen(true)}
        className="p-8 rounded-3xl bg-gradient-to-br from-pink-950 via-slate-900 to-rose-950 border-2 border-pink-400/70 shadow-2xl flex flex-col items-center justify-center gap-3 cursor-pointer group relative overflow-hidden"
      >
        <div className="w-16 h-16 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-lg shadow-pink-500/40 group-hover:scale-110 transition-transform">
          <Play className="w-8 h-8 fill-white ml-1" />
        </div>
        <h4 className="text-lg font-serif font-bold text-pink-200">🎁 "There’s a little surprise waiting for you..."</h4>
        <span className="text-xs font-mono text-pink-400 font-bold bg-pink-950 px-4 py-1 rounded-full border border-pink-800 uppercase tracking-widest">
          Tap To Open Video 🎬
        </span>
      </motion.div>

      {/* Cinematic Modal */}
      {isOpen && createPortal(
        <AnimatePresence>
          <div
            className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="bg-slate-900/95 border-2 border-pink-500 p-6 sm:p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-2xl w-full max-h-[85vh] sm:max-h-[90vh] my-auto overflow-y-auto relative backdrop-blur-xl z-[100000]"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-pink-400 bg-pink-950 px-3 py-1 rounded-full border border-pink-800">
                  VIDEO SURPRISE FOR PRAGATI 🎬
                </span>
                <h3 className="text-2xl font-serif font-black text-white">Special Video Corner ❤️</h3>
              </div>

              {/* Video Frame */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-pink-400/80 bg-black aspect-video flex items-center justify-center shadow-2xl">
                <video
                  controls
                  src={CONFIG.VIDEO_SRC}
                  onEnded={() => setVideoEnded(true)}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fallback placeholder if video file is missing
                    e.target.style.display = 'none';
                    const fallback = e.target.nextElementSibling;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />

                {/* Graceful Fallback if Video File is Missing */}
                <div className="hidden flex-col items-center justify-center p-6 text-center space-y-3 bg-gradient-to-br from-pink-950 via-slate-950 to-slate-900 w-full h-full">
                  <Video className="w-12 h-12 text-pink-400 animate-pulse" />
                  <h4 className="text-base font-serif font-bold text-pink-200">Pragati's Video Memory</h4>
                  <p className="text-xs font-mono text-slate-300">
                    (Place video at <code>public/pragati-video.mp4</code> to watch seamlessly!)
                  </p>
                </div>
              </div>

              {/* Post Video Reveal Message */}
              {videoEnded && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-pink-950/80 border border-pink-500/50 space-y-3"
                >
                  <p className="text-sm font-serif font-bold text-pink-200 italic">
                    "Okay… that smile deserved its own little corner here. ❤️"
                  </p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-mono text-xs font-bold cursor-pointer hover:scale-105 transition-transform"
                  >
                    Continue →
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
