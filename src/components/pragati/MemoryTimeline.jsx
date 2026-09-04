import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar } from 'lucide-react';
import { MEMORY_TIMELINE } from './data';

export default function MemoryTimeline() {
  return (
    <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-purple-500/40 shadow-2xl space-y-6 text-center">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/40 text-purple-300 text-xs font-mono font-bold uppercase">
          <Calendar className="w-4 h-4 text-purple-400" />
          <span>Our Little Memories 🌸</span>
        </div>
        <h3 className="text-2xl font-serif font-black text-white">Friendship Timeline Scrapbook</h3>
        <p className="text-xs text-slate-300 font-mono">
          A vertical timeline of moments and chats that mean the world!
        </p>
      </div>

      {/* Vertical Scrapbook Timeline */}
      <div className="relative border-l-2 border-purple-500/40 ml-4 sm:ml-8 space-y-6 text-left pt-2">
        {MEMORY_TIMELINE.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative pl-6 sm:pl-8 group"
          >
            {/* Timeline Dot Icon */}
            <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-purple-950 border-2 border-purple-400 flex items-center justify-center text-sm shadow-md group-hover:scale-110 transition-transform">
              {item.emoji}
            </div>

            {/* Memory Card */}
            <div className={`p-4 sm:p-5 rounded-2xl border ${item.color} backdrop-blur-md shadow-lg space-y-1.5 transition-colors`}>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-300 bg-purple-950/80 px-2.5 py-0.5 rounded-full border border-purple-800">
                {item.date}
              </span>
              <h4 className="text-base font-bold font-serif text-white">{item.title}</h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">{item.message}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
