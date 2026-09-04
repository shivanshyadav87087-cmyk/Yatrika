import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Plus } from 'lucide-react';

export default function PersonalizedRoseGenerator({ onTriggerEasterEgg }) {
  const [roseNote, setRoseNote] = useState('');
  const [selectedColor, setSelectedColor] = useState('🌹 Red Rose');

  const [plantedRoses, setPlantedRoses] = useState(() => {
    try {
      const saved = localStorage.getItem('pragati_planted_roses_v2');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      { id: 1, type: '🌹 Red Rose', note: 'For Pragati, because your friendship brings so much warmth!' },
      { id: 2, type: '🌸 Pink Rose', note: 'For Pragati, because you have the best smile!' }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('pragati_planted_roses_v2', JSON.stringify(plantedRoses));
    } catch (e) {
      console.error(e);
    }
  }, [plantedRoses]);

  const handlePlantRose = (e) => {
    e.preventDefault();
    const noteText = roseNote.trim() || 'For Pragati, because you are awesome!';
    const newRose = {
      id: Date.now(),
      type: selectedColor,
      note: noteText
    };

    setPlantedRoses((prev) => [newRose, ...prev]);
    setRoseNote('');

    if (onTriggerEasterEgg) onTriggerEasterEgg('plant_rose');
  };

  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-rose-500/40 shadow-2xl space-y-6 text-center">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold uppercase">
          <Flower2 className="w-4 h-4 text-rose-400" />
          <span>Plant a Rose for Pragati 🌹</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">Personalized Virtual Rose Garden</h3>
        <p className="text-xs text-slate-300 font-mono">
          Pick a rose color, write a sweet reason, and plant it in Pragati's garden!
        </p>
      </div>

      {/* Plant Form */}
      <form onSubmit={handlePlantRose} className="space-y-4 max-w-lg mx-auto bg-slate-950 p-5 rounded-2xl border border-slate-800 text-left">
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 font-bold block">Choose Rose Type:</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
            {['🌹 Red Rose', '🌸 Pink Rose', '💛 Sunshine Rose', '💜 Purple Rose'].map((r) => (
              <button
                type="button"
                key={r}
                onClick={() => setSelectedColor(r)}
                className={`p-2.5 rounded-xl border text-center font-bold cursor-pointer transition-all ${
                  selectedColor === r 
                    ? 'bg-rose-600 text-white border-rose-400 shadow-md' 
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {r.split(' ')[0]} {r.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 font-bold block">For Pragati, because...</label>
          <input
            type="text"
            value={roseNote}
            onChange={(e) => setRoseNote(e.target.value)}
            placeholder="Write a sweet reason..."
            className="w-full bg-slate-900 border border-slate-800 focus:border-rose-400 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-sans"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-mono text-xs font-bold shadow-lg cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>PLANT THIS ROSE NOW 🌹</span>
        </button>
      </form>

      {/* Planted Roses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
        {plantedRoses.map((rose) => (
          <motion.div
            key={rose.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-1.5 shadow-md hover:border-rose-500/50 transition-colors relative overflow-hidden"
          >
            <div className="text-3xl animate-bounce" style={{ animationDuration: '3s' }}>
              {rose.type.split(' ')[0]}
            </div>
            <h5 className="text-xs font-bold text-rose-300 font-serif">{rose.type}</h5>
            <p className="text-[11px] font-sans text-slate-300 italic">"{rose.note}"</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
