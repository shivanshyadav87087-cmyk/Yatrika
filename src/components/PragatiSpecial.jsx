import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star, Quote, Music, Sun, ShieldCheck, Volume2, VolumeX, Play } from 'lucide-react';

// Realistic Organic Rose Petal SVG Icon
const RosePetalSVG = ({ fill = "#f43f5e", style }) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={style}>
    <path
      d="M16 2C9.5 2 4 7.5 4 14.5C4 21.5 10.5 28.5 16 30C21.5 28.5 28 21.5 28 14.5C28 7.5 22.5 2 16 2Z"
      fill={fill}
      fillOpacity="0.88"
    />
    <path
      d="M16 2C12.5 8.5 11 15.5 16 30"
      stroke="#ffffff"
      strokeWidth="1"
      strokeOpacity="0.45"
    />
  </svg>
);

// Generate 20 distinct falling rose petals across the screen
const PETALS = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  left: `${(i * 5 + (i * 7) % 7) % 94}%`,
  duration: 6 + (i % 5) * 1.4,
  delay: (i % 7) * 0.7,
  size: 20 + (i % 4) * 6,
  color: i % 4 === 0 ? '#f43f5e' : i % 4 === 1 ? '#e11d48' : i % 4 === 2 ? '#fb7185' : '#fda4af',
  sway: (i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 10)
}));

