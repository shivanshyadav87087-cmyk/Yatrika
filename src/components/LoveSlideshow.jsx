import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Heart, Sparkles } from 'lucide-react';

const SLIDES = [
  { id: 1, src: '/images/slides/slide_1.jpg', caption: 'Cute Couple ❤️ Rishav & Gungun' },
  { id: 2, src: '/images/slides/slide_2.jpg', caption: 'Cute Couple ❤️ Aizen & Kashvi' },
  { id: 3, src: '/images/slides/slide_3.jpg', caption: 'Cute Couple ❤️ Forever & Always' },
  { id: 4, src: '/images/slides/slide_4.jpg', caption: 'Cute Couple ❤️ Rishav & Gungun' },
  { id: 5, src: '/images/slides/slide_5.jpg', caption: 'Cute Couple ❤️ Aizen & Kashvi' },
];

export default function LoveSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto advance slides every 4 seconds
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] w-full bg-slate-950 text-white flex flex-col items-center justify-center overflow-hidden select-none">
      
      {/* Background Ambient Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-950/50 via-slate-950 to-black pointer-events-none" />

      {/* Floating Heart Particles Animation */}
      {[
        { top: '12%', left: '15%', delay: 0 },
        { top: '25%', left: '85%', delay: 1 },
        { top: '75%', left: '10%', delay: 2 },
        { top: '80%', left: '88%', delay: 0.5 },
        { top: '50%', left: '5%', delay: 1.5 },
        { top: '40%', left: '94%', delay: 2.5 },
      ].map((p, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, opacity: 0.3 }}
          animate={{ y: [-15, 15, -15], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ top: p.top, left: p.left }}
          className="absolute text-rose-500 pointer-events-none drop-shadow-[0_0_10px_#f43f5e]"
        >
          <Heart className="w-5 h-5 fill-rose-500" />
        </motion.div>
      ))}

      {/* Bold Top Marquee Ticker with CUTE COUPLE */}
      <div className="w-full bg-gradient-to-r from-rose-600 via-pink-500 to-rose-600 text-white font-extrabold text-sm py-3 border-y border-rose-400/40 shadow-xl overflow-hidden font-sans uppercase tracking-widest flex items-center z-20">
        <marquee className="w-full tracking-widest font-black text-sm sm:text-base" behavior="scroll" direction="left" scrollamount="7">
          💖 CUTE COUPLE 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 RISHAV LOVES GUNGUN 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 AIZEN LOVES KASHVI 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 CUTE COUPLE 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 RISHAV LOVES GUNGUN 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 AIZEN LOVES KASHVI 💖
        </marquee>
      </div>

      {/* Main Slideshow Container */}
      <div className="relative w-full max-w-4xl px-4 py-8 flex flex-col items-center justify-center flex-1 z-10">
        
        {/* Main Image Frame */}
        <div className="relative w-full h-[450px] sm:h-[550px] rounded-3xl overflow-hidden border-2 border-rose-500/40 shadow-[0_0_50px_rgba(244,63,94,0.3)] bg-slate-900 flex items-center justify-center">
          
          <AnimatePresence mode="wait">
            <motion.img
              key={SLIDES[currentIndex].id}
              src={SLIDES[currentIndex].src}
              alt={SLIDES[currentIndex].caption}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-contain bg-black/80"
            />
          </AnimatePresence>

          {/* Overlay Gradient Shading */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 p-3 rounded-full bg-black/50 hover:bg-rose-600/80 text-white backdrop-blur-md border border-rose-500/40 transition-all hover:scale-110 cursor-pointer shadow-lg z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 p-3 rounded-full bg-black/50 hover:bg-rose-600/80 text-white backdrop-blur-md border border-rose-500/40 transition-all hover:scale-110 cursor-pointer shadow-lg z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Overlay Title Badge */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-2.5 rounded-2xl bg-black/70 backdrop-blur-md border border-rose-500/50 shadow-2xl flex items-center gap-3 text-center z-20">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
            <span className="font-serif font-black text-lg sm:text-2xl text-white tracking-wide drop-shadow-[0_2px_10px_rgba(244,63,94,0.6)]">
              {SLIDES[currentIndex].caption}
            </span>
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
          </div>

        </div>

        {/* Slideshow Controls Bar */}
        <div className="mt-6 flex items-center justify-between w-full max-w-md bg-slate-900/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-rose-500/30 shadow-xl">
          
          {/* Play / Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-xl bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-mono font-bold"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-2">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all rounded-full cursor-pointer ${
                  currentIndex === idx
                    ? 'w-6 h-2.5 bg-rose-500 shadow-[0_0_8px_#f43f5e]'
                    : 'w-2.5 h-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          <span className="text-xs font-mono font-bold text-rose-400">
            {currentIndex + 1} / {SLIDES.length}
          </span>
        </div>

        {/* Bottom Love Statements Display */}
        <div className="mt-8 text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold uppercase tracking-widest shadow-md">
            <Sparkles className="w-4 h-4 text-rose-400 animate-spin" />
            <span>Cute Couple Specials</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-black bg-gradient-to-r from-amber-300 via-rose-300 to-pink-300 bg-clip-text text-transparent uppercase tracking-wider drop-shadow-md">
            CUTE COUPLE
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 pt-1">
            <h3 className="text-xl sm:text-2xl font-serif font-black text-white uppercase tracking-wider drop-shadow-md">
              RISHAV LOVES GUNGUN
            </h3>
            <span className="hidden sm:inline text-rose-500 font-bold">•</span>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-white uppercase tracking-wider drop-shadow-md">
              AIZEN LOVES KASHVI
            </h3>
          </div>
        </div>

      </div>

      {/* Bold Bottom Marquee Ticker with CUTE COUPLE */}
      <div className="w-full bg-gradient-to-r from-rose-600 via-pink-500 to-rose-600 text-white font-extrabold text-sm py-3 border-t border-rose-400/40 shadow-xl overflow-hidden font-sans uppercase tracking-widest flex items-center z-20">
        <marquee className="w-full tracking-widest font-black text-sm sm:text-base" behavior="scroll" direction="right" scrollamount="7">
          💖 CUTE COUPLE 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 RISHAV LOVES GUNGUN 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 AIZEN LOVES KASHVI 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 CUTE COUPLE 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 RISHAV LOVES GUNGUN 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 AIZEN LOVES KASHVI 💖
        </marquee>
      </div>

    </div>
  );
}
