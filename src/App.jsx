import React from 'react';
import PhishingDetector from './components/PhishingDetector';

export default function App() {
  return (
    <div className="min-h-screen w-full font-sans antialiased bg-slate-950 text-white">
      <PhishingDetector />
    </div>
  );
}
