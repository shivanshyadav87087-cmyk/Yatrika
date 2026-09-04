import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Sparkles, 
  Star, 
  Quote, 
  Music, 
  Sun, 
  Volume2, 
  VolumeX, 
  Smile, 
  Compass, 
  Zap, 
  RefreshCw, 
  Gift, 
  Coffee, 
  BookOpen, 
  Headphones, 
  Footprints, 
  Award,
  X,
  Mail,
  Gamepad2,
  Flower2,
  ThumbsUp,
  Meh,
  Moon,
  Sparkle
} from 'lucide-react';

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

// Cute Vector Teddy Bear Component
const TeddyBearSVG = ({ className = "w-24 h-24", HighFiveActive = false }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left Ear */}
    <circle cx="32" cy="32" r="18" fill="#d97706" />
    <circle cx="32" cy="32" r="11" fill="#fef3c7" />
    {/* Right Ear */}
    <circle cx="88" cy="32" r="18" fill="#d97706" />
    <circle cx="88" cy="32" r="11" fill="#fef3c7" />
    {/* Body */}
    <circle cx="60" cy="80" r="32" fill="#b45309" />
    <circle cx="60" cy="82" r="20" fill="#fde68a" />
    {/* Raised High-Five Paw */}
    {HighFiveActive && (
      <g>
        <circle cx="95" cy="50" r="12" fill="#d97706" />
        <circle cx="95" cy="50" r="7" fill="#fde68a" />
      </g>
    )}
    {/* Head */}
    <circle cx="60" cy="52" r="30" fill="#d97706" />
    {/* Snout */}
    <ellipse cx="60" cy="58" rx="14" ry="11" fill="#fef3c7" />
    <ellipse cx="60" cy="53" rx="6" ry="4" fill="#451a03" />
    {/* Eyes */}
    <circle cx="48" cy="46" r="4.5" fill="#451a03" />
    <circle cx="72" cy="46" r="4.5" fill="#451a03" />
    <circle cx="49.5" cy="44.5" r="1.5" fill="#ffffff" />
    <circle cx="73.5" cy="44.5" r="1.5" fill="#ffffff" />
    {/* Cheeks */}
    <circle cx="40" cy="56" r="5" fill="#f43f5e" opacity="0.5" />
    <circle cx="80" cy="56" r="5" fill="#f43f5e" opacity="0.5" />
    {/* Smile */}
    <path d="M54 62 Q60 67 66 62" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />
    {/* Cute Heart in Paw */}
    <path d="M60 76 C55 70 45 74 48 82 C51 90 60 95 60 95 C60 95 69 90 72 82 C75 74 65 70 60 76 Z" fill="#f43f5e" />
  </svg>
);

// 25 distinct falling rose petals
const PETALS = Array.from({ length: 25 }).map((_, i) => ({
  id: i,
  left: `${(i * 4 + (i * 7) % 9) % 96}%`,
  duration: 6 + (i % 6) * 1.3,
  delay: (i % 7) * 0.6,
  size: 22 + (i % 5) * 6,
  color: i % 4 === 0 ? '#f43f5e' : i % 4 === 1 ? '#e11d48' : i % 4 === 2 ? '#fb7185' : '#fda4af',
  sway: (i % 2 === 0 ? 1 : -1) * (30 + (i % 4) * 12)
}));

// Suggestions for Pragati's Confusion Resolver Wheel
const CONFUSION_SOLUTIONS = [
  { title: "☕ Take a 10-Minute Chai/Coffee Break", icon: Coffee, desc: "Relax your mind, sip something warm, and breathe deeply!" },
  { title: "🎵 Listen to Your Favorite Song", icon: Headphones, desc: "Play that one song that instantly lifts your mood!" },
  { title: "📚 Study 1 Topic for Just 20 Mins", icon: BookOpen, desc: "Don't overthink the whole syllabus — just focus on 20 mins!" },
  { title: "🚶‍♀️ Take a Short 5-Minute Fresh Air Walk", icon: Footprints, desc: "Step outside, stretch your legs, and clear your thoughts." },
  { title: "💧 Drink 1 Full Glass of Water & Smile", icon: Sun, desc: "Hydrate yourself! You're doing amazing, Pragati!" },
  { title: "🎁 Treat Yourself to a Small Snack", icon: Gift, desc: "Grab your favorite chocolate or snack — you deserve it!" }
];

