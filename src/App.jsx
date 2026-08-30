import React from 'react';
import PragatiSpecial from './components/PragatiSpecial';

export default function App() {
  return (
    <div className="min-h-screen w-full font-sans antialiased bg-slate-950 text-white flex flex-col items-center justify-center">
      <main className="w-full min-h-screen flex flex-col justify-between">
        <PragatiSpecial />
      </main>
    </div>
  );
}