export default function PragatiSpecial() {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(1);
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);

  const handleLike = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikeCount(prev => prev + 1);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-white flex flex-col items-center justify-between overflow-hidden select-none font-sans selection:bg-pink-500 selection:text-white">
      
      {/* Falling Rose Petals Animation Layer */}
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -60, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ['-5vh', '108vh'],
            x: [0, petal.sway, -petal.sway, 0],
            rotate: [0, 180, 360],
            rotateY: [0, 180, 360],
            opacity: [0, 0.95, 0.95, 0]
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "easeInOut"
          }}
          style={{ 
            left: petal.left, 
            position: 'fixed', 
            top: 0, 
            zIndex: 15,
            width: `${petal.size}px`,
            height: `${petal.size}px`
          }}
          className="pointer-events-none drop-shadow-[0_0_10px_rgba(244,63,94,0.65)]"
        >
          <RosePetalSVG fill={petal.color} style={{ width: '100%', height: '100%' }} />
        </motion.div>
      ))}

      {/* Background YouTube Short Audio Stream (Hidden Player) */}
      {isPlayingMusic && (
        <iframe
          className="hidden"
          src="https://www.youtube.com/embed/8dTJ0BkKDzI?autoplay=1&loop=1&playlist=8dTJ0BkKDzI&enablejsapi=1"
          title="YouTube Short Music Player"
          allow="autoplay"
        />
      )}

      {/* Floating Interactive Music Player Bar (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-slate-900/95 backdrop-blur-2xl border-2 border-pink-500/60 p-3 rounded-2xl shadow-2xl flex items-center gap-3 text-white font-sans text-xs border-pink-500/50 drop-shadow-[0_0_20px_rgba(236,72,153,0.35)]"
        >
          <button
            onClick={() => setIsPlayingMusic(!isPlayingMusic)}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 via-rose-500 to-amber-500 flex items-center justify-center text-white shadow-lg cursor-pointer shrink-0 hover:scale-105 transition-transform"
          >
            {isPlayingMusic ? (
              <Volume2 className="w-5 h-5 text-white animate-pulse" />
            ) : (
              <VolumeX className="w-5 h-5 text-slate-300" />
            )}
          </button>
          
          <div className="flex flex-col pr-1">
            <div className="flex items-center gap-1.5 font-bold text-pink-300">
              <Music className="w-3.5 h-3.5 text-pink-400" />
              <span>Special Dedicated Track</span>
              {isPlayingMusic && (
                <span className="flex items-center gap-0.5 ml-1">
                  <span className="w-1 h-3 bg-pink-400 animate-pulse" />
                  <span className="w-1 h-4 bg-rose-400 animate-pulse" style={{ animationDelay: '0.15s' }} />
                  <span className="w-1 h-2 bg-amber-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-400 font-mono">
              {isPlayingMusic ? 'Playing Audio from Shorts (8dTJ0BkKDzI)' : 'Audio Muted - Tap to Play'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Ambient Radial Background Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-950/40 via-slate-950 to-black pointer-events-none" />
      
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-br from-pink-500/20 via-rose-500/15 to-transparent rounded-full blur-3xl pointer-events-none" 
      />

      {/* Floating Animated Sparkle Particles */}
      {[
        { top: '10%', left: '12%', delay: 0 },
        { top: '20%', left: '84%', delay: 1 },
        { top: '75%', left: '8%', delay: 2 },
        { top: '80%', left: '90%', delay: 0.5 },
        { top: '45%', left: '5%', delay: 1.5 },
        { top: '55%', left: '94%', delay: 2.5 },
      ].map((p, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, opacity: 0.3 }}
          animate={{ y: [-15, 15, -15], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ top: p.top, left: p.left }}
          className="absolute text-pink-400 pointer-events-none drop-shadow-[0_0_10px_#ec4899]"
        >
          <Sparkles className="w-5 h-5 fill-pink-400" />
        </motion.div>
      ))}

      {/* Bold Top Marquee Banner */}
      <div className="w-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-extrabold text-xs sm:text-sm py-2.5 border-y border-pink-400/40 shadow-xl overflow-hidden font-sans uppercase tracking-widest flex items-center z-20">
        <marquee className="w-full tracking-widest font-black text-xs sm:text-sm" behavior="scroll" direction="left" scrollamount="7">
          🌹 FALLING ROSE PETALS & MUSIC 🌹 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌟 BEST FRIENDS FOREVER 🌟 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌸 SPECIAL DEDICATION FOR PRAGATI 🌸 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 A TREASURED FRIENDSHIP THAT SHINES FOREVER 💖
        </marquee>
      </div>

      {/* Main Content Area */}
      <div className="relative w-full max-w-4xl px-4 py-10 flex flex-col items-center justify-center flex-1 z-10 space-y-10">
        
        {/* Title Header Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-pink-950/80 border border-pink-500/50 text-pink-300 text-xs font-mono font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(236,72,153,0.3)]">
            <Sparkles className="w-4 h-4 text-pink-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Special Friendship Dedicated Page</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-black bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 bg-clip-text text-transparent tracking-tight drop-shadow-md">
            To My Dearest Friend, Pragati 🌸
          </h1>
        </motion.div>

        {/* Featured Circular Photo Frame of Pragati */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative group"
        >
          {/* Pulsing Glowing Background Halo */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 blur-xl opacity-60 group-hover:opacity-100 transition-opacity animate-pulse" />
          
          <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden border-4 border-pink-400/80 shadow-[0_0_40px_rgba(236,72,153,0.5)] bg-slate-900 flex items-center justify-center">
            <img 
              src="/images/pragati.png" 
              alt="Pragati" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Floating Heart Icon Accent */}
          <div className="absolute -bottom-2 -right-2 p-3 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-xl border-2 border-white flex items-center justify-center animate-bounce" style={{ animationDuration: '2.5s' }}>
            <Heart className="w-6 h-6 fill-white" />
          </div>
        </motion.div>

        {/* Special Hindi Message Glassmorphism Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-10 rounded-3xl border-2 border-pink-500/40 shadow-2xl relative overflow-hidden space-y-6"
        >
          {/* Quote Icon Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-pink-400 font-serif font-bold text-lg">
              <Quote className="w-6 h-6 text-pink-400" />
              <span>Dil Se Ek Paigham Pragati Ke Liye</span>
            </div>
            <span className="text-[10px] font-mono text-pink-300 bg-pink-950/80 border border-pink-800 px-3 py-1 rounded-full font-bold">
              TRUE FRIENDSHIP ❤️
            </span>
          </div>

          {/* Verbatim Hindi Message */}
          <p className="text-sm sm:text-base text-slate-100 font-sans leading-relaxed sm:leading-loose whitespace-pre-line font-medium italic drop-shadow-sm">
            "Pragati, jab se tumse dosti hui hai, zindagi mein ek alag hi khushi aa gayi hai. Sabse pehle toh tumhari aankhon ki baat karu — woh itni khoobsurat hain ki unmein ek gehrai si hai, jaise unmein hazaron kahaniyan chhupi ho, aur jab tum muskurati ho toh unme ek chamak aa jaati hai jo dil ko sukoon deti hai. Tumhari khoobsurati sirf chehre tak simit nahi hai, balki tumhare andaaz, tumhari baaton mein, tumhare hasne ke tarike mein bhi ek alag hi kashish hai. Jahan bhi tum jaati ho, wahan ki raunak apne aap badh jaati hai, jaise tumhari mojudgi hi kaafi ho mahaul ko khushnuma banane ke liye. Lekin sabse achhi baat yeh hai ki tum sirf bahar se hi sundar nahi ho, balki tumhara dil bhi utna hi pyara aur sacha hai. Tumhara saath dena, tumhari baaten sunna, aur tumhare saath waqt bitana — yeh sab meri zindagi ke best pals ban gaye hain. Mujhe sach mein bahut khushi hai ki mujhe tumhare jaisi pyari aur khoobsurat dost mili, aur main chahta hoon ki yeh dosti hamesha aise hi bani rahe."
          </p>

          {/* Interactive Like/Love Button */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-pink-300">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span>Dedicated with love & respect</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLike}
              className={`px-5 py-2.5 rounded-2xl font-bold text-xs shadow-xl flex items-center gap-2 transition-all cursor-pointer ${
                isLiked 
                  ? 'bg-pink-600 text-white shadow-pink-600/50 ring-2 ring-pink-400' 
                  : 'bg-slate-800 hover:bg-slate-700 text-pink-300 border border-pink-500/30'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-white' : 'text-pink-400'}`} />
              <span>{isLiked ? 'Liked ❤️' : 'Send Love to Pragati'}</span>
              <span className="bg-slate-950 px-2 py-0.5 rounded-full text-[10px] font-mono text-pink-200 font-bold ml-1">
                {likeCount}
              </span>
            </motion.button>
          </div>

        </motion.div>

        {/* Customized Friendship Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
          
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-pink-500/30 space-y-1.5 text-center">
            <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center mx-auto">
              <Sun className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-sm text-pink-200">Khoobsurat Muskaan</h4>
            <p className="text-[11px] text-slate-300 leading-snug">
              Har mahaul ko khushnuma aur dil ko sukoon dene wali pyaari muskurahat!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-pink-500/30 space-y-1.5 text-center">
            <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center mx-auto">
              <Heart className="w-5 h-5 fill-pink-400" />
            </div>
            <h4 className="font-serif font-bold text-sm text-pink-200">Sacha & Pyara Dil</h4>
            <p className="text-[11px] text-slate-300 leading-snug">
              Bahar ki khoobsurati ke saath utna hi sacha aur pyara dil.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-pink-500/30 space-y-1.5 text-center">
            <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center mx-auto">
              <Star className="w-5 h-5 fill-pink-400" />
            </div>
            <h4 className="font-serif font-bold text-sm text-pink-200">Best Friend Forever</h4>
            <p className="text-[11px] text-slate-300 leading-snug">
              Yeh khoobsurat dosti hamesha aise hi bani rahe!
            </p>
          </div>

        </div>

      </div>

      {/* Bold Bottom Marquee Banner */}
      <div className="w-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-extrabold text-xs sm:text-sm py-2.5 border-t border-pink-400/40 shadow-xl overflow-hidden font-sans uppercase tracking-widest flex items-center z-20">
        <marquee className="w-full tracking-widest font-black text-xs sm:text-sm" behavior="scroll" direction="right" scrollamount="7">
          🌸 SPECIAL DEDICATION FOR PRAGATI 🌸 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌟 BEST FRIENDS FOREVER 🌟 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 A TREASURED FRIENDSHIP THAT SHINES FOREVER 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌸 SPECIAL DEDICATION FOR PRAGATI 🌸
        </marquee>
      </div>

    </div>
  );
}