// Teddy Bear Motivational Quotes for Pragati
const TEDDY_QUOTES = [
  "Pragati, don't worry! You don't have to figure out everything today. Just take one small step at a time! 🧸❤️",
  "Whenever you feel confused, remember: You are smarter, stronger, and far more capable than you think! 🌸✨",
  "Sending you the warmest, squishiest Teddy Bear Hug! Everything is going to be completely okay! Hugs! 🤗🧸",
  "Take a deep breath, Pragati! Confusion is just a sign that you're growing. Trust yourself! 💖🌟"
];

// 10 Daily Secret Compliments for Pragati
const SECRET_COMPLIMENTS = [
  "Pragati, your smile has a magical way of making everyone around you feel happier! 🌟",
  "You have an amazingly kind heart, and your presence brings genuine warmth wherever you go! 💖",
  "Don't ever doubt yourself! Your intelligence, grace, and unique charm make you one in a million! 🌸",
  "Whenever confusion strikes, remember how far you've come. You are unstoppable! ⚡",
  "You bring out the best in people just by being your authentic, wonderful self! ✨",
  "A sweet reminder for Pragati: You deserve all the happiness, peace, and success in the world! 🌹",
  "Your laughter is contagious and your heart is pure gold. Keep shining bright! 💎",
  "No matter how tough a decision feels, trust your intuition — it never leads you wrong! 🎯",
  "Pragati, you are deeply appreciated, valued, and cherished as a true best friend! ❤️",
  "Take it easy today! You are doing incredible, and better things are heading your way! 🌈"
];

// Mood Selector Tailored Advice
const MOOD_ADVICE = {
  happy: { title: "🌟 Keep Radiating Joy!", quote: "Your happiness is infectious! Share that beautiful smile with the world today! 😄💖" },
  confused: { title: "🎯 Take a Deep Breath!", quote: "Confusion is totally temporary! Pick 1 simple thing to do right now, and let everything else wait! 🧘‍♀️✨" },
  tired: { title: "☕ Time to Rest & Recharge", quote: "You've been working so hard, Pragati! Take a 15-minute nap or drink some fresh water! 😴💤" },
  loved: { title: "💖 Cherished & Appreciated!", quote: "You are surrounded by people who care about you deeply! Keep spreading love! 🧸🌹" }
};

