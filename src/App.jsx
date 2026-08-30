import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import PragatiSpecial from './components/PragatiSpecial';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans antialiased bg-slate-950 text-white flex flex-col justify-between">
      
      {/* Top Navbar */}
      <Navbar currentView="home" />
      
      {/* Dedicated Friendship Landing Page for Pragati */}
      <main className="pt-20 flex-1 flex flex-col items-center justify-center">
        <PragatiSpecial />
      </main>
      
      <Footer />
    </div>
  );
}
