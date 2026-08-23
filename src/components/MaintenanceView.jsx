import React from 'react';
import { Wrench, Mail } from 'lucide-react';

export default function MaintenanceView() {
  return (
    <div className="min-h-screen w-full bg-[#1e3d2f] text-[#f4f1e8] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-[#e8734a] selection:text-white">
      
      {/* Decorative Subtle Background Pattern & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#e8734a_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#e8734a]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-xl w-full text-center space-y-8 relative z-10">
        
        {/* Animated Compass Icon (Outer ring rotates 2.5s loop, Terracotta Gem Core stays static) */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <svg className="w-24 h-24 overflow-visible" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2a5240] border border-[#e8734a]/40 text-[#f4f1e8] text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
            <Wrench className="w-3.5 h-3.5 text-[#e8734a]" />
            <span>Under Maintenance</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#f4f1e8] tracking-tight leading-tight">
            Yatrika is getting a fresh coat of trail markers
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-[#f4f1e8]/80 font-sans leading-relaxed max-w-lg mx-auto">
            We're mapping new hidden gems and tuning the AI. Back on the trail shortly.
          </p>
        </div>

        {/* Three Small Bouncing Dots (Staggered Animation, Terracotta #e8734a color) */}
        <div className="flex items-center justify-center gap-2.5 pt-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#e8734a] animate-bounce" style={{ animationDelay: '0s' }} />
          <div className="w-2.5 h-2.5 rounded-full bg-[#e8734a] animate-bounce" style={{ animationDelay: '0.15s' }} />
          <div className="w-2.5 h-2.5 rounded-full bg-[#e8734a] animate-bounce" style={{ animationDelay: '0.3s' }} />
        </div>

        {/* Contact Admin Box */}
        <div className="pt-6 border-t border-[#e8734a]/20 space-y-3">
          <span className="text-xs font-mono font-bold text-[#e8734a] uppercase tracking-wider block">
            📬 Have Questions or Emergency Inquiries?
          </span>
          <a
            href="mailto:shivanshyadav87087@gmail.com?subject=Yatrika%20Platform%20Inquiry"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#e8734a] hover:bg-[#d56239] text-[#1e3d2f] font-bold text-xs shadow-xl transition-all hover:scale-105 cursor-pointer"
          >
            <Mail className="w-4 h-4 text-[#1e3d2f]" />
            <span>Contact Platform Admin</span>
          </a>
        </div>

      </div>

    </div>
  );
}
