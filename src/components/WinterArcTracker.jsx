import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Flame, 
  Droplet, 
  UtensilsCrossed, 
  Brain, 
  Code, 
  Moon, 
  CheckCircle2, 
  Circle, 
  Calendar as CalendarIcon, 
  Trophy, 
  Sparkles, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw,
  Zap,
  Award,
  BarChart3,
  Lock,
  Check,
  Star,
  ThumbsUp,
  ShieldCheck,
  EyeOff,
  Bell,
  BellRing,
  Mail,
  Clock,
  Send,
  AlertTriangle,
  X,
  Wind,
  ZapOff
} from 'lucide-react';

const WINTER_ARC_START = '2026-09-01';
const WINTER_ARC_END = '2026-12-31';

const MONTHS = [
  { name: 'September 2026', monthIndex: 8, year: 2026, days: 30 },
  { name: 'October 2026', monthIndex: 9, year: 2026, days: 31 },
  { name: 'November 2026', monthIndex: 10, year: 2026, days: 30 },
  { name: 'December 2026', monthIndex: 11, year: 2026, days: 31 }
];

const TASKS = [
  {
    id: 'water',
    title: 'Drink 3-4 Litres of Water',
    category: 'Hydration & Health',
    icon: Droplet,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10 border-cyan-500/30'
  },
  {
    id: 'junk_food',
    title: 'Strict No Junk Food',
    category: 'Nutrition & Discipline',
    icon: UtensilsCrossed,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10 border-emerald-500/30'
  },
  {
    id: 'study_dsa',
    title: 'Study DSA (Data Structures)',
    category: 'Core Knowledge',
    icon: Brain,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10 border-purple-500/30'
  },
  {
    id: 'dsa_questions',
    title: 'Solve 3-4 DSA Questions',
    category: 'Problem Solving',
    icon: Code,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10 border-blue-500/30'
  },
  {
    id: 'sleep',
    title: '7-8 Hours of Quality Sleep',
    category: 'Recovery & Mindset',
    icon: Moon,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10 border-amber-500/30'
  },
  {
    id: 'no_fap',
    title: 'No Fap (Retention & Mind Control)',
    category: 'Focus & Energy',
    icon: Flame,
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10 border-rose-500/30'
  },
  {
    id: 'no_porn',
    title: 'Strict No Porn (Mental Clarity & Clean Mind)',
    category: 'Mental Health & Mindset',
    icon: EyeOff,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-500/10 border-indigo-500/30'
  }
];

