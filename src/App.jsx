import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Sparkles, ShieldCheck, RefreshCw, AlertTriangle, Hammer, Wrench, Mail } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  // Enforce Light Theme permanently across document
  useEffect(() => {
    localStorage.setItem('yatrika_theme', 'light');
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }, []);

  const handleNavigateView = (viewKey) => {
    setCurrentView(viewKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans antialiased selection:bg-terracotta-500 selection:text-white bg-slate-950 text-white flex flex-col justify-between">
      
      {/* Top Navbar with Maintenance Marquee Banner */}
      <Navbar 
        currentView={currentView} 
        onNavigate={handleNavigateView} 
      />
      
      {/* Blanked Main Content - Clean Full-Screen Maintenance Mode */}
      <main className="pt-28 pb-16 flex-1 flex items-center justify-center px-4 relative overflow-hidden topo-pattern-dark">
        
        {/* Ambient Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-terracotta-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl w-full bg-slate-900/90 backdrop-blur-2xl p-8 sm:p-12 rounded-3xl border-2 border-amber-500/40 shadow-2xl text-center space-y-6 relative overflow-hidden z-10"
        >
          {/* Animated Gear Icon */}
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500/20 to-terracotta-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto shadow-xl">
            <Wrench className="w-10 h-10 text-amber-400 animate-spin" style={{ animationDuration: '12s' }} />
          </div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/80 border border-amber-700 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Platform Maintenance Mode</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white tracking-tight leading-snug">
              System Maintenance in Progress
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-lg mx-auto">
              We are currently performing scheduled AI database upgrades, geospatial mapping telematics updates, and safety infrastructure maintenance across all 29 Indian States & UTs.
            </p>
          </div>

          {/* Marquee Banner Reference Box */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold leading-relaxed shadow-inner">
            <span>⚠️ NOTICE: PLATFORM IS CURRENTLY UNDERGOING SCHEDULED AI DATABASE MAINTENANCE & TELEMATICS UPDATES. SOME FEATURES MAY EXPERIENCE TEMPORARY UPDATES. THANK YOU FOR YOUR PATIENCE! ⚠️</span>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />
              <span>Estimated Resume: Shortly</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Safety SOS: Active 24/7</span>
            </div>
          </div>

          {/* Contact Admin Section (Hidden Email in Text, Functional Action Button) */}
          <div className="pt-6 border-t border-slate-800 space-y-3">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
              📬 Have Questions or Platform Inquiries?
            </span>
            <a
              href="mailto:shivanshyadav87087@gmail.com?subject=Yatrika%20Platform%20Inquiry"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-xl transition-all hover:scale-105 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-slate-950" />
              <span>Contact Platform Admin</span>
            </a>
          </div>
        </motion.div>

      </main>
      
      <Footer />
    </div>
  );
}
