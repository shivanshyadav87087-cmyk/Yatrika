import React, { useState, useEffect } from 'react';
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
  Mail, 
  Gamepad2, 
  Flower2, 
  ThumbsUp, 
  CloudRain,
  Camera,
  Lock
} from 'lucide-react';

import { CONFIG, SECRET_COMPLIMENTS } from './pragati/data';
import RosePetalsOverlay from './pragati/RosePetalsOverlay';
import TeddyCompanion from './pragati/TeddyCompanion';
import ConfusionResolver from './pragati/ConfusionResolver';
import OpenWhenLetters from './pragati/OpenWhenLetters';
import MysteryGifts from './pragati/MysteryGifts';
import MemoryTimeline from './pragati/MemoryTimeline';
import SecretUnlock from './pragati/SecretUnlock';
import InfiniteHugButton from './pragati/InfiniteHugButton';
import BadDayMode from './pragati/BadDayMode';
import VideoSurpriseModal from './pragati/VideoSurpriseModal';
import PragatiQuiz from './pragati/PragatiQuiz';
import EasterEggsTracker from './pragati/EasterEggsTracker';
import PersonalizedRoseGenerator from './pragati/PersonalizedRoseGenerator';
import FinalSurpriseModal from './pragati/FinalSurpriseModal';
import ScratchPhotoFrame from './pragati/ScratchPhotoFrame';
import MainLockScreen from './pragati/MainLockScreen';

