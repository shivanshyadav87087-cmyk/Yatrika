import React from 'react';
import WinterArcTracker from './components/WinterArcTracker';

export default function App() {
  return (
    <div className="min-h-screen w-full font-sans antialiased bg-slate-950 text-white flex flex-col justify-between">
      <WinterArcTracker />
    </div>
  );
}
