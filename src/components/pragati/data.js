import { Coffee, Headphones, BookOpen, Footprints, Sun, Gift } from 'lucide-react';

// CONFIGURATION VARIABLES (Easy to change in one central place!)
export const CONFIG = {
  VIDEO_SRC: "https://drive.google.com/file/d/1D_NUGpUuOlE7YP2BnL5mgGwTMvNeUbKl/preview",
  VOICE_MESSAGE_SRC: "/voice-message.mp3",
  SECRET_PASSWORD: "KUCHUPUCHU",
  MAIN_SECRET_CODE: "KUCHUPUCHU",
  PRAGATI_PHOTO: "/pragati.jpg",
  PRAGATI_NAME: "Pragati"
};

// Suggestions for Pragati's Confusion Resolver Wheel
export const CONFUSION_SOLUTIONS = [
  { title: "☕ Take a 10-Minute Chai/Coffee Break", icon: Coffee, desc: "Relax your mind, sip something warm, and breathe deeply!" },
  { title: "🎵 Listen to Your Favorite Song", icon: Headphones, desc: "Play that one song that instantly lifts your mood!" },
  { title: "📚 Study 1 Topic for Just 20 Mins", icon: BookOpen, desc: "Don't overthink the whole syllabus — just focus on 20 mins!" },
  { title: "🚶‍♀️ Take a Short 5-Minute Fresh Air Walk", icon: Footprints, desc: "Step outside, stretch your legs, and clear your thoughts." },
  { title: "💧 Drink 1 Full Glass of Water & Smile", icon: Sun, desc: "Hydrate yourself! You're doing amazing, Pragati!" },
  { title: "🎁 Treat Yourself to a Small Snack", icon: Gift, desc: "Grab your favorite chocolate or snack — you deserve it!" }
];

