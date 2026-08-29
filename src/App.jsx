import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import LoveSlideshow from './components/LoveSlideshow';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans antialiased bg-slate-950 text-white flex flex-col justify-between">
      
      {/* Top Navbar with Love Marquee Ticker */}
      <Navbar currentView="home" />
      
      {/* Main Front Home Page - Romantic Photo Slideshow */}
      <main className="pt-28 flex-1 flex flex-col items-center justify-center">
        <LoveSlideshow />
      </main>
      
      <Footer />
    </div>
  );
}
