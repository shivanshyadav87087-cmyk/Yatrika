import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Mail, Sparkles, ShieldCheck, RefreshCw, AlertTriangle } from 'lucide-react';

export default function MaintenanceView() {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Decorative Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

      {/* Ambient Animated Glowing Gradient Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-br from-amber-500/20 via-terracotta-500/20 to-transparent rounded-full blur-3xl pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tl from-indigo-500/20 via-amber-600/15 to-transparent rounded-full blur-3xl pointer-events-none" 
      />

      {/* Floating Shimmering Trail Particles */}
      {[
        { top: '15%', left: '18%', delay: 0 },
        { top: '22%', left: '82%', delay: 1 },
        { top: '78%', left: '14%', delay: 2 },
        { top: '72%', left: '88%', delay: 0.5 },
        { top: '45%', left: '8%', delay: 1.5 },
        { top: '55%', left: '92%', delay: 2.5 },
      ].map((p, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, opacity: 0.3 }}
          animate={{ y: [-12, 12, -12], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ top: p.top, left: p.left }}
          className="absolute w-2 h-2 rounded-full bg-amber-400 pointer-events-none shadow-[0_0_12px_#f59e0b]"
        />
      ))}

      {/* Main Glassmorphism Maintenance Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-2xl w-full bg-slate-900/90 backdrop-blur-2xl p-8 sm:p-12 rounded-3xl border-2 border-amber-500/40 shadow-2xl text-center space-y-8 relative z-10"
      >
        
        {/* Animated Compass Icon (Outer ring rotates 2.5s loop, Terracotta Gem Core stays static with Pulsing Aura) */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          
          {/* Pulsing Outer Halo */}
          <div className="absolute inset-0 rounded-full bg-amber-500/20 animate-ping opacity-75" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-1.5 rounded-full bg-slate-950/80 backdrop-blur-sm border border-amber-500/40 shadow-2xl" />

          <svg className="w-24 h-24 overflow-visible relative z-10" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Rotating Outer Ring */}
            <g className="animate-spin origin-center" style={{ animationDuration: '2.5s' }}>
              <circle cx="22" cy="22" r="19" stroke="#f59e0b" strokeWidth="2.5" strokeOpacity="0.9" />
              <circle cx="22" cy="22" r="15" stroke="#e8734a" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 3" />
              
              {/* Compass Direction Ticks */}
              <line x1="22" y1="3" x2="22" y2="8" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="22" y1="36" x2="22" y2="41" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="3" y1="22" x2="8" y2="22" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="36" y1="22" x2="41" y2="22" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Static Inner Terracotta Gem Core (#e8734a) */}
            <path d="M22 12 L29 22 L22 32 L15 22 Z" fill="#e8734a" />
            <path d="M22 12 L29 22 L22 22 Z" fill="#ffffff" fillOpacity="0.45" />
          </svg>
        </div>

        <div className="space-y-4">
          {/* Small Pill/Badge above Headline */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-950/90 to-slate-900 border border-amber-500/50 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider shadow-lg drop-shadow-[0_0_12px_rgba(245,158,11,0.35)]"
          >
            <Wrench className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Under Maintenance</span>
          </motion.div>

          {/* Headline with Gradient Accent */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight leading-tight">
            Yatrika is getting a fresh coat of{' '}
            <span className="bg-gradient-to-r from-terracotta-500 via-amber-400 to-amber-200 bg-clip-text text-transparent italic">
              trail markers
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed max-w-lg mx-auto">
            We're mapping new hidden gems and tuning the AI. Back on the trail shortly.
          </p>
        </div>

        {/* Three Small Bouncing Dots (Staggered Animation, Terracotta #e8734a color) */}
        <div className="flex items-center justify-center gap-2.5 pt-1">
          <div className="w-3 h-3 rounded-full bg-amber-400 animate-bounce shadow-[0_0_10px_#f59e0b]" style={{ animationDelay: '0s' }} />
          <div className="w-3 h-3 rounded-full bg-amber-400 animate-bounce shadow-[0_0_10px_#f59e0b]" style={{ animationDelay: '0.15s' }} />
          <div className="w-3 h-3 rounded-full bg-amber-400 animate-bounce shadow-[0_0_10px_#f59e0b]" style={{ animationDelay: '0.3s' }} />
        </div>

        {/* Status Telemetry */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-1.5">
            <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />
            <span>AI Mapping Upgrade</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Safety SOS: Active 24/7</span>
          </div>
        </div>

        {/* Contact Admin Box with Shimmer Animation */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-6 border-t border-slate-800 space-y-3"
        >
          <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
            📬 Have Questions or Emergency Inquiries?
          </span>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="mailto:shivanshyadav87087@gmail.com?subject=Yatrika%20Platform%20Inquiry"
            className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-terracotta-500 via-amber-600 to-terracotta-600 hover:from-terracotta-600 hover:to-amber-700 text-white font-bold text-xs shadow-2xl shadow-terracotta-500/40 border border-amber-300/40 transition-all cursor-pointer overflow-hidden"
          >
            <Mail className="w-4 h-4 text-amber-200 group-hover:rotate-12 transition-transform" />
            <span className="relative z-10">Contact Platform Admin</span>
          </motion.a>
        </motion.div>

      </motion.div>

    </div>
  );
}
