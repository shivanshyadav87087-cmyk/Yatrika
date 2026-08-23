import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Mail, Sparkles, ShieldCheck, RefreshCw } from 'lucide-react';

export default function MaintenanceView() {
  return (
    <div className="min-h-screen w-full bg-[#1e3d2f] text-[#f4f1e8] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-[#e8734a] selection:text-white">
      
      {/* Decorative Subtle Background Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e8734a_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Floating Animated Background Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#e8734a]/15 rounded-full blur-3xl pointer-events-none" 
      />

      {/* Floating Particles */}
      {[
        { top: '15%', left: '20%', delay: 0 },
        { top: '25%', left: '80%', delay: 1 },
        { top: '75%', left: '15%', delay: 2 },
        { top: '70%', left: '85%', delay: 0.5 },
      ].map((p, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, opacity: 0.2 }}
          animate={{ y: [-10, 10, -10], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ top: p.top, left: p.left }}
          className="absolute w-2 h-2 rounded-full bg-[#e8734a] pointer-events-none shadow-[0_0_8px_#e8734a]"
        />
      ))}

      <motion.div 
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-xl w-full text-center space-y-8 relative z-10"
      >
        
        {/* Animated Compass Icon (Outer ring rotates 2.5s loop, Terracotta Gem Core stays static with Pulsing Aura) */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          
          {/* Pulsing Aura Halo */}
          <div className="absolute inset-0 rounded-full bg-[#e8734a]/20 animate-ping opacity-75" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-2 rounded-full bg-[#2a5240]/60 backdrop-blur-sm border border-[#e8734a]/30 shadow-2xl" />

          <svg className="w-24 h-24 overflow-visible relative z-10" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Rotating Outer Ring */}
            <g className="animate-spin origin-center" style={{ animationDuration: '2.5s' }}>
              <circle cx="22" cy="22" r="19" stroke="#e8734a" strokeWidth="2.5" strokeOpacity="0.9" />
              <circle cx="22" cy="22" r="15" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="3 3" />
              
              {/* Compass Direction Ticks */}
              <line x1="22" y1="3" x2="22" y2="8" stroke="#e8734a" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="22" y1="36" x2="22" y2="41" stroke="#e8734a" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="3" y1="22" x2="8" y2="22" stroke="#e8734a" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="36" y1="22" x2="41" y2="22" stroke="#e8734a" strokeWidth="2.5" strokeLinecap="round" />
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
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2a5240] border border-[#e8734a]/50 text-[#f4f1e8] text-xs font-mono font-bold uppercase tracking-wider shadow-lg drop-shadow-[0_0_10px_rgba(232,115,74,0.3)]"
          >
            <Wrench className="w-3.5 h-3.5 text-[#e8734a] animate-pulse" />
            <span>Under Maintenance</span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#f4f1e8] tracking-tight leading-tight [text-shadow:_0_2px_10px_rgba(0,0,0,0.5)]">
            Yatrika is getting a fresh coat of trail markers
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-[#f4f1e8]/85 font-sans leading-relaxed max-w-lg mx-auto">
            We're mapping new hidden gems and tuning the AI. Back on the trail shortly.
          </p>
        </div>

        {/* Three Small Bouncing Dots (Staggered Animation, Terracotta #e8734a color) */}
        <div className="flex items-center justify-center gap-2.5 pt-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#e8734a] animate-bounce shadow-[0_0_8px_#e8734a]" style={{ animationDelay: '0s' }} />
          <div className="w-2.5 h-2.5 rounded-full bg-[#e8734a] animate-bounce shadow-[0_0_8px_#e8734a]" style={{ animationDelay: '0.15s' }} />
          <div className="w-2.5 h-2.5 rounded-full bg-[#e8734a] animate-bounce shadow-[0_0_8px_#e8734a]" style={{ animationDelay: '0.3s' }} />
        </div>

        {/* Contact Admin Box with Shimmer Animation */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-6 border-t border-[#e8734a]/25 space-y-3"
        >
          <span className="text-xs font-mono font-bold text-[#e8734a] uppercase tracking-wider block">
            📬 Have Questions or Emergency Inquiries?
          </span>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="mailto:shivanshyadav87087@gmail.com?subject=Yatrika%20Platform%20Inquiry"
            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#e8734a] hover:bg-[#d56239] text-[#1e3d2f] font-bold text-xs shadow-xl transition-all cursor-pointer overflow-hidden border border-amber-300/40"
          >
            <Mail className="w-4 h-4 text-[#1e3d2f] group-hover:rotate-12 transition-transform" />
            <span className="relative z-10">Contact Platform Admin</span>
          </motion.a>
        </motion.div>

      </motion.div>

    </div>
  );
}
