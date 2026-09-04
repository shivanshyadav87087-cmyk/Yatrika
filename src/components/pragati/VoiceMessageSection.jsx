import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mic, Play, Pause } from 'lucide-react';
import { CONFIG } from './data';

export default function VoiceMessageSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef(null);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setHasError(false);
      }).catch(() => {
        setHasError(true);
        setIsPlaying(false);
      });
    }
  };

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-cyan-500/40 shadow-2xl space-y-5 text-center">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold uppercase">
          <Mic className="w-4 h-4 text-cyan-400" />
          <span>Voice Message Surprise 🎙️</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">There’s something I want to tell you...</h3>
      </div>

      <audio
        ref={audioRef}
        src={CONFIG.VOICE_MESSAGE_SRC}
        onEnded={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
      />

      <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/80 to-slate-950 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleAudio}
            className="w-14 h-14 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-500/30 cursor-pointer shrink-0 transition-transform active:scale-95"
          >
            {isPlaying ? <Pause className="w-7 h-7 fill-slate-950" /> : <Play className="w-7 h-7 fill-slate-950 ml-1" />}
          </button>

          <div className="text-left space-y-1">
            <h4 className="font-serif font-bold text-cyan-200 text-base">Listen to Voice Note</h4>
            <p className="text-xs text-slate-400 font-mono">
              {isPlaying ? 'Playing special voice message...' : 'Tap play to listen!'}
            </p>
          </div>
        </div>

        {/* Animated Waveform Visualizer */}
        {isPlaying ? (
          <div className="flex items-center gap-1.5 h-8">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={i}
                animate={{ height: ['8px', '32px', '12px', '24px', '8px'] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1 }}
                className="w-1.5 bg-cyan-400 rounded-full"
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-1.5 h-8 opacity-40">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="w-1.5 h-3 bg-slate-700 rounded-full" />
            ))}
          </div>
        )}
      </div>

      {hasError && (
        <p className="text-xs font-mono text-amber-300 bg-amber-950/60 p-3 rounded-xl border border-amber-800">
          (Place voice note audio file at <code>public/voice-message.mp3</code> to play seamlessly!)
        </p>
      )}
    </div>
  );
}