// 10 Daily Secret Compliments
export const SECRET_COMPLIMENTS = [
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

// Teddy Bear Random Dialogues & Motivational Quotes
export const TEDDY_DIALOGUES = [
  "Pragati, pani piya? 💧",
  "Chai break approved ☕",
  "Emergency hug required! 🧸",
  "Aaj smile ki hai ya nahi? 😤",
  "Come here. You need a hug. 🫂",
  "Don't overthink, Pragati! Teddy is here! 🌸"
];

export const TEDDY_QUOTES = [
  "Pragati, don't worry! You don't have to figure out everything today. Just take one small step at a time! 🧸❤️",
  "Whenever you feel confused, remember: You are smarter, stronger, and far more capable than you think! 🌸✨",
  "Sending you the warmest, squishiest Teddy Bear Hug! Everything is going to be completely okay! Hugs! 🤗🧸",
  "Take a deep breath, Pragati! Confusion is just a sign that you're growing. Trust yourself! 💖🌟"
];

// Open When Envelopes Data
export const OPEN_WHEN_LETTERS = [
  {
    id: "sad",
    emoji: "💔",
    title: "Open when you're sad",
    color: "from-rose-950 to-slate-900 border-rose-500/60 text-rose-200",
    message: "Pragati, it's completely okay to feel sad sometimes. You don't have to be strong every single second. Take a deep breath, wrap yourself in a warm blanket, and remember that this cloudy mood will pass soon. I'm always cheering for you! ❤️"
  },
  {
    id: "tired",
    emoji: "😴",
    title: "Open when you're tired",
    color: "from-amber-950 to-slate-900 border-amber-500/60 text-amber-200",
    message: "You've been working so hard! Stop pushing yourself so relentlessly right now. Drink a warm glass of water or chai, put down your phone, and give yourself permission to rest. You've earned it! ☕💤"
  },
  {
    id: "confused",
    emoji: "😵",
    title: "Open when you're confused",
    color: "from-purple-950 to-slate-900 border-purple-500/60 text-purple-200",
    message: "Whenever your mind feels cluttered with 100 choices, pick just ONE tiny thing to do next. Don't worry about step 10 — just focus on step 1. Trust your instincts, Pragati! You always find your way. 🎯✨"
  },
  {
    id: "happy",
    emoji: "🥰",
    title: "Open when you're happy",
    color: "from-emerald-950 to-slate-900 border-emerald-500/60 text-emerald-200",
    message: "YESSS! I love seeing you happy! Hold onto this feeling, smile as bright as you can, and soak in every drop of joy. You deserve every single moment of this happiness! 😄🎉"
  },
  {
    id: "sleeping",
    emoji: "🌙",
    title: "Open before sleeping",
    color: "from-indigo-950 to-slate-900 border-indigo-500/60 text-indigo-200",
    message: "Put all today's worries to rest. You did your best today, and that is more than enough. Tomorrow is a fresh new day full of beautiful possibilities. Good night, Pragati! Sweet dreams! 🌙⭐"
  }
];

// Mystery Gift Boxes Data
export const MYSTERY_GIFTS = [
  {
    id: 1,
    title: "Gift #1 🎁",
    badge: "SECRET NOTE 💌",
    content: "Pragati, you are genuinely one of the most wonderful people to walk this earth! Never forget that! 🌟",
    type: "message"
  },
  {
    id: 2,
    title: "Gift #2 🎁",
    badge: "PLAYFUL ROAST 😂",
    content: "Warning: Pragati's confusion level is currently 99.9%! Please insert 1 cup of Chai to restart system! ☕😂",
    type: "roast"
  },
  {
    id: 3,
    title: "Gift #3 🎁",
    badge: "COMPLIMENT 🌸",
    content: "Your kindness and genuine care for others make you stand out everywhere. Stay iconic! 💖",
    type: "compliment"
  },
  {
    id: 4,
    title: "Gift #4 🎁",
    badge: "VIRTUAL HUG 🧸",
    content: "MASSIVE SQUISHY TEDDY HUG DISPATCHED! 🧸🤗 (Hold screen for 3 seconds to accept!)",
    type: "hug"
  },
  {
    id: 5,
    title: "Gift #5 👀",
    badge: "DO NOT OPEN THIS ONE 👀",
    content: "Aha! I knew you couldn't resist clicking this! 😂 Surprise! Here is a virtual golden trophy for being the best friend ever! 🏆❤️",
    type: "secret"
  },
  {
    id: 6,
    title: "Gift #6 🎁",
    badge: "MEMORY SURPRISE 📸",
    content: "Every single memory and conversation shared with you is stored as a priceless treasure! ✨",
    type: "memory"
  }
];

// Memory Timeline Data
export const MEMORY_TIMELINE = [
  {
    date: "Day One",
    title: "First Conversation 💬",
    emoji: "🌱",
    message: "The very first time we talked, starting a beautiful friendship that would mean the world!",
    color: "border-pink-500/50 bg-pink-950/40"
  },
  {
    date: "Unforgettable Moment",
    title: "A Funny Moment 😂",
    emoji: "🎭",
    message: "That iconic moment where we couldn't stop laughing at the most random thing!",
    color: "border-amber-500/50 bg-amber-950/40"
  },
  {
    date: "Treasured Day",
    title: "A Favorite Memory 🌟",
    emoji: "💖",
    message: "A core memory full of warmth, deep chats, and pure genuine happiness.",
    color: "border-purple-500/50 bg-purple-950/40"
  },
  {
    date: "Late Night Vibes",
    title: "Random Late-Night Talk 🌙",
    emoji: "☕",
    message: "Talking about life, dreams, and everything under the stars until late hours.",
    color: "border-indigo-500/50 bg-indigo-950/40"
  },
  {
    date: "Today & Beyond",
    title: "Today ❤️",
    emoji: "🏆",
    message: "Celebrating Pragati — a friendship that grows stronger, brighter, and sweeter every single day!",
    color: "border-rose-500/50 bg-rose-950/40"
  }
];

// Quiz Questions for "How Well Do You Know Pragati?"
export const PRAGATI_QUIZ = [
  {
    id: 1,
    question: "What is Pragati's instant mood booster?",
    options: ["A warm cup of Chai ☕", "Math equations 📐", "Running a marathon 🏃‍♀️", "Complaining about weather 🌧️"],
    correct: 0,
    teddyReaction: "Correct! Chai fixes 99% of Pragati's problems! ☕"
  },
  {
    id: 2,
    question: "What happens when Pragati has to make a big decision?",
    options: ["She makes it in 1 second ⚡", "She gets super confused & overthinks 🤔", "She flips a coin 🪙", "She asks Teddy 🧸"],
    correct: 1,
    teddyReaction: "Haha spot on! Confusion is Pragati's signature move! 😂"
  },
  {
    id: 3,
    question: "What makes Pragati's smile so special?",
    options: ["It lights up the whole room 🌟", "It is 100% genuine & contagious 💖", "It brings peace & happiness 😄", "All of the above! 🏆"],
    correct: 3,
    teddyReaction: "100% Correct! All of the above! She has the best smile! ✨"
  },
  {
    id: 4,
    question: "What does Teddy do when Pragati is having a stressful day?",
    options: ["Offers warm hugs & chai 🧸☕", "Runs away 🏃", "Demands food 🍕", "Snoozes 💤"],
    correct: 0,
    teddyReaction: "Teddy ALWAYS brings warm hugs & chai! 🤗"
  },
  {
    id: 5,
    question: "How special is Pragati to everyone around her?",
    options: ["One in a million 💎", "Irreplaceable best friend ❤️", "A true ray of sunshine ☀️", "Literally Infinite% Special! ♾️"],
    correct: 3,
    teddyReaction: "ABSOLUTELY INFINITE%! Pragati is one of a kind! 🌸"
  }
];
