import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Mail, Sparkles, ShieldCheck, RefreshCw, AlertTriangle, Server, WifiOff, Activity, Lock, ArrowRight } from 'lucide-react';

export default function MaintenanceView() {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans selection:bg-rose-500 selection:text-slate-950">
      
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:32px_32px] opacity-15 pointer-events-none" />

      {/* Atmospheric Glowing Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-rose-600/25 via-amber-500/20 to-transparent rounded-full blur-3xl pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1.3, 1, 1.3], opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tl from-cyan-600/20 via-rose-600/15 to-transparent rounded-full blur-3xl pointer-events-none" 
      />

      {/* Floating Warning Particles */}
      {[
        { top: '12%', left: '15%', delay: 0 },
        { top: '20%', left: '85%', delay: 1 },
        { top: '80%', left: '12%', delay: 2 },
        { top: '75%', left: '85%', delay: 0.5 },
        { top: '48%', left: '6%', delay: 1.5 },
        { top: '52%', left: '94%', delay: 2.5 },
      ].map((p, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, opacity: 0.3 }}
          animate={{ y: [-15, 15, -15], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ top: p.top, left: p.left }}
          className="absolute w-2.5 h-2.5 rounded-full bg-rose-500 pointer-events-none shadow-[0_0_15px_#f43f5e]"
        />
      ))}

      {/* Main Glassmorphism Website Down Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-2xl w-full bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-10 rounded-3xl border-2 border-rose-500/50 shadow-[0_0_50px_rgba(244,63,94,0.25)] text-center space-y-6 sm:space-y-8 relative z-10"
      >
        
        {/* Animated High-Tech Server Radar / Compass Core */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          {/* Outer Pulsing Ping Ring */}
          <div className="absolute inset-0 rounded-full bg-rose-500/20 animate-ping opacity-75" style={{ animationDuration: '2.5s' }} />
          <div className="absolute inset-2 rounded-full bg-slate-950/90 backdrop-blur-sm border-2 border-rose-500/50 shadow-2xl flex items-center justify-center">
            <WifiOff className="w-10 h-10 text-rose-500 animate-pulse" />
          </div>

          <svg className="w-28 h-28 overflow-visible absolute inset-0" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Rotating Outer Tech Ring */}
            <g className="animate-spin origin-center" style={{ animationDuration: '3s' }}>
              <circle cx="22" cy="22" r="20" stroke="#f43f5e" strokeWidth="2" strokeOpacity="0.8" strokeDasharray="6 4" />
            </g>
          </svg>
        </div>

        {/* Header Text Section */}
        <div className="space-y-3">
          {/* Status Badge */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/80 border border-rose-500/60 text-rose-300 text-xs font-mono font-bold uppercase tracking-wider shadow-lg shadow-rose-500/20"
          >
            <AlertTriangle className="w-4 h-4 text-rose-400 animate-bounce" />
            <span>🚨 WEBSITE TEMPORARILY DOWN</span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white tracking-tight leading-tight">
            System Under Maintenance &{' '}
            <span className="bg-gradient-to-r from-rose-500 via-amber-400 to-rose-300 bg-clip-text text-transparent italic">
              Upgrading Engine
            </span>
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-lg mx-auto">
            Our platform servers are currently down for scheduled maintenance and performance optimizations. We will be back online shortly!
          </p>
        </div>

        {/* Animated Progress Bar */}
        <div className="space-y-2 max-w-md mx-auto bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-rose-400 animate-spin" />
              System Maintenance Progress
            </span>
            <span className="text-rose-400 font-bold">85% Complete</span>
          </div>

          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: "85%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 rounded-full shadow-[0_0_12px_#f43f5e]"
            />
          </div>
        </div>

        {/* Live System Telemetry Ticker */}
        <div className="pt-1 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950 border border-slate-800">
            <Server className="w-3.5 h-3.5 text-rose-400" />
            <span>Server: <strong className="text-rose-400">OFFLINE (Maintenance)</strong></span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950 border border-slate-800">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Data Safety: <strong className="text-emerald-400">100% SECURE</strong></span>
          </div>
        </div>

        {/* Contact Platform Admin Section */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-6 border-t border-slate-800 space-y-3"
        >
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
            📬 Urgent Inquiry or Support Needed?
          </span>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="mailto:shivanshyadav87087@gmail.com?subject=Website%20Down%20Inquiry"
            className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-slate-950 font-black text-xs shadow-2xl shadow-rose-500/30 border border-rose-300/40 transition-all cursor-pointer overflow-hidden"
          >
            <Mail className="w-4 h-4 text-slate-950 group-hover:rotate-12 transition-transform" />
            <span className="relative z-10">CONTACT PLATFORM ADMIN</span>
            <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>

      </motion.div>

    </div>
  );
}