export default function PragatiSpecial() {
  const [isSiteUnlocked, setIsSiteUnlocked] = useState(() => {
    try {
      localStorage.removeItem('pragati_site_unlocked');
      return sessionStorage.getItem('pragati_site_unlocked') === 'true';
    } catch {
      return false;
    }
  });

  const [showPetals, setShowPetals] = useState(true);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false); // Default false until user scratches/clicks!

  const [likeCount, setLikeCount] = useState(() => {
    try {
      const saved = localStorage.getItem('pragati_love_count');
      return saved ? parseInt(saved, 10) : 1;
    } catch {
      return 1;
    }
  });

  const [isLiked, setIsLiked] = useState(false);

  // Flying hearts towards photo frame
  const [flyingPhotoHearts, setFlyingPhotoHearts] = useState([]);

  // Easter Eggs Discovery State
  const [discoveredEggs, setDiscoveredEggs] = useState(() => {
    try {
      const saved = localStorage.getItem('pragati_easter_eggs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Feature States
  const [sparkleBlastActive, setSparkleBlastActive] = useState(false);
  const [highFiveCount, setHighFiveCount] = useState(() => {
    try {
      const saved = localStorage.getItem('pragati_high_five_count');
      return saved ? parseInt(saved, 10) : 12;
    } catch {
      return 12;
    }
  });

  const [showSecretEnvelopeModal, setShowSecretEnvelopeModal] = useState(false);
  const [secretIndex, setSecretIndex] = useState(0);
  const [showBubbleGameModal, setShowBubbleGameModal] = useState(false);
  const [selectedMood, setSelectedMood] = useState('happy');
  const [badDayActive, setBadDayActive] = useState(false);

  // New Top Action Buttons State
  const [showAbToMaanJaaModal, setShowAbToMaanJaaModal] = useState(false);
  const [showMaanGyiModal, setShowMaanGyiModal] = useState(false);

  // Secret Notes Wall State (Write & Read Notes)
  const [secretNotes, setSecretNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('pragati_secret_notes');
      return saved ? JSON.parse(saved) : [
        {
          id: 1,
          author: 'Shivansh 🌸',
          text: 'Pragati, your smile brightens up even the dullest days. Always stay happy and keep spreading joy! ✨',
          date: 'Sep 4, 2026'
        },
        {
          id: 2,
          author: 'Best Friend 🧸',
          text: 'Never let small confusions fade your shine! You are strong, amazing, and truly one of a kind. ❤️',
          date: 'Sep 4, 2026'
        }
      ];
    } catch {
      return [];
    }
  });

  const [newNoteAuthor, setNewNoteAuthor] = useState('');
  const [newNoteText, setNewNoteText] = useState('');

  const handleAddSecretNote = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    const noteObj = {
      id: Date.now(),
      author: newNoteAuthor.trim() || 'Anonymous 💌',
      text: newNoteText.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    const updated = [noteObj, ...secretNotes];
    setSecretNotes(updated);
    try {
      localStorage.setItem('pragati_secret_notes', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
    setNewNoteText('');
    setNewNoteAuthor('');
    triggerSparkleBlast();
  };

  // Persist Love Count
  useEffect(() => {
    try {
      localStorage.setItem('pragati_love_count', String(likeCount));
    } catch (e) {
      console.error(e);
    }
  }, [likeCount]);

  // Persist High Five Count
  useEffect(() => {
    try {
      localStorage.setItem('pragati_high_five_count', String(highFiveCount));
    } catch (e) {
      console.error(e);
    }
  }, [highFiveCount]);

  // Persist Easter Eggs
  useEffect(() => {
    try {
      localStorage.setItem('pragati_easter_eggs', JSON.stringify(discoveredEggs));
    } catch (e) {
      console.error(e);
    }
  }, [discoveredEggs]);

  // Trigger Easter Egg
  const triggerEasterEgg = (eggKey) => {
    if (!discoveredEggs.includes(eggKey)) {
      setDiscoveredEggs((prev) => [...prev, eggKey]);
    }
  };

  // AUTOMATIC MUSIC PLAYBACK & SPARKLE BLAST ON SCRATCH REVEAL
  const handleScratchReveal = () => {
    setIsPlayingMusic(true); // Automatically starts song when revealed!
    setSparkleBlastActive(true); // Triggers sparkle blast explosion!
    setTimeout(() => setSparkleBlastActive(false), 3500);
  };

  // STOP MUSIC WHEN CARD IS COVERED AGAIN
  const handleCoverCard = () => {
    setIsPlayingMusic(false); // Automatically stops song when covered!
  };

  const handleLike = () => {
    if (!isLiked) setIsLiked(true);
    setLikeCount((prev) => prev + 1);

    // Create small flying hearts toward photo frame
    setFlyingPhotoHearts((prev) => [
      ...prev.slice(-8),
      { id: Date.now() + Math.random() }
    ]);
  };

  // Sparkle Blast
  const triggerSparkleBlast = () => {
    setSparkleBlastActive(true);
    triggerEasterEgg('sparkle_blast');
    setTimeout(() => setSparkleBlastActive(false), 3500);
  };

  // High-Five
  const handleTeddyHighFive = () => {
    setHighFiveCount((prev) => prev + 1);
    triggerEasterEgg('teddy_high_five');
  };

  // Unlock Site Handler with KUCHUPUCHU code
  const handleUnlockSite = () => {
    setIsSiteUnlocked(true);
    try {
      sessionStorage.setItem('pragati_site_unlocked', 'true');
      localStorage.removeItem('pragati_site_unlocked');
    } catch (e) {
      console.error(e);
    }
    triggerSparkleBlast();
  };

  // Show Lock Screen if Site is Locked
  if (!isSiteUnlocked) {
    return (
      <>
        <MainLockScreen 
          onUnlockSuccess={handleUnlockSite} 
          onAbToMaanJaa={() => setShowAbToMaanJaaModal(true)} 
          onMaanGyi={() => setShowMaanGyiModal(true)} 
        />
        {/* AB TO MAAN JAA MODAL */}
        <AnimatePresence>
          {showAbToMaanJaaModal && (
            <div className="fixed inset-0 z-[999999999] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="w-full max-w-md bg-slate-900 border-2 border-pink-500/60 p-6 sm:p-8 rounded-3xl text-center space-y-5 shadow-2xl relative"
              >
                <button
                  onClick={() => setShowAbToMaanJaaModal(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold cursor-pointer"
                >
                  ✕
                </button>
                <div className="text-5xl animate-bounce">🥺👉👈</div>
                <h3 className="text-2xl font-serif font-black text-pink-300">Ab To Maan Jaa Pragati! 🌸</h3>
                <p className="text-sm text-slate-200 font-sans leading-relaxed bg-slate-950/80 p-4 rounded-2xl border border-pink-500/30">
                  "Itne pyare rose petals, teddy bear, songs, confusion resolver aur special friendship dedication ke baad bhi gussa rahogi kya? 🌸 Kitna effort laga hai isko banane me... ab to smile kardo aur maan jaao! 🥺❤️"
                </p>
                <button
                  onClick={() => {
                    setShowAbToMaanJaaModal(false);
                    setShowMaanGyiModal(true);
                    triggerSparkleBlast();
                  }}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-mono font-bold text-sm shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  Accha Theek Hai, Maan Gyiiii! 🥰✨
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* MAAN GYIIIIIII MODAL */}
        <AnimatePresence>
          {showMaanGyiModal && (
            <div className="fixed inset-0 z-[999999999] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="w-full max-w-md bg-gradient-to-br from-pink-950 via-slate-900 to-purple-950 border-2 border-amber-400 p-6 sm:p-8 rounded-3xl text-center space-y-5 shadow-2xl relative"
              >
                <button
                  onClick={() => setShowMaanGyiModal(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold cursor-pointer"
                >
                  ✕
                </button>
                <div className="text-6xl animate-bounce">🎉🥳💖</div>
                <h3 className="text-3xl font-serif font-black bg-gradient-to-r from-amber-300 via-pink-300 to-rose-300 bg-clip-text text-transparent">
                  MAAN GYIIIIIII! 🎉
                </h3>
                <p className="text-sm text-pink-100 font-sans leading-relaxed bg-slate-950/90 p-4 rounded-2xl border border-amber-400/40 shadow-inner">
                  "YAAAYYYYY! 🎉🥳 Pragati finally maan gyi! This is officially the happiest moment! Thank you for having the sweetest smile and being such an irreplaceable best friend forever! ❤️✨"
                </p>
                <button
                  onClick={() => setShowMaanGyiModal(false)}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-mono font-bold text-sm shadow-xl hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                >
                  Enjoy Pragati Special Page 🧸🌸
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-white flex flex-col items-center justify-between overflow-x-hidden select-none font-sans selection:bg-pink-500 selection:text-white pb-20">
      
      {/* STICKY TOP HEADER BAR WITH AB TO MAAN JAA & MAAN GYIIIIIII BUTTONS */}
      <div className="sticky top-0 left-0 right-0 z-40 w-full bg-slate-950/95 backdrop-blur-xl border-b border-pink-500/40 py-3 px-4 flex items-center justify-center gap-3 shadow-2xl">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAbToMaanJaaModal(true)}
          className="px-5 sm:px-8 py-2.5 sm:py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-mono text-xs sm:text-sm font-black tracking-wider uppercase shadow-[0_0_20px_rgba(236,72,153,0.5)] border-2 border-pink-300/60 cursor-pointer flex items-center gap-1.5"
        >
          <span>🥺 AB TO MAAN JAA</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setShowMaanGyiModal(true);
            triggerSparkleBlast();
          }}
          className="px-5 sm:px-8 py-2.5 sm:py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-white font-mono text-xs sm:text-sm font-black tracking-wider uppercase shadow-[0_0_20px_rgba(245,158,11,0.5)] border-2 border-amber-300/60 cursor-pointer flex items-center gap-1.5 animate-pulse"
        >
          <span>🎉 MAAN GYIIIIIII</span>
        </motion.button>
      </div>
      
      {/* EASTER EGGS DISCOVERY TRACKER */}
      <EasterEggsTracker discoveredEggs={discoveredEggs} totalEggs={10} />

      {/* FALLING ROSE PETALS ANIMATION LAYER */}
      <RosePetalsOverlay showPetals={showPetals} slowMode={badDayActive} />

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

      {/* FLOATING CUTE TEDDY BEAR COMPANION */}
      <TeddyCompanion onTriggerEasterEgg={triggerEasterEgg} />

      {/* FLOATING CONTROLS & BAD DAY TOGGLE BAR (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 flex-wrap justify-end">
        <BadDayMode badDayActive={badDayActive} setBadDayActive={setBadDayActive} />

        <button
          onClick={() => {
            setIsSiteUnlocked(false);
            try {
              sessionStorage.removeItem('pragati_site_unlocked');
              localStorage.removeItem('pragati_site_unlocked');
            } catch (e) {
              console.error(e);
            }
          }}
          className="p-3 rounded-2xl bg-slate-900/90 text-slate-300 hover:text-pink-300 border-2 border-slate-800 font-mono text-xs flex items-center gap-1.5 cursor-pointer shadow-xl transition-all"
          title="Lock Website With Passcode"
        >
          <Lock className="w-3.5 h-3.5 text-pink-400" />
          <span>Lock 🔒</span>
        </button>
      </div>

      {/* Top Marquee Banner */}
      <div className="w-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-extrabold text-xs sm:text-sm py-2.5 border-y border-pink-400/40 shadow-xl overflow-hidden font-sans uppercase tracking-widest flex items-center z-20">
        <marquee className="w-full tracking-widest font-black text-xs sm:text-sm" behavior="scroll" direction="left" scrollamount="7">
          🌹 FALLING ROSE PETALS & TEDDY BEAR 🧸 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌟 SPECIAL DEDICATION FOR PRAGATI 🌸 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 NO MORE CONFUSION — YOU GOT THIS! 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌟 BEST FRIENDS FOREVER 🌟
        </marquee>
      </div>

      {/* Main Content Area */}
      <div className="relative w-full max-w-4xl px-4 pt-8 flex flex-col items-center justify-center flex-1 z-10 space-y-10">
        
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

          {/* TOP 2 SPECIAL BUTTONS */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAbToMaanJaaModal(true)}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-mono text-xs sm:text-sm font-black tracking-wider uppercase shadow-[0_0_25px_rgba(236,72,153,0.5)] border-2 border-pink-300/60 cursor-pointer flex items-center gap-2"
            >
              <span>🥺 AB TO MAAN JAA</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setShowMaanGyiModal(true);
                triggerSparkleBlast();
              }}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-white font-mono text-xs sm:text-sm font-black tracking-wider uppercase shadow-[0_0_25px_rgba(245,158,11,0.5)] border-2 border-amber-300/60 cursor-pointer flex items-center gap-2 animate-pulse"
            >
              <span>🎉 MAAN GYIIIIIII</span>
            </motion.button>
          </div>
        </motion.div>

        {/* FEATURE 10: SCRATCH PHOTO FRAME WITH AUTOMATIC SONG PLAYBACK */}
        <ScratchPhotoFrame 
          onScratchReveal={handleScratchReveal} 
          onCoverCard={handleCoverCard}
          onTriggerEasterEgg={triggerEasterEgg} 
          flyingHearts={flyingPhotoHearts} 
        />

        {/* TOP INTERACTIVE ACTION BUTTONS BAR */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl font-mono text-xs">
          <button
            onClick={() => setShowSecretEnvelopeModal(true)}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-pink-950 to-slate-900 border-2 border-pink-500/60 hover:border-pink-400 text-pink-200 font-bold flex flex-col items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-transform active:scale-95"
          >
            <Mail className="w-5 h-5 text-pink-400 animate-bounce" />
            <span>Secret Note 💌</span>
          </button>

          <button
            onClick={triggerSparkleBlast}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-950 to-slate-900 border-2 border-amber-500/60 hover:border-amber-400 text-amber-200 font-bold flex flex-col items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-transform active:scale-95"
          >
            <Sparkles className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Sparkle Blast ✨</span>
          </button>

          <button
            onClick={handleTeddyHighFive}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-rose-950 to-slate-900 border-2 border-rose-500/60 hover:border-rose-400 text-rose-200 font-bold flex flex-col items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-transform active:scale-95"
          >
            <ThumbsUp className="w-5 h-5 text-rose-400" />
            <span>High-Five Teddy 🖐️ ({highFiveCount})</span>
          </button>

          <button
            onClick={() => setShowBubbleGameModal(true)}
            className="p-3.5 rounded-2xl bg-gradient-to-br from-cyan-950 to-slate-900 border-2 border-cyan-500/60 hover:border-cyan-400 text-cyan-200 font-bold flex flex-col items-center justify-center gap-1.5 shadow-lg cursor-pointer transition-transform active:scale-95"
          >
            <Gamepad2 className="w-5 h-5 text-cyan-400 animate-pulse" />
            <span>Bubble Popper 🎈</span>
          </button>
        </div>

        {/* NEW FEATURE #1: VIDEO SURPRISE MODAL */}
        <VideoSurpriseModal />

        {/* EXISTING FEATURE 3: CONFUSION RESOLVER */}
        <ConfusionResolver />

        {/* NEW FEATURE #2: OPEN WHEN LETTERS */}
        <OpenWhenLetters />

        {/* NEW FEATURE #3: MYSTERY GIFTS */}
        <MysteryGifts onTriggerEasterEgg={triggerEasterEgg} />

        {/* NEW FEATURE #4: MEMORY TIMELINE */}
        <MemoryTimeline />

        {/* NEW FEATURE #6: INFINITE HUG BUTTON */}
        <InfiniteHugButton />

        {/* NEW FEATURE #10: PRAGATI QUIZ */}
        <PragatiQuiz />

        {/* NEW FEATURE #12: PERSONALIZED ROSE GENERATOR */}
        <PersonalizedRoseGenerator onTriggerEasterEgg={triggerEasterEgg} />

        {/* EXISTING FEATURE 11: HEARTFELT HINDI FRIENDSHIP LETTER */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="w-full max-w-3xl bg-slate-900/90 backdrop-blur-2xl p-6 sm:p-10 rounded-3xl border-2 border-pink-500/40 shadow-2xl relative overflow-hidden space-y-6"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-pink-400 font-serif font-bold text-lg">
              <Quote className="w-6 h-6 text-pink-400" />
              <span>Dil Se Ek Paigham Pragati Ke Liye</span>
            </div>
            <span className="text-[10px] font-mono text-pink-300 bg-pink-950/80 border border-pink-800 px-3 py-1 rounded-full font-bold">
              TRUE FRIENDSHIP ❤️
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-100 font-sans leading-relaxed sm:leading-loose whitespace-pre-line font-medium italic drop-shadow-sm">
            "Pragati, jab se tumse dosti hui hai, zindagi mein ek alag hi khushi aa gayi hai. Sabse pehle toh tumhari aankhon ki baat karu — woh itni khoobsurat hain ki unmein ek gehrai si hai, jaise unmein hazaron kahaniyan chhupi ho, aur jab tum muskurati ho toh unme ek chamak aa jaati hai jo dil ko sukoon deti hai. Tumhari khoobsurati sirf chehre tak simit nahi hai, balki tumhare andaaz, tumhari baaton mein, tumhare hasne ke tarike mein bhi ek alag hi kashish hai. Jahan bhi tum jaati ho, wahan ki raunak apne aap badh jaati hai, jaise tumhari mojudgi hi kaafi ho mahaul ko khushnuma banane ke liye. Lekin sabse achhi baat yeh hai ki tum sirf bahar se hi sundar nahi ho, balki tumhara dil bhi utna hi pyara aur sacha hai. Tumhara saath dena, tumhari baaten sunna, aur tumhare saath waqt bitana — yeh sab meri zindagi ke best pals ban gaye hain. Mujhe sach mein bahut khushi hai ki mujhe tumhare jaisi pyari aur khoobsurat dost mili, aur main chahta hoon ki yeh dosti hamesha aise hi bani rahe."
          </p>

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

          {likeCount >= 100 && (
            <p className="text-xs font-mono font-bold text-rose-300 bg-rose-950/90 p-3 rounded-xl border border-rose-700 animate-pulse text-center">
              🚨 SYSTEM OVERLOADED WITH LOVE ❤️😂 ({likeCount} Love Dispatched!)
            </p>
          )}
        </motion.div>

        {/* NEW FEATURE #13: FINAL SURPRISE MODAL */}
        <FinalSurpriseModal onTriggerEasterEgg={triggerEasterEgg} />

      </div>

      {/* AB TO MAAN JAA MODAL */}
      <AnimatePresence>
        {showAbToMaanJaaModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-md bg-slate-900 border-2 border-pink-500/60 p-6 sm:p-8 rounded-3xl text-center space-y-5 shadow-2xl relative"
            >
              <button
                onClick={() => setShowAbToMaanJaaModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
              <div className="text-5xl animate-bounce">🥺👉👈</div>
              <h3 className="text-2xl font-serif font-black text-pink-300">Ab To Maan Jaa Pragati! 🌸</h3>
              <p className="text-sm text-slate-200 font-sans leading-relaxed bg-slate-950/80 p-4 rounded-2xl border border-pink-500/30">
                "Itne pyare rose petals, teddy bear, songs, confusion resolver aur special friendship dedication ke baad bhi gussa rahogi kya? 🌸 Kitna effort laga hai isko banane me... ab to smile kardo aur maan jaao! 🥺❤️"
              </p>
              <button
                onClick={() => {
                  setShowAbToMaanJaaModal(false);
                  setShowMaanGyiModal(true);
                  triggerSparkleBlast();
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-mono font-bold text-sm shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                Accha Theek Hai, Maan Gyiiii! 🥰✨
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MAAN GYIIIIIII MODAL */}
      <AnimatePresence>
        {showMaanGyiModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-md bg-gradient-to-br from-pink-950 via-slate-900 to-purple-950 border-2 border-amber-400 p-6 sm:p-8 rounded-3xl text-center space-y-5 shadow-2xl relative"
            >
              <button
                onClick={() => setShowMaanGyiModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
              <div className="text-6xl animate-bounce">🎉🥳💖</div>
              <h3 className="text-3xl font-serif font-black bg-gradient-to-r from-amber-300 via-pink-300 to-rose-300 bg-clip-text text-transparent">
                MAAN GYIIIIIII! 🎉
              </h3>
              <p className="text-sm text-pink-100 font-sans leading-relaxed bg-slate-950/90 p-4 rounded-2xl border border-amber-400/40 shadow-inner">
                "YAAAYYYYY! 🎉🥳 Pragati finally maan gyi! This is officially the happiest moment! Thank you for having the sweetest smile and being such an irreplaceable best friend forever! ❤️✨"
              </p>
              <button
                onClick={() => setShowMaanGyiModal(false)}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white font-mono font-bold text-sm shadow-xl hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                Enjoy Pragati Special Page 🧸🌸
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SECRET NOTE MODAL (WRITE & READ NOTES) */}
      <AnimatePresence>
        {showSecretEnvelopeModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="w-full max-w-xl bg-slate-900 border-2 border-pink-500/70 p-6 sm:p-8 rounded-3xl text-center space-y-6 shadow-[0_0_50px_rgba(236,72,153,0.3)] relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setShowSecretEnvelopeModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl font-bold cursor-pointer"
              >
                ✕
              </button>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-500/10 border border-pink-500/40 text-pink-300 text-xs font-mono font-bold uppercase">
                  <Mail className="w-4 h-4 text-pink-400" />
                  <span>Interactive Secret Note Wall 💌</span>
                </div>
                <h3 className="text-2xl font-serif font-black text-white">Secret Notes for Pragati 🌸</h3>
                <p className="text-xs text-slate-300 font-mono">
                  Write any secret note below! Anyone can write and read notes left here.
                </p>
              </div>

              {/* WRITE NEW NOTE FORM */}
              <form onSubmit={handleAddSecretNote} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-left space-y-3 shadow-inner">
                <h4 className="text-xs font-mono font-bold text-pink-300 uppercase tracking-wider flex items-center gap-1.5">
                  <span>✍️ Leave a Secret Note</span>
                </h4>
                <input
                  type="text"
                  value={newNoteAuthor}
                  onChange={(e) => setNewNoteAuthor(e.target.value)}
                  placeholder="Your Name (Optional)"
                  className="w-full bg-slate-900 border border-slate-800 focus:border-pink-500 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-mono"
                />
                <textarea
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Write your secret message or wish for Pragati..."
                  rows={3}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-pink-500 rounded-xl p-3 text-xs text-white outline-none font-sans resize-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:from-pink-500 hover:to-amber-400 text-white font-mono text-xs font-bold shadow-lg transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-4 h-4" />
                  <span>Post Secret Note 💌</span>
                </button>
              </form>

              {/* READ NOTES LIST */}
              <div className="space-y-3 text-left">
                <h4 className="text-xs font-mono font-bold text-pink-300 uppercase tracking-wider flex items-center justify-between">
                  <span>📜 Read Saved Secret Notes ({secretNotes.length})</span>
                </h4>
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {secretNotes.map((note) => (
                    <div key={note.id} className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-950 to-indigo-950/60 border border-pink-500/30 space-y-1.5 shadow">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-pink-300">{note.author}</span>
                        <span className="text-[10px] font-mono text-slate-400">{note.date}</span>
                      </div>
                      <p className="text-xs text-slate-100 font-sans leading-relaxed whitespace-pre-wrap">
                        {note.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Marquee Banner */}
      <div className="w-full bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white font-extrabold text-xs sm:text-sm py-2.5 border-t border-pink-400/40 shadow-xl overflow-hidden font-sans uppercase tracking-widest flex items-center z-20 mt-10">
        <marquee className="w-full tracking-widest font-black text-xs sm:text-sm" behavior="scroll" direction="right" scrollamount="7">
          🌸 SPECIAL DEDICATION FOR PRAGATI 🌸 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🌟 BEST FRIENDS FOREVER 🌟 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💖 A TREASURED FRIENDSHIP THAT SHINES FOREVER 💖 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🧸 TEDDY BEAR HUGS & ROSE PETALS 🌹
        </marquee>
      </div>

    </div>
  );
}