export default function PragatiSpecial() {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(1);
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);
  const [showPetals, setShowPetals] = useState(true);

  // FEATURE 1: Daily Secret Compliment Envelope State
  const [showSecretEnvelopeModal, setShowSecretEnvelopeModal] = useState(false);
  const [secretIndex, setSecretIndex] = useState(0);

  // FEATURE 2: Sparkle & Heart Blast Effect State
  const [sparkleBlastActive, setSparkleBlastActive] = useState(false);

  // FEATURE 3: Teddy Bear High-Five Counter State
  const [highFiveCount, setHighFiveCount] = useState(12);
  const [highFiveAnimating, setHighFiveAnimating] = useState(false);

  // FEATURE 4: 1-Minute Bubble Popper Game State
  const [showBubbleGameModal, setShowBubbleGameModal] = useState(false);
  const [poppedCount, setPoppedCount] = useState(0);
  const [bubbles, setBubbles] = useState([
    { id: 1, top: '20%', left: '15%', color: 'bg-pink-500' },
    { id: 2, top: '40%', left: '70%', color: 'bg-rose-500' },
    { id: 3, top: '65%', left: '25%', color: 'bg-purple-500' },
    { id: 4, top: '30%', left: '45%', color: 'bg-cyan-500' },
    { id: 5, top: '75%', left: '80%', color: 'bg-amber-500' },
    { id: 6, top: '15%', left: '85%', color: 'bg-emerald-500' }
  ]);

  // FEATURE 5: Plant Virtual Rose Garden State
  const [plantedRoses, setPlantedRoses] = useState([
    { id: 1, type: '🌹 Red Velvet Rose', note: 'Friendship Rose' },
    { id: 2, type: '🌸 Pink Blossom', note: 'Joy Rose' }
  ]);

  // FEATURE 6: Mood Selector State
  const [selectedMood, setSelectedMood] = useState('happy');

  // Teddy Bear Interaction Modal State
  const [showTeddyModal, setShowTeddyModal] = useState(false);
  const [teddyQuoteIdx, setTeddyQuoteIdx] = useState(0);

  // Confusion Resolver Wheel State
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleLike = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikeCount(prev => prev + 1);
    }
  };

  // Sparkle Blast Trigger
  const triggerSparkleBlast = () => {
    setSparkleBlastActive(true);
    setTimeout(() => setSparkleBlastActive(false), 3500);
  };

  // High-Five Teddy Handler
  const handleTeddyHighFive = () => {
    setHighFiveAnimating(true);
    setHighFiveCount(prev => prev + 1);
    setTimeout(() => setHighFiveAnimating(false), 1000);
  };

  // Plant a Virtual Rose
  const plantVirtualRose = () => {
    const roseTypes = ['🌹 Royal Velvet Rose', '🌸 Golden Glow Rose', '🌺 Radiant Sunshine Rose', '🥀 Mystic Violet Rose'];
    const randomRose = roseTypes[Math.floor(Math.random() * roseTypes.length)];
    setPlantedRoses(prev => [
      ...prev,
      { id: Date.now(), type: randomRose, note: `Planted for Pragati #${prev.length + 1}` }
    ]);
  };

  // Pop a Bubble in Mini-Game
  const popBubble = (id) => {
    setPoppedCount(prev => prev + 1);
    setBubbles(prev => prev.filter(b => b.id !== id));
    setTimeout(() => {
      setBubbles(prev => [
        ...prev,
        {
          id: Date.now(),
          top: `${Math.floor(Math.random() * 70) + 15}%`,
          left: `${Math.floor(Math.random() * 80) + 10}%`,
          color: ['bg-pink-500', 'bg-rose-500', 'bg-purple-500', 'bg-cyan-500', 'bg-amber-500'][Math.floor(Math.random() * 5)]
        }
      ]);
    }, 400);
  };

  // Spin Pragati's Confusion Wheel
  const spinConfusionWheel = () => {
    setIsSpinning(true);
    setSelectedSolution(null);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * CONFUSION_SOLUTIONS.length);
      setSelectedSolution(CONFUSION_SOLUTIONS[randomIndex]);
      setIsSpinning(false);
    }, 1200);
  };

  // Trigger Teddy Bear Hug
  const triggerTeddyHug = () => {
    setTeddyQuoteIdx((prev) => (prev + 1) % TEDDY_QUOTES.length);
    setShowTeddyModal(true);
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-white flex flex-col items-center justify-between overflow-x-hidden select-none font-sans selection:bg-pink-500 selection:text-white pb-20">
      
      {/* FALLING ROSE PETALS ANIMATION LAYER */}
      {showPetals && PETALS.map((petal) => (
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
          className="pointer-events-none drop-shadow-[0_0_10px_rgba(244,63,94,0.7)]"
        >
          <RosePetalSVG fill={petal.color} style={{ width: '100%', height: '100%' }} />
        </motion.div>
      ))}

      {/* SPARKLE & HEART BLAST OVERLAY */}
      <AnimatePresence>
        {sparkleBlastActive && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {Array.from({ length: 35 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, scale: 0, x: '50vw', y: '50vh' }}
                animate={{
                  opacity: [1, 0],
                  scale: [0.5, 1.8],
                  x: `${Math.floor(Math.random() * 100)}vw`,
                  y: `${Math.floor(Math.random() * 100)}vh`
                }}
                transition={{ duration: 2.5, ease: 'easeOut' }}
                className="absolute text-2xl"
              >
                {['💖', '🌸', '✨', '⭐', '🌹', '🧸', '💖'][i % 7]}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Hidden YouTube Short Audio Stream */}
      {isPlayingMusic && (
        <iframe
          className="hidden"
          src="https://www.youtube.com/embed/8dTJ0BkKDzI?autoplay=1&loop=1&playlist=8dTJ0BkKDzI&enablejsapi=1"
          title="YouTube Short Music Player"
          allow="autoplay"
        />
      )}

      {/* FLOATING CUTE TEDDY BEAR COMPANION (Bottom-Left Corner) */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.div
          whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
          whileTap={{ scale: 0.9 }}
          onClick={triggerTeddyHug}
          className="bg-slate-900/90 backdrop-blur-2xl border-2 border-pink-500/70 p-3.5 rounded-3xl shadow-2xl flex items-center gap-3 cursor-pointer group drop-shadow-[0_0_25px_rgba(236,72,153,0.4)]"
        >
          <div className="relative">
            <TeddyBearSVG className="w-14 h-14 animate-bounce" HighFiveActive={highFiveAnimating} />
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -top-1 -right-1 text-pink-400"
            >
              <Heart className="w-4 h-4 fill-pink-500" />
            </motion.div>
          </div>

          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-pink-300 font-serif">Teddy Companion 🧸</span>
            <span className="text-[10px] text-slate-300 font-mono">Click for a Warm Hug!</span>
          </div>
        </motion.div>
      </div>

      {/* FLOATING MUSIC & ROSE PETAL TOGGLE BAR (Bottom-Right Corner) */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        <button
          onClick={() => setShowPetals(!showPetals)}
          className={`p-3 rounded-2xl border-2 font-mono text-xs flex items-center gap-2 cursor-pointer shadow-xl transition-all ${
            showPetals 
              ? 'bg-rose-950/90 text-rose-300 border-rose-500/80 shadow-rose-500/30' 
              : 'bg-slate-900/90 text-slate-400 border-slate-800'
          }`}
          title="Toggle Falling Rose Petals"
        >
          <span>🌹 {showPetals ? 'Petals On' : 'Petals Off'}</span>
        </button>

        <motion.div
          className="bg-slate-900/90 backdrop-blur-2xl border-2 border-pink-500/60 p-3 rounded-2xl shadow-2xl flex items-center gap-3 text-white font-sans text-xs border-pink-500/50 drop-shadow-[0_0_20px_rgba(236,72,153,0.35)]"
        >
          <button
            onClick={() => setIsPlayingMusic(!isPlayingMusic)}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 via-rose-500 to-amber-500 flex items-center justify-center text-white shadow-lg cursor-pointer shrink-0 hover:scale-105 transition-transform"
          >
            {isPlayingMusic ? (
              <Volume2 className="w-5 h-5 text-white animate-pulse" />
            ) : (
              <VolumeX className="w-5 h-5 text-slate-300" />
            )}
          </button>
          
          <div className="hidden sm:flex flex-col pr-1">
            <div className="flex items-center gap-1.5 font-bold text-pink-300">
              <Music className="w-3.5 h-3.5 text-pink-400" />
              <span>Special Track</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">
              {isPlayingMusic ? 'Playing Audio' : 'Muted'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* FEATURE 1: DAILY SECRET COMPLIMENT ENVELOPE MODAL */}
      <AnimatePresence>
        {showSecretEnvelopeModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-pink-400 p-6 sm:p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-md w-full relative overflow-hidden backdrop-blur-xl"
            >
              <button
                onClick={() => setShowSecretEnvelopeModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 rounded-2xl bg-pink-500/20 text-pink-400 border border-pink-500/40 flex items-center justify-center mx-auto shadow-lg animate-bounce">
                <Mail className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase text-pink-400 bg-pink-950 px-3 py-1 rounded-full border border-pink-800">
                  SECRET NOTE FOR PRAGATI 💌
                </span>
                <h3 className="text-2xl font-serif font-black text-white">Daily Surprise Compliment</h3>
              </div>

              <p className="text-sm text-slate-100 font-sans leading-relaxed bg-gradient-to-br from-pink-950/80 to-slate-950 p-5 rounded-2xl border border-pink-500/40 italic shadow-inner">
                "{SECRET_COMPLIMENTS[secretIndex]}"
              </p>

              <button
                onClick={() => setSecretIndex((prev) => (prev + 1) % SECRET_COMPLIMENTS.length)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 text-white font-black font-mono text-xs shadow-xl cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 fill-white" />
                <span>OPEN ANOTHER SECRET NOTE 💌</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FEATURE 4: 1-MINUTE STRESS-BUSTER BUBBLE POPPER GAME MODAL */}
      <AnimatePresence>
        {showBubbleGameModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-cyan-400 p-6 sm:p-8 rounded-3xl text-center shadow-2xl space-y-6 max-w-lg w-full relative overflow-hidden h-[480px] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="w-6 h-6 text-cyan-400" />
                  <h3 className="font-serif font-black text-xl text-white">Stress-Buster Bubble Popper</h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950 px-3 py-1 rounded-full border border-cyan-800">
                    Popped: {poppedCount} 🎈
                  </span>
                  <button
                    onClick={() => setShowBubbleGameModal(false)}
                    className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Game Bubble Field */}
              <div className="relative flex-1 bg-slate-950/90 rounded-2xl border border-slate-800 overflow-hidden my-2">
                {bubbles.map((b) => (
                  <motion.button
                    key={b.id}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: [0.9, 1.1, 0.9], opacity: 1 }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    whileTap={{ scale: 1.4, opacity: 0 }}
                    onClick={() => popBubble(b.id)}
                    style={{ top: b.top, left: b.left }}
                    className={`absolute p-4 rounded-full ${b.color} text-white shadow-lg shadow-pink-500/30 cursor-pointer flex items-center justify-center font-bold text-xs border-2 border-white/50 active:scale-125 transition-transform`}
                  >
                    💖
                  </motion.button>
                ))}
              </div>

              <p className="text-xs text-slate-400 font-mono">
                Tap the floating hearts to pop them and clear stress!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TEDDY BEAR HUG & CHEER-UP MODAL */}
      <AnimatePresence>
        {showTeddyModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-pink-500 p-6 sm:p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-md w-full relative overflow-hidden backdrop-blur-xl"
            >
              <button
                onClick={() => setShowTeddyModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-24 h-24 mx-auto relative">
                <TeddyBearSVG className="w-24 h-24 animate-bounce" HighFiveActive={highFiveAnimating} />
                <div className="absolute inset-0 bg-pink-500/20 rounded-full blur-xl pointer-events-none" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase text-pink-400 bg-pink-950 px-3 py-1 rounded-full border border-pink-800">
                  TEDDY'S SPECIAL CHEER-UP 🧸
                </span>
                <h3 className="text-2xl font-serif font-black text-white">Warm Hug for Pragati! 🤗</h3>
              </div>

              <p className="text-sm text-slate-200 font-sans leading-relaxed bg-slate-950 p-4 rounded-2xl border border-slate-800 italic">
                "{TEDDY_QUOTES[teddyQuoteIdx]}"
              </p>

              <button
                onClick={triggerTeddyHug}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 text-white font-black font-mono text-xs shadow-xl cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>ANOTHER TEDDY HUG & QUOTE 🤗</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient Background Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-950/40 via-slate-950 to-black pointer-events-none" />
      
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-br from-pink-500/20 via-rose-500/15 to-transparent rounded-full blur-3xl pointer-events-none" 
      />

      {/* Bold Top Marquee Banner */}
      <div className="w-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-extrabold text-xs sm:text-sm py-2.5 border-y border-pink-400/40 shadow-xl overflow-hidden font-sans uppercase tracking-widest flex items-center z-20">
        <marquee className="w-full tracking-widest font-black text-xs sm:text-sm" behavior="scroll" direction="left" scrollamount="7">
          🌹 FALLING ROSE PETALS & TEDDY BEAR 🧸 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌟 SPECIAL DEDICATION FOR PRAGATI 🌸 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 NO MORE CONFUSION — YOU GOT THIS! 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌟 BEST FRIENDS FOREVER 🌟
        </marquee>
      </div>

      {/* Main Content Area */}
      <div className="relative w-full max-w-4xl px-4 pt-8 flex flex-col items-center justify-center flex-1 z-10 space-y-8">
        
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

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black bg-gradient-to-r from-pink-300 via-rose-300 to-amber-200 bg-clip-text text-transparent tracking-tight drop-shadow-md">
            To My Dearest Friend, Pragati 🌸
          </h1>
          <p className="text-xs sm:text-sm text-pink-200 font-mono">
            A cute, attractive space created specially to clear all confusion & bring a big smile to your face! 🧸✨
          </p>
        </motion.div>

        {/* FEATURE 6: PRAGATI'S 1-CLICK MOOD SELECTOR BAR */}
        <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-4 rounded-3xl border-2 border-pink-500/40 shadow-xl space-y-3 text-center">
          <span className="text-xs font-mono text-pink-300 font-bold uppercase tracking-wider block">
            How are you feeling right now, Pragati? Tap your mood!
          </span>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'happy', label: '😄 Happy', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
              { id: 'confused', label: '🤔 Confused', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
              { id: 'tired', label: '😴 Tired', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' },
              { id: 'loved', label: '💖 Loved', color: 'bg-pink-500/20 text-pink-300 border-pink-500/40' }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMood(m.id)}
                className={`px-4 py-2 rounded-2xl font-mono text-xs font-bold border transition-all cursor-pointer ${
                  selectedMood === m.id 
                    ? 'ring-2 ring-white scale-105 shadow-lg bg-pink-500 text-white border-pink-400' 
                    : `${m.color} hover:bg-slate-800`
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Dynamic Advice Card */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-sans text-slate-200">
            <h4 className="font-serif font-bold text-pink-300 text-sm mb-1">{MOOD_ADVICE[selectedMood].title}</h4>
            <p className="italic text-slate-300">{MOOD_ADVICE[selectedMood].quote}</p>
          </div>
        </div>

        {/* TOP INTERACTIVE ACTION BUTTONS BAR */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl font-mono text-xs">
          
          {/* FEATURE 1: Daily Secret Envelope Button */}
          <button
            onClick={() => setShowSecretEnvelopeModal(true)}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-pink-950 to-slate-900 border-2 border-pink-500/60 hover:border-pink-400 text-pink-200 font-bold flex flex-col items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-transform active:scale-95"
          >
            <Mail className="w-5 h-5 text-pink-400 animate-bounce" />
            <span>Secret Note 💌</span>
          </button>

          {/* FEATURE 2: Sparkle Blast Button */}
          <button
            onClick={triggerSparkleBlast}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-950 to-slate-900 border-2 border-amber-500/60 hover:border-amber-400 text-amber-200 font-bold flex flex-col items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-transform active:scale-95"
          >
            <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Sparkle Blast ✨</span>
          </button>

          {/* FEATURE 3: High-Five Teddy Counter Button */}
          <button
            onClick={handleTeddyHighFive}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-rose-950 to-slate-900 border-2 border-rose-500/60 hover:border-rose-400 text-rose-200 font-bold flex flex-col items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-transform active:scale-95"
          >
            <ThumbsUp className="w-5 h-5 text-rose-400" />
            <span>High-Five Teddy 🖐️ ({highFiveCount})</span>
          </button>

          {/* FEATURE 4: Stress-Buster Popper Game Button */}
          <button
            onClick={() => setShowBubbleGameModal(true)}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-cyan-950 to-slate-900 border-2 border-cyan-500/60 hover:border-cyan-400 text-cyan-200 font-bold flex flex-col items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-transform active:scale-95"
          >
            <Gamepad2 className="w-5 h-5 text-cyan-400 animate-pulse" />
            <span>Bubble Popper 🎈</span>
          </button>

        </div>

        {/* Featured Circular Photo Frame of Pragati */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative group"
        >
          {/* Pulsing Glowing Halo */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 blur-xl opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" />
          
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-pink-400/80 shadow-[0_0_50px_rgba(236,72,153,0.6)] bg-slate-900 flex items-center justify-center">
            <img 
              src="/pragati.jpg" 
              alt="Pragati" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Floating Teddy Bear Accent Badge */}
          <div 
            onClick={triggerTeddyHug}
            className="absolute -bottom-2 -right-2 p-2.5 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-2xl border-2 border-white flex items-center justify-center cursor-pointer hover:scale-110 transition-transform animate-bounce" 
            style={{ animationDuration: '2.5s' }}
            title="Click Teddy!"
          >
            <TeddyBearSVG className="w-8 h-8" HighFiveActive={highFiveAnimating} />
          </div>
        </motion.div>

        {/* PRAGATI'S CONFUSION RESOLVER WIDGET ("WHAT SHOULD PRAGATI DO RIGHT NOW?") */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border-2 border-pink-500/50 shadow-2xl relative overflow-hidden space-y-6 text-center"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/40 text-pink-300 text-xs font-mono font-bold uppercase">
              <Compass className="w-4 h-4 text-pink-400 animate-spin" style={{ animationDuration: '10s' }} />
              <span>Pragati's Confusion Resolver 🎯</span>
            </div>
            <h3 className="text-2xl font-serif font-black text-white">Feeling Confused, Pragati?</h3>
            <p className="text-xs text-slate-300 font-mono">
              Don't overthink! Click the Magic Button below and let Teddy pick the perfect next step for you! 🧸✨
            </p>
          </div>

          {/* Solution Display Card */}
          <AnimatePresence mode="wait">
            {selectedSolution && (
              <motion.div
                key={selectedSolution.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-pink-950/80 to-slate-950 border-2 border-pink-400 space-y-3 text-center shadow-xl relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center mx-auto border border-pink-500/40">
                  <selectedSolution.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-serif font-bold text-pink-200">{selectedSolution.title}</h4>
                <p className="text-xs text-slate-300 font-sans">{selectedSolution.desc}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={spinConfusionWheel}
            disabled={isSpinning}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 text-white font-black font-mono text-sm shadow-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'SPINNING THE MAGIC WHEEL...' : '✨ RESOLVE MY CONFUSION NOW! ✨'}</span>
          </button>
        </motion.div>

        {/* FEATURE 5: PLANT A VIRTUAL ROSE GARDEN FOR PRAGATI */}
        <div className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 rounded-3xl border-2 border-rose-500/40 shadow-2xl space-y-4 text-center">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-rose-300 font-serif font-bold text-lg">
              <Flower2 className="w-6 h-6 text-rose-400" />
              <span>Pragati's Virtual Rose Garden</span>
            </div>

            <button
              onClick={plantVirtualRose}
              className="px-4 py-2 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold cursor-pointer transition-transform active:scale-95 shadow-md flex items-center gap-1.5"
            >
              <span>🌹 Plant a New Rose</span>
            </button>
          </div>

          {/* Planted Roses Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {plantedRoses.map((rose) => (
              <div 
                key={rose.id}
                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-1 shadow-md hover:border-rose-500/50 transition-colors"
              >
                <div className="text-2xl animate-pulse">🌹</div>
                <h5 className="text-xs font-bold text-rose-300 font-serif truncate">{rose.type}</h5>
                <span className="text-[10px] font-mono text-slate-400 block">{rose.note}</span>
              </div>
            ))}
          </div>
        </div>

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
      <div className="w-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-extrabold text-xs sm:text-sm py-2.5 border-t border-pink-400/40 shadow-xl overflow-hidden font-sans uppercase tracking-widest flex items-center z-20 mt-10">
        <marquee className="w-full tracking-widest font-black text-xs sm:text-sm" behavior="scroll" direction="right" scrollamount="7">
          🌸 SPECIAL DEDICATION FOR PRAGATI 🌸 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌟 BEST FRIENDS FOREVER 🌟 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 A TREASURED FRIENDSHIP THAT SHINES FOREVER 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🧸 TEDDY BEAR HUGS & ROSE PETALS 🌹
        </marquee>
      </div>

    </div>
  );
}