// ATMOSPHERIC SMOKY & FOG ANIMATION OVERLAY COMPONENT
function SmokyBackgroundOverlay() {
  const smokeParticles = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      left: `${(i * 7 + 3) % 100}%`,
      size: Math.floor(Math.random() * 120) + 80,
      duration: Math.floor(Math.random() * 12) + 14,
      delay: Math.floor(Math.random() * 8),
      driftX: Math.floor(Math.random() * 80) - 40
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Dark Ambient Radial Base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/50 via-slate-950 to-slate-950" />

      {/* Layer 1: Giant Drifting Smoke Cloud Orbs */}
      <motion.div
        animate={{
          x: [-60, 80, -40, -60],
          y: [-40, 60, -80, -40],
          scale: [1, 1.25, 0.95, 1],
          rotate: [0, 90, 180, 360],
          opacity: [0.25, 0.45, 0.3, 0.25]
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-cyan-600/20 via-blue-900/15 to-transparent rounded-full blur-[140px]"
      />

      <motion.div
        animate={{
          x: [80, -60, 40, 80],
          y: [60, -40, 80, 60],
          scale: [1.1, 0.9, 1.2, 1.1],
          rotate: [360, 270, 90, 0],
          opacity: [0.2, 0.4, 0.25, 0.2]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[750px] h-[750px] bg-gradient-to-tl from-slate-500/20 via-indigo-950/25 to-transparent rounded-full blur-[150px]"
      />

      <motion.div
        animate={{
          x: [-30, 50, -30],
          y: [-50, 30, -50],
          scale: [0.95, 1.15, 0.95],
          opacity: [0.15, 0.35, 0.15]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-900/15 via-cyan-950/20 to-transparent rounded-full blur-[130px]"
      />

      {/* Layer 2: Rising Smoke Particles / Mist Tendrils */}
      {smokeParticles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '110vh', x: 0, opacity: 0, scale: 0.6 }}
          animate={{
            y: '-10vh',
            x: [0, p.driftX, -p.driftX, 0],
            opacity: [0, 0.35, 0.2, 0],
            scale: [0.6, 1.3, 1.8, 2.2]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear'
          }}
          style={{
            position: 'absolute',
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: 'radial-gradient(circle, rgba(148,163,184,0.18) 0%, rgba(6,182,212,0.08) 40%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(35px)'
          }}
        />
      ))}

      {/* Layer 3: Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
    </div>
  );
}

export default function WinterArcTracker() {
  // Helper to format Date object into YYYY-MM-DD cleanly using local time
  const formatDateStr = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = useMemo(() => formatDateStr(new Date()), []);
  
  // Selected Date state (Cannot exceed todayStr!)
  const [selectedDate, setSelectedDate] = useState(() => {
    if (todayStr >= WINTER_ARC_START && todayStr <= WINTER_ARC_END) {
      return todayStr;
    }
    return WINTER_ARC_START;
  });

  // Selected Month index for Monthly Calendar View (0 to 3)
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(() => {
    const currentMonthNum = new Date().getMonth(); // 8=Sep, 9=Oct, 10=Nov, 11=Dec
    const foundIdx = MONTHS.findIndex(m => m.monthIndex === currentMonthNum);
    return foundIdx !== -1 ? foundIdx : 0;
  });

  // Saved Data State: { '2026-09-01': { ... }, '2026-09-02': { ... } }
  // September 1 and September 2 are pre-populated as 100% completed!
  const [logs, setLogs] = useState(() => {
    const fullCompletedDay = {
      water: true,
      junk_food: true,
      study_dsa: true,
      dsa_questions: true,
      sleep: true,
      no_fap: true,
      no_porn: true
    };
    try {
      const saved = localStorage.getItem('winter_arc_logs_v7');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          '2026-09-01': {
            ...fullCompletedDay,
            ...(parsed['2026-09-01'] || {})
          },
          '2026-09-02': {
            ...fullCompletedDay,
            ...(parsed['2026-09-02'] || {})
          }
        };
      }
      return { 
        '2026-09-01': fullCompletedDay,
        '2026-09-02': fullCompletedDay
      };
    } catch {
      return { 
        '2026-09-01': fullCompletedDay,
        '2026-09-02': fullCompletedDay
      };
    }
  });

  // 3-Times-Daily Reminder Toggle State (8:00 AM, 2:00 PM, 9:00 PM)
  const [remindersActive, setRemindersActive] = useState(() => {
    try {
      return localStorage.getItem('winter_arc_3x_reminders') !== 'false';
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState('daily'); // 'daily' | 'month' | 'chart' | 'stats'
  const [showCelebration, setShowCelebration] = useState(false);
  const [lockedToast, setLockedToast] = useState(false);
  const [cannotReverseToast, setCannotReverseToast] = useState(false);
  const [notificationToast, setNotificationToast] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  // Pending Task Confirmation Modal State
  const [pendingTaskModal, setPendingTaskModal] = useState(null);

  // Is Selected Date equal to Today?
  const isTodaySelected = selectedDate === todayStr;

  // Persist logs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('winter_arc_logs_v7', JSON.stringify(logs));
    } catch (e) {
      console.error('Failed to save logs to localStorage', e);
    }
  }, [logs]);

  // Persist Reminders toggle
  useEffect(() => {
    try {
      localStorage.setItem('winter_arc_3x_reminders', String(remindersActive));
    } catch (e) {
      console.error('Failed to save reminders state', e);
    }
  }, [remindersActive]);

  // Instant Email Dispatcher using FormSubmit API
  const sendInstantEmail = async () => {
    setSendingEmail(true);
    try {
      await fetch('https://formsubmit.co/ajax/shivanshyadav87087@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: 'Winter Arc Discipline Engine',
          email: 'shivanshyadav87087@gmail.com',
          _subject: '❄️ Winter Arc Discipline Alert (Instant Test Notification)',
          message: '🚨 WINTER ARC DISCIPLINE ALERT!\n\nTime to check off your 7 daily core tasks:\n1. Drink 3-4 Litres of Water\n2. Strict No Junk Food\n3. Study DSA (Data Structures)\n4. Solve 3-4 DSA Questions\n5. 7-8 Hours of Quality Sleep\n6. No Fap (Retention & Mind Control)\n7. Strict No Porn (Mental Clarity)\n\nOpen your tracker now: https://yatrika-nine.vercel.app'
        })
      });
      setNotificationToast(true);
      setTimeout(() => setNotificationToast(false), 6000);
    } catch (err) {
      console.error('Failed to dispatch test email', err);
    } finally {
      setSendingEmail(false);
    }
  };

  // Check 3 specific times daily: 8:00 AM (Morning), 2:00 PM (Afternoon), 9:00 PM (Night)
  useEffect(() => {
    if (!remindersActive) return;

    const checkScheduledTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const mins = now.getMinutes();

      if ((hours === 8 || hours === 14 || hours === 21) && mins === 0) {
        if (Notification.permission === 'granted') {
          new Notification('❄️ Winter Arc Daily Check (3x Scheduled Reminder)', {
            body: `Time to perform your 7 daily core tasks! Target: shivanshyadav87087@gmail.com`,
            icon: '/favicon.ico'
          });
        }
        sendInstantEmail();
      }
    };

    const intervalId = setInterval(checkScheduledTime, 60000);
    return () => clearInterval(intervalId);
  }, [remindersActive]);

  // Enable Notifications Handler
  const toggleReminders = () => {
    if (!remindersActive) {
      if ('Notification' in window && Notification.permission !== 'granted') {
        Notification.requestPermission();
      }
      setRemindersActive(true);
      setNotificationToast(true);
      setTimeout(() => setNotificationToast(false), 4000);
    } else {
      setRemindersActive(false);
    }
  };

  // Total Winter Arc days (Sep 1 to Dec 31, 2026 = 122 days)
  const totalSeasonDays = 122;

  // Days elapsed from Sep 1, 2026
  const daysElapsed = useMemo(() => {
    const [sy, sm, sd] = WINTER_ARC_START.split('-').map(Number);
    const start = new Date(sy, sm - 1, sd);
    const curr = new Date();
    const diffTime = curr - start;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return Math.min(Math.max(diffDays, 0), totalSeasonDays);
  }, []);

  // Current selected day's tasks
  const selectedDayLog = logs[selectedDate] || {};

  const completedCountForDay = useMemo(() => {
    return TASKS.reduce((acc, t) => (selectedDayLog[t.id] ? acc + 1 : acc), 0);
  }, [selectedDayLog]);

  const dailyProgressPercent = Math.round((completedCountForDay / TASKS.length) * 100);

  // Date Navigation (Prev / Next) - CANNOT NAVIGATE PAST TODAY!
  const changeDateByDays = (offset) => {
    const [y, m, d] = selectedDate.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d + offset);
    const newDateStr = formatDateStr(dateObj);
    
    if (newDateStr >= WINTER_ARC_START && newDateStr <= todayStr) {
      setSelectedDate(newDateStr);
    }
  };

  // Task Click Handler (Enforces Confirmation Popup & Irreversible Completion Rule)
  const handleTaskClick = (task) => {
    if (!isTodaySelected) {
      setLockedToast(true);
      setTimeout(() => setLockedToast(false), 3000);
      return;
    }

    const currentStatus = !!selectedDayLog[task.id];

    if (currentStatus) {
      setCannotReverseToast(true);
      setTimeout(() => setCannotReverseToast(false), 3500);
      return;
    }

    setPendingTaskModal(task);
  };

  // Confirm Task Completion (Locks in Task Permanently)
  const confirmTaskCompletion = () => {
    if (!pendingTaskModal) return;
    const taskId = pendingTaskModal.id;

    setLogs((prev) => {
      const dayData = prev[selectedDate] || {};
      const updatedDayData = {
        ...dayData,
        [taskId]: true
      };

      const newCompletedCount = TASKS.reduce((acc, t) => (updatedDayData[t.id] ? acc + 1 : acc), 0);
      if (newCompletedCount === TASKS.length && !showCelebration) {
        setShowCelebration(true);
      }

      return {
        ...prev,
        [selectedDate]: updatedDayData
      };
    });

    setPendingTaskModal(null);
  };

  // Calculate statistics & date list
  const stats = useMemo(() => {
    let totalCompletedTasks = 0;
    let perfectDaysCount = 0;
    let currentStreak = 0;
    let maxStreak = 0;

    const dateList = [];
    const [sy, sm, sd] = WINTER_ARC_START.split('-').map(Number);
    const [ey, em, ed] = WINTER_ARC_END.split('-').map(Number);
    let d = new Date(sy, sm - 1, sd);
    const endD = new Date(ey, em - 1, ed);

    while (d <= endD) {
      dateList.push(formatDateStr(d));
      d.setDate(d.getDate() + 1);
    }

    dateList.forEach((dateKey) => {
      const dayLog = logs[dateKey] || {};
      const cCount = TASKS.reduce((acc, t) => (dayLog[t.id] ? acc + 1 : acc), 0);
      totalCompletedTasks += cCount;

      if (cCount === TASKS.length) {
        perfectDaysCount++;
        currentStreak++;
        if (currentStreak > maxStreak) maxStreak = currentStreak;
      } else if (dateKey <= todayStr) {
        currentStreak = 0;
      }
    });

    const totalPossibleTasks = totalSeasonDays * TASKS.length;
    const overallCompletionRate = Math.round((totalCompletedTasks / totalPossibleTasks) * 100);

    return {
      totalCompletedTasks,
      perfectDaysCount,
      currentStreak,
      maxStreak,
      overallCompletionRate,
      dateList
    };
  }, [logs, todayStr]);

  // Generate 14-day trend graph data up to todayStr
  const trendGraphData = useMemo(() => {
    const [y, m, d] = selectedDate.split('-').map(Number);
    const result = [];
    
    for (let offset = -7; offset <= 6; offset++) {
      const dateObj = new Date(y, m - 1, d + offset);
      const dateKey = formatDateStr(dateObj);
      if (dateKey >= WINTER_ARC_START && dateKey <= todayStr) {
        const dayLog = logs[dateKey] || {};
        const count = TASKS.reduce((acc, t) => (dayLog[t.id] ? acc + 1 : acc), 0);
        const percent = Math.round((count / TASKS.length) * 100);
        result.push({
          dateKey,
          label: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          shortDay: dateObj.toLocaleDateString('en-US', { weekday: 'narrow' }),
          count,
          percent,
          isCurrent: dateKey === selectedDate,
          isToday: dateKey === todayStr
        });
      }
    }
    return result;
  }, [selectedDate, logs, todayStr]);

  // Generate days matrix for the active selected month
  const currentMonthData = useMemo(() => {
    const m = MONTHS[selectedMonthIdx];
    const days = [];
    const firstDayObj = new Date(m.year, m.monthIndex, 1);
    const startingDayOfWeek = firstDayObj.getDay();

    for (let dayNum = 1; dayNum <= m.days; dayNum++) {
      const dateObj = new Date(m.year, m.monthIndex, dayNum);
      const dateKey = formatDateStr(dateObj);
      const dayLog = logs[dateKey] || {};
      const count = TASKS.reduce((acc, t) => (dayLog[t.id] ? acc + 1 : acc), 0);
      const isPerfect = count === TASKS.length;
      const isFuture = dateKey > todayStr;
      const isToday = dateKey === todayStr;

      days.push({
        dayNum,
        dateKey,
        count,
        isPerfect,
        isFuture,
        isToday
      });
    }

    return {
      monthName: m.name,
      startingDayOfWeek,
      days
    };
  }, [selectedMonthIdx, logs, todayStr]);

  // Compute graph appreciation metrics
  const graphAppreciation = useMemo(() => {
    if (!trendGraphData || trendGraphData.length === 0) return null;
    const totalBars = trendGraphData.length;
    const sumPercent = trendGraphData.reduce((acc, b) => acc + b.percent, 0);
    const avgPercent = Math.round(sumPercent / totalBars);
    const perfectCount = trendGraphData.filter(b => b.percent === 100).length;

    let title = '';
    let message = '';
    let badge = '';
    let color = '';

    if (avgPercent >= 80) {
      title = '🏆 LEGENDARY WINTER ARC DISCIPLINE!';
      message = `Unstoppable momentum! You have an incredible ${avgPercent}% average completion rate over this timeframe with ${perfectCount} perfect 100% days!`;
      badge = 'SUPERHUMAN DISCIPLINE';
      color = 'text-amber-400 border-amber-500/40 bg-amber-500/10';
    } else if (avgPercent >= 50) {
      title = '🔥 SOLID PROGRESS & MOMENTUM!';
      message = `Great consistency! You're averaging ${avgPercent}% habit completion. Stay focused on today's 7 tasks to build your streak further!`;
      badge = 'WARRIOR MOMENTUM';
      color = 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10';
    } else {
      title = '🌱 EVERY DAY IS A FRESH CHANCE!';
      message = `You are on the Winter Arc journey. Focus on completing all 7 tasks for Today to spark your streak!`;
      badge = 'RISING CHAMPION';
      color = 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10';
    }

    return { avgPercent, perfectCount, title, message, badge, color };
  }, [trendGraphData]);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden pb-20">
      
      {/* ATMOSPHERIC SMOKY & FOG BACKGROUND OVERLAY */}
      <SmokyBackgroundOverlay />

      {/* 3 Times Daily Notification Toast */}
      <AnimatePresence>
        {notificationToast && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-md border-2 border-cyan-400 px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-cyan-200 font-mono text-xs"
          >
            <BellRing className="w-5 h-5 text-cyan-400 shrink-0 animate-bounce" />
            <span>📧 <strong>Email Notification Dispatched!</strong> Sent to <u>shivanshyadav87087@gmail.com</u></span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Warning when clicking past/future tasks */}
      <AnimatePresence>
        {lockedToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-md border-2 border-amber-500/80 px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-amber-300 font-mono text-xs"
          >
            <Lock className="w-5 h-5 text-amber-400 shrink-0 animate-pulse" />
            <span>🔒 Future/Past Locked! Tasks can ONLY be checked off on <strong>TODAY's date ({todayStr})</strong>!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Warning when attempting to UNCHECK a completed task */}
      <AnimatePresence>
        {cannotReverseToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-md border-2 border-rose-500/80 px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-rose-300 font-mono text-xs"
          >
            <ShieldCheck className="w-5 h-5 text-rose-400 shrink-0 animate-bounce" />
            <span>🔒 <strong>Irreversible Task Lock:</strong> Completed tasks CANNOT be unchecked or reversed!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PRE-CHECK TASK CONFIRMATION POPUP MODAL */}
      <AnimatePresence>
        {pendingTaskModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-amber-500/80 p-6 sm:p-8 rounded-3xl text-left shadow-2xl space-y-6 max-w-md w-full relative overflow-hidden backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif font-black text-xl text-white">CONFIRM TASK COMPLETION</h3>
                    <span className="text-[11px] font-mono text-amber-400 uppercase font-bold">Irreversible Action Warning</span>
                  </div>
                </div>

                <button
                  onClick={() => setPendingTaskModal(null)}
                  className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Task Details */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${pendingTaskModal.bgColor} border shrink-0`}>
                  <pendingTaskModal.icon className={`w-6 h-6 ${pendingTaskModal.color}`} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">{pendingTaskModal.title}</h4>
                  <span className="text-xs font-mono text-slate-400">{pendingTaskModal.category}</span>
                </div>
              </div>

              {/* Strict Notice */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-200 leading-relaxed">
                ⚠️ <strong>STRICT DISCIPLINE RULE:</strong> Once marked as completed, this task is <strong>PERMANENTLY LOCKED</strong> for Today ({todayStr}) and <strong>CANNOT BE UNCHECKED OR REVERSED</strong>! Are you 100% sure you have completed this habit?
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setPendingTaskModal(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs font-bold cursor-pointer transition-colors"
                >
                  Cancel
                </button>

                <button
                  onClick={confirmTaskCompletion}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-mono text-xs font-black cursor-pointer shadow-lg shadow-emerald-500/25 transition-transform active:scale-95 flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>YES, MARK COMPLETED ✓</span>
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confetti & Appreciation Modal when completing Today's tasks 100% */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-auto flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.5, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-slate-900 border-2 border-cyan-400 p-8 rounded-3xl text-center shadow-2xl space-y-5 max-w-md relative overflow-hidden"
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-amber-500/10 pointer-events-none" />

              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center mx-auto text-white shadow-2xl animate-bounce">
                <Trophy className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase text-amber-400 bg-amber-950 px-3 py-1 rounded-full border border-amber-800">
                  APPRECIATION UNLOCKED 🌟
                </span>
                <h2 className="text-3xl font-serif font-black text-white">TODAY COMPLETED! 🏆</h2>
                <p className="text-sm text-cyan-200 font-sans italic">
                  "Discipline is choosing between what you want now and what you want most."
                </p>
              </div>

              <p className="text-xs text-slate-300 font-mono bg-slate-950 p-3 rounded-xl border border-slate-800">
                You checked off all 7 core tasks for Today ({todayStr})! Tomorrow will unlock automatically when the new day arrives!
              </p>

              <button
                onClick={() => setShowCelebration(false)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black font-mono text-sm shadow-xl cursor-pointer transition-transform active:scale-95"
              >
                KEEP GOING ⚡
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 relative z-10 space-y-8">
        
        {/* Top Winter Arc Header Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900/80 backdrop-blur-xl border-2 border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden group hover:border-cyan-400/80 transition-colors"
        >
          {/* COOL ANIMATION 1: Sweeping Light Beam Shimmer */}
          <motion.div 
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 5, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
            className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent skew-x-12 pointer-events-none"
          />

          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-60 h-60 bg-gradient-to-bl from-cyan-500/20 via-blue-500/10 to-transparent pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            
            {/* Header Title & Subtitle */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
                  <Wind className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>4-Month Discipline Engine</span>
                </div>

                {/* 3-Times Daily Email Notification Button */}
                <button
                  onClick={toggleReminders}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                    remindersActive 
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-500/60 shadow-md shadow-emerald-500/20' 
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  <Clock className={`w-3.5 h-3.5 ${remindersActive ? 'text-emerald-400 animate-spin' : 'text-slate-500'}`} style={{ animationDuration: '10s' }} />
                  <span>{remindersActive ? '🔔 3x Daily Reminders (8 AM, 2 PM, 9 PM)' : '🔕 Reminders Off'}</span>
                </button>

                {/* Send Test Email Now Button */}
                <button
                  onClick={sendInstantEmail}
                  disabled={sendingEmail}
                  className="px-3.5 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-1.5 shadow-md shadow-cyan-500/30 transition-all cursor-pointer disabled:opacity-50 active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{sendingEmail ? 'Sending Email...' : '✉️ Send Test Email Now'}</span>
                </button>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight text-white flex items-center gap-3">
                <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">❄️ WINTER ARC</span>
                <span className="text-xs sm:text-sm font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-700/80 px-3 py-1 rounded-xl shadow-inner">
                  2026
                </span>
              </h1>

              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>3x Daily Email Reminders Target: <u>shivanshyadav87087@gmail.com</u></span>
              </div>
            </div>

            {/* COOL ANIMATION 2: Pulsing Fire Aura Streak Badge */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 bg-slate-950/90 p-4 rounded-2xl border border-slate-800 shrink-0 shadow-lg relative overflow-hidden"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  {/* Fire Pulse Aura */}
                  <motion.div 
                    animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-amber-500 rounded-xl blur-md"
                  />
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 relative z-10 shadow-lg">
                    <Flame className="w-6 h-6 animate-bounce" style={{ animationDuration: '2s' }} />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Current Streak</span>
                  <span className="text-2xl font-black text-white font-mono">{stats.currentStreak} <span className="text-xs text-amber-400 font-normal">Days 🔥</span></span>
                </div>
              </div>

              <div className="h-8 w-px bg-slate-800" />

              <div>
                <span className="text-[10px] uppercase font-mono text-slate-400 block font-bold">Season Progress</span>
                <span className="text-2xl font-black text-cyan-400 font-mono">{stats.overallCompletionRate}%</span>
              </div>
            </motion.div>

          </div>

          {/* Season Overall Progress Bar */}
          <div className="mt-6 pt-6 border-t border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400 flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5 text-cyan-400" />
                Winter Arc Timeline ({daysElapsed} / {totalSeasonDays} Days)
              </span>
              <span className="text-cyan-400 font-bold">
                {Math.round((daysElapsed / totalSeasonDays) * 100)}% Time Elapsed
              </span>
            </div>

            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800 shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, Math.max(0, (daysElapsed / totalSeasonDays) * 100))}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.6)]"
              />
            </div>
          </div>

        </motion.div>

        {/* Navigation Tabs with Smooth Animated Pill */}
        <div className="flex flex-wrap items-center justify-between bg-slate-900/70 backdrop-blur-md p-1.5 rounded-2xl border border-slate-800 font-mono text-xs gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            {[
              { id: 'daily', label: 'Daily Checklist', icon: CheckCircle2 },
              { id: 'month', label: 'Month Calendar Grid', icon: CalendarIcon },
              { id: 'chart', label: 'Performance Graph', icon: BarChart3 },
              { id: 'stats', label: 'Badges', icon: Trophy }
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    isActive ? 'text-slate-950 font-black' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabPill"
                      transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
                      className="absolute inset-0 bg-cyan-400 rounded-xl shadow-lg shadow-cyan-400/30"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <TabIcon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              if (todayStr >= WINTER_ARC_START && todayStr <= WINTER_ARC_END) {
                setSelectedDate(todayStr);
              } else {
                setSelectedDate(WINTER_ARC_START);
              }
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold transition-all text-xs flex items-center gap-1.5 cursor-pointer border border-slate-700 active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Go To Today ({todayStr})</span>
          </button>
        </div>

        {/* TAB 1: DAILY CHECKLIST */}
        {activeTab === 'daily' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Interactive Date Navigation Bar (DISABLED FOR FUTURE DATES!) */}
            <div className="flex items-center justify-between bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border-2 border-slate-800 shadow-xl">
              <button
                onClick={() => changeDateByDays(-1)}
                disabled={selectedDate <= WINTER_ARC_START}
                className={`p-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 text-xs font-mono font-bold ${
                  selectedDate <= WINTER_ARC_START 
                    ? 'opacity-40 cursor-not-allowed bg-slate-950 text-slate-600' 
                    : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 active:scale-95'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Prev Day</span>
              </button>

              <div className="text-center">
                <span className="text-base sm:text-xl font-serif font-black text-white block">
                  {new Date(selectedDate.replace(/-/g, '/')).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                
                {/* Date Status Lock Indicator */}
                {isTodaySelected ? (
                  <span className="text-xs font-mono text-emerald-400 font-bold inline-flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    📍 TODAY (CHECKLIST EDITABLE)
                  </span>
                ) : (
                  <span className="text-xs font-mono text-amber-400 font-bold inline-flex items-center gap-1 mt-0.5">
                    <Lock className="w-3.5 h-3.5" />
                    🔒 PAST LOG (READ-ONLY)
                  </span>
                )}
              </div>

              <button
                onClick={() => changeDateByDays(1)}
                disabled={selectedDate >= todayStr}
                className={`p-2.5 rounded-xl transition-all flex items-center gap-1 text-xs font-mono font-bold ${
                  selectedDate >= todayStr 
                    ? 'opacity-30 cursor-not-allowed bg-slate-950 text-slate-600 border border-slate-900' 
                    : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 cursor-pointer active:scale-95'
                }`}
                title={selectedDate >= todayStr ? 'Tomorrow will unlock automatically when tomorrow arrives!' : 'Next Day'}
              >
                <span className="hidden sm:inline">Next Day</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Locked Notice Banner if not Today */}
            {!isTodaySelected && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs font-mono text-amber-300 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    <strong>Strict Discipline Rule:</strong> Future dates do not exist yet! Tasks can ONLY be checked off on <strong>TODAY ({todayStr})</strong>.
                  </span>
                </div>
                <button
                  onClick={() => setSelectedDate(todayStr)}
                  className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs shrink-0 cursor-pointer hover:bg-amber-400 transition-colors"
                >
                  Switch To Today
                </button>
              </div>
            )}

            {/* COOL ANIMATION 3: Animated Circular Progress Gauge with Pulse Ripple */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-cyan-950/50 backdrop-blur-xl border-2 border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-mono text-slate-400 block font-bold uppercase tracking-wider">Daily Discipline Completion</span>
                <div className="flex items-baseline justify-center sm:justify-start gap-2">
                  <span className="text-4xl font-black text-white font-serif">{completedCountForDay} / {TASKS.length}</span>
                  <span className="text-base font-mono text-cyan-400 font-bold">({dailyProgressPercent}%)</span>
                </div>
                <p className="text-xs text-slate-400 max-w-sm">
                  {dailyProgressPercent === 100 
                    ? '🎉 Perfect 100%! Day completed & logged to your Winter Arc streak!'
                    : 'Check off your 7 core daily tasks to complete the day.'}
                </p>
              </div>

              {/* Circular Gauge SVG with Pulse Ripple */}
              <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                {dailyProgressPercent === 100 && (
                  <motion.div 
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 rounded-full bg-cyan-400/20 blur-md"
                  />
                )}

                <svg className="w-28 h-28 transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="44"
                    stroke="#1e293b"
                    strokeWidth="9"
                    fill="transparent"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="44"
                    stroke="#06b6d4"
                    strokeWidth="9"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 44}
                    strokeDashoffset={(2 * Math.PI * 44) * (1 - dailyProgressPercent / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <span className="absolute font-mono font-black text-base text-cyan-300">
                  {dailyProgressPercent}%
                </span>
              </div>
            </div>

            {/* COOL ANIMATION 4: 3D Tilt & Neon Glow Hover Cards */}
            <div className="space-y-3">
              {TASKS.map((task) => {
                const IconComponent = task.icon;
                const isChecked = !!selectedDayLog[task.id];

                return (
                  <motion.div
                    key={task.id}
                    whileHover={isTodaySelected && !isChecked ? { scale: 1.015, y: -2 } : {}}
                    whileTap={isTodaySelected && !isChecked ? { scale: 0.98 } : {}}
                    onClick={() => handleTaskClick(task)}
                    className={`p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 backdrop-blur-md relative overflow-hidden group ${
                      isChecked
                        ? 'bg-slate-900/90 border-cyan-400/80 shadow-lg shadow-cyan-500/15 cursor-not-allowed'
                        : isTodaySelected 
                          ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-400/70 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] cursor-pointer' 
                          : 'bg-slate-900/50 border-slate-800 cursor-not-allowed opacity-80'
                    }`}
                  >
                    {/* Checked Sparkle Aura */}
                    {isChecked && (
                      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-cyan-500/10 to-transparent pointer-events-none" />
                    )}

                    <div className="flex items-center gap-4 relative z-10">
                      {/* Interactive Checkbox */}
                      <button className="shrink-0 transition-transform active:scale-90">
                        {isChecked ? (
                          <motion.div 
                            initial={{ scale: 0.5 }}
                            animate={{ scale: 1 }}
                            className="w-8 h-8 rounded-xl bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-400/40 font-bold"
                          >
                            <Check className="w-5 h-5 stroke-[3]" />
                          </motion.div>
                        ) : isTodaySelected ? (
                          <Circle className="w-8 h-8 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                        ) : (
                          <Lock className="w-7 h-7 text-slate-600" />
                        )}
                      </button>

                      {/* Icon */}
                      <div className={`p-3 rounded-xl ${task.bgColor} border shrink-0 transition-transform group-hover:scale-110`}>
                        <IconComponent className={`w-6 h-6 ${task.color}`} />
                      </div>

                      {/* Task Description */}
                      <div>
                        <h3 className={`text-base font-bold transition-colors ${isChecked ? 'line-through text-slate-400' : 'text-white group-hover:text-cyan-200'}`}>
                          {task.title}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-400 block">{task.category}</span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="shrink-0 relative z-10">
                      <span className={`text-xs font-mono px-3 py-1 rounded-full font-bold border transition-all ${
                        isChecked 
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-700 shadow-md shadow-cyan-500/10' 
                          : isTodaySelected 
                            ? 'bg-slate-950 text-slate-500 border-slate-800 group-hover:border-cyan-500/40 group-hover:text-cyan-300'
                            : 'bg-slate-950 text-amber-500 border-amber-900/40'
                      }`}>
                        {isChecked ? 'DONE ✓ (LOCKED 🔒)' : isTodaySelected ? 'PENDING' : 'LOCKED 🔒'}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* TAB 2: SINGLE MONTH CALENDAR GRID WITH CHECKMARKS (✓) */}
        {activeTab === 'month' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border-2 border-slate-800 space-y-6 shadow-2xl"
          >
            {/* Month Header & Selector Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-serif font-black text-2xl text-white">Monthly Habit Grid</h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Visual 100% Completion Checkmark Matrix for {currentMonthData.monthName}
                </p>
              </div>

              {/* Month Switcher */}
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-2xl border border-slate-800 font-mono text-xs overflow-x-auto">
                {MONTHS.map((m, idx) => (
                  <button
                    key={m.name}
                    onClick={() => setSelectedMonthIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap ${
                      selectedMonthIdx === idx 
                        ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {m.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Calendar Day-of-Week Headers */}
            <div className="grid grid-cols-7 gap-2 text-center font-mono text-xs font-bold text-slate-400">
              <span>SUN</span>
              <span>MON</span>
              <span>TUE</span>
              <span>WED</span>
              <span>THU</span>
              <span>FRI</span>
              <span>SAT</span>
            </div>

            {/* Calendar Grid Cells */}
            <div className="grid grid-cols-7 gap-2">
              {/* Empty leading padding slots for calendar alignment */}
              {Array.from({ length: currentMonthData.startingDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className="h-16 sm:h-20 rounded-2xl bg-slate-950/40 border border-slate-900" />
              ))}

              {/* Month Day Cells */}
              {currentMonthData.days.map((dayItem) => {
                const isSelected = dayItem.dateKey === selectedDate;

                return (
                  <motion.button
                    key={dayItem.dateKey}
                    whileHover={!dayItem.isFuture ? { scale: 1.06, y: -2 } : {}}
                    whileTap={!dayItem.isFuture ? { scale: 0.95 } : {}}
                    onClick={() => {
                      if (!dayItem.isFuture) {
                        setSelectedDate(dayItem.dateKey);
                        setActiveTab('daily');
                      }
                    }}
                    disabled={dayItem.isFuture}
                    title={`${dayItem.dateKey}: ${dayItem.count}/7 Completed`}
                    className={`h-16 sm:h-20 rounded-2xl p-1.5 sm:p-2 flex flex-col items-center justify-between transition-all border font-mono text-xs ${
                      dayItem.isFuture
                        ? 'bg-slate-950/40 text-slate-700 border-slate-900 cursor-not-allowed opacity-50'
                        : isSelected
                          ? 'ring-2 ring-white scale-105 z-10 bg-slate-900 shadow-xl'
                          : dayItem.isPerfect
                            ? 'bg-emerald-950/40 border-emerald-500/80 text-emerald-300 shadow-md shadow-emerald-500/10 cursor-pointer'
                            : dayItem.count > 0
                              ? 'bg-slate-900 border-cyan-500/40 text-cyan-300 cursor-pointer'
                              : 'bg-slate-950 border-slate-800 text-slate-500 cursor-pointer'
                    }`}
                  >
                    {/* Top Row: Day Number & Today Badge */}
                    <div className="w-full flex items-center justify-between">
                      <span className={`font-bold text-xs ${dayItem.isToday ? 'text-cyan-400 font-black' : ''}`}>
                        {dayItem.dayNum}
                      </span>
                      {dayItem.isToday && (
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                      )}
                    </div>

                    {/* Center: GREEN TICK ICON FOR 100% COMPLETE */}
                    {dayItem.isFuture ? (
                      <Lock className="w-4 h-4 text-slate-700" />
                    ) : dayItem.isPerfect ? (
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/40 animate-pulse">
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
                      </div>
                    ) : dayItem.count > 0 ? (
                      <span className="text-xs font-bold text-cyan-400">{dayItem.count}/7</span>
                    ) : (
                      <span className="text-[10px] text-slate-600">-</span>
                    )}

                    {/* Bottom Indicator Label */}
                    <span className="text-[9px] text-slate-500 font-sans truncate">
                      {dayItem.isPerfect ? 'COMPLETE ✓' : dayItem.isFuture ? 'LOCKED' : `${dayItem.count}/7`}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Calendar Legend */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono gap-3">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-[10px]">✓</span> 
                  100% Complete
                </span>
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <span className="w-3 h-3 rounded-sm bg-slate-800 border border-cyan-500/40 block" /> 
                  Partial (1-6)
                </span>
                <span className="flex items-center gap-1.5 text-slate-500">
                  <Lock className="w-3.5 h-3.5" /> Future Date
                </span>
              </div>

              <span className="text-cyan-400 font-bold">
                Selected: {selectedDate}
              </span>
            </div>
          </motion.div>
        )}

        {/* TAB 3: PERFORMANCE TREND GRAPH & APPRECIATION SYSTEM */}
        {activeTab === 'chart' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-slate-900/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border-2 border-slate-800 space-y-6 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-serif font-black text-2xl text-white flex items-center gap-2">
                    <BarChart3 className="w-6 h-6 text-cyan-400" />
                    <span>Consistency & Performance Graph</span>
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    14-Day Rolling Completion Trend up to {selectedDate}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                    <span className="w-3 h-3 rounded-sm bg-cyan-400 block" /> 100% Day
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span className="w-3 h-3 rounded-sm bg-slate-700 block" /> Partial
                  </span>
                </div>
              </div>

              {/* Interactive Bar Chart */}
              <div className="pt-4 space-y-4">
                <div className="h-64 flex items-end justify-between gap-2 border-b border-slate-800 pb-2 px-2">
                  {trendGraphData.map((item) => (
                    <div 
                      key={item.dateKey}
                      onClick={() => {
                        setSelectedDate(item.dateKey);
                        setActiveTab('daily');
                      }}
                      title={`${item.label}: ${item.count}/7 Tasks (${item.percent}%)`}
                      className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end"
                    >
                      <span className="text-[10px] font-mono text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                        {item.percent}%
                      </span>

                      {/* Bar Column */}
                      <div className="w-full max-w-[28px] bg-slate-950 rounded-t-xl overflow-hidden h-full flex items-end p-0.5 border border-slate-800">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.max(8, item.percent)}%` }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className={`w-full rounded-t-lg transition-all ${
                            item.percent === 100 
                              ? 'bg-gradient-to-t from-cyan-600 to-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.6)]' 
                              : item.percent > 0 
                                ? 'bg-gradient-to-t from-slate-700 to-cyan-700' 
                                : 'bg-slate-800'
                          } ${item.isCurrent ? 'ring-2 ring-white' : ''}`}
                        />
                      </div>

                      <div className="text-center">
                        <span className={`text-[10px] font-mono block ${item.isToday ? 'text-emerald-400 font-black' : item.isCurrent ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}>
                          {item.shortDay}
                        </span>
                        <span className="text-[9px] font-mono text-slate-500 block truncate max-w-[32px]">
                          {item.label.split(' ')[1]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart Summary */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">
                    Click any bar above to navigate to that day!
                  </span>
                  <span className="text-cyan-400 font-bold">
                    Selected: {selectedDate} {isTodaySelected ? '(TODAY)' : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* GRAPH APPRECIATION SYSTEM CARD */}
            {graphAppreciation && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 sm:p-8 rounded-3xl border-2 shadow-2xl space-y-4 relative overflow-hidden backdrop-blur-xl ${graphAppreciation.color}`}
              >
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <ThumbsUp className="w-6 h-6 animate-bounce" />
                    <h4 className="font-serif font-black text-xl text-white">{graphAppreciation.title}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold px-3.5 py-1 rounded-full border bg-slate-950/80">
                    {graphAppreciation.badge}
                  </span>
                </div>

                <p className="text-sm font-sans leading-relaxed text-slate-200">
                  {graphAppreciation.message}
                </p>

                <div className="pt-2 flex items-center gap-6 text-xs font-mono text-slate-300">
                  <span>📊 14-Day Avg Completion: <strong>{graphAppreciation.avgPercent}%</strong></span>
                  <span>🏆 Perfect Days: <strong>{graphAppreciation.perfectCount} Days</strong></span>
                </div>
              </motion.div>
            )}

          </motion.div>
        )}

        {/* TAB 4: STATS & BADGES */}
        {activeTab === 'stats' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border-2 border-slate-800 space-y-3 shadow-xl hover:border-amber-500/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <Flame className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Longest Streak</span>
              <span className="text-3xl font-black text-white font-serif">{stats.maxStreak} Days</span>
              <p className="text-xs text-slate-400">Highest consecutive 100% completion streak achieved during Winter Arc.</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border-2 border-slate-800 space-y-3 shadow-xl hover:border-cyan-500/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                <Award className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Perfect Days</span>
              <span className="text-3xl font-black text-cyan-400 font-serif">{stats.perfectDaysCount} Days</span>
              <p className="text-xs text-slate-400">Days where all 7 discipline tasks were checked off completely.</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="p-6 rounded-3xl bg-slate-900/80 backdrop-blur-md border-2 border-slate-800 space-y-3 sm:col-span-2 shadow-xl hover:border-purple-500/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Total Tasks Mastered</span>
              <span className="text-3xl font-black text-white font-serif">{stats.totalCompletedTasks} Completed Reps</span>
              <p className="text-xs text-slate-400">Total individual habits logged across Hydration, Clean Nutrition, DSA, Code Practice, Sleep, No Fap, and No Porn.</p>
            </motion.div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
