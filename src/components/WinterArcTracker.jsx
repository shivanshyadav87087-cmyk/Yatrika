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
  Activity,
  Check,
  Star
} from 'lucide-react';

const WINTER_ARC_START = '2026-09-01';
const WINTER_ARC_END = '2026-12-31';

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
  }
];

export default function WinterArcTracker() {
  // Helper to format Date object into YYYY-MM-DD cleanly using local time
  const formatDateStr = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = useMemo(() => formatDateStr(new Date()), []);
  
  // Set initial selectedDate to todayStr if between start & end, else start date
  const [selectedDate, setSelectedDate] = useState(() => {
    if (todayStr >= WINTER_ARC_START && todayStr <= WINTER_ARC_END) {
      return todayStr;
    }
    return WINTER_ARC_START;
  });

  // Saved Data State: { '2026-09-01': { water: true, junk_food: true, ... } }
  const [logs, setLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('winter_arc_logs_v2');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [activeTab, setActiveTab] = useState('daily'); // 'daily' | 'chart' | 'calendar' | 'stats'
  const [showCelebration, setShowCelebration] = useState(false);

  // Persist logs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('winter_arc_logs_v2', JSON.stringify(logs));
    } catch (e) {
      console.error('Failed to save logs to localStorage', e);
    }
  }, [logs]);

  // Total Winter Arc days (Sep 1 to Dec 31, 2026 = 122 days)
  const totalSeasonDays = 122;

  // Calculate days elapsed from Sep 1, 2026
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

  // Robust Date Navigation (Prev / Next) using local Date construction
  const changeDateByDays = (offset) => {
    const [y, m, d] = selectedDate.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d + offset);
    const newDateStr = formatDateStr(dateObj);
    
    // Ensure navigation stays within Winter Arc bounds (Sep 1 to Dec 31)
    if (newDateStr >= WINTER_ARC_START && newDateStr <= WINTER_ARC_END) {
      setSelectedDate(newDateStr);
    }
  };

  // Toggle Task Completion with celebration trigger
  const toggleTask = (taskId) => {
    setLogs((prev) => {
      const dayData = prev[selectedDate] || {};
      const newStatus = !dayData[taskId];
      const updatedDayData = {
        ...dayData,
        [taskId]: newStatus
      };

      // Check if this action completes all 5 tasks for the day
      const newCompletedCount = TASKS.reduce((acc, t) => (updatedDayData[t.id] ? acc + 1 : acc), 0);
      if (newCompletedCount === TASKS.length && !showCelebration) {
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 3000);
      }

      return {
        ...prev,
        [selectedDate]: updatedDayData
      };
    });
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

  // Generate 14-day trend graph data centered around selectedDate
  const trendGraphData = useMemo(() => {
    const [y, m, d] = selectedDate.split('-').map(Number);
    const result = [];
    
    // Generate 14 consecutive days (7 before, current, 6 after)
    for (let offset = -7; offset <= 6; offset++) {
      const dateObj = new Date(y, m - 1, d + offset);
      const dateKey = formatDateStr(dateObj);
      if (dateKey >= WINTER_ARC_START && dateKey <= WINTER_ARC_END) {
        const dayLog = logs[dateKey] || {};
        const count = TASKS.reduce((acc, t) => (dayLog[t.id] ? acc + 1 : acc), 0);
        const percent = Math.round((count / TASKS.length) * 100);
        result.push({
          dateKey,
          label: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          shortDay: dateObj.toLocaleDateString('en-US', { weekday: 'narrow' }),
          count,
          percent,
          isCurrent: dateKey === selectedDate
        });
      }
    }
    return result;
  }, [selectedDate, logs]);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden pb-20">
      
      {/* Background Animated Particles & Glows */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-950/40 via-slate-950 to-slate-950 pointer-events-none" />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-transparent rounded-full blur-[140px] pointer-events-none" 
      />

      {/* Confetti / 100% Celebration Particle Explosion Overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.5, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-slate-900/95 border-2 border-cyan-400 p-8 rounded-3xl text-center shadow-2xl space-y-4 max-w-sm"
            >
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center mx-auto text-cyan-300 shadow-xl animate-bounce">
                <Trophy className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-serif font-black text-white">DAY COMPLETED! 🔥</h2>
              <p className="text-xs text-cyan-300 font-mono">100% Discipline Achieved! Keep pushing your Winter Arc!</p>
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
          className="bg-slate-900/90 backdrop-blur-xl border-2 border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Shimmer Ambient Glow */}
          <div className="absolute top-0 right-0 w-60 h-60 bg-gradient-to-bl from-cyan-500/20 via-blue-500/10 to-transparent pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            
            {/* Header Title & Subtitle */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
                <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>4-Month Discipline Engine</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight text-white flex items-center gap-3">
                <span>❄️ WINTER ARC</span>
                <span className="text-xs sm:text-sm font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-700/80 px-3 py-1 rounded-xl shadow-inner">
                  2026
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 font-mono">
                1 Sep 2026 – 31 Dec 2026 • 122 Days of Relentless Growth
              </p>
            </div>

            {/* Live Streak & Overall Progress Badge */}
            <div className="flex items-center gap-4 bg-slate-950/90 p-4 rounded-2xl border border-slate-800 shrink-0 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg">
                  <Flame className="w-6 h-6 animate-bounce" style={{ animationDuration: '2s' }} />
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
            </div>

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
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
                style={{ width: `${Math.min(100, Math.max(0, (daysElapsed / totalSeasonDays) * 100))}%` }}
              />
            </div>
          </div>

        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 font-mono text-xs gap-2">
          <div className="flex items-center gap-1 flex-wrap">
            <button
              onClick={() => setActiveTab('daily')}
              className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'daily' 
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Daily Checklist</span>
            </button>

            <button
              onClick={() => setActiveTab('chart')}
              className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'chart' 
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Performance Graph</span>
            </button>

            <button
              onClick={() => setActiveTab('calendar')}
              className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'calendar' 
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              <span>122-Day Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab('stats')}
              className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'stats' 
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Badges</span>
            </button>
          </div>

          <button
            onClick={() => {
              if (todayStr >= WINTER_ARC_START && todayStr <= WINTER_ARC_END) {
                setSelectedDate(todayStr);
              } else {
                setSelectedDate(WINTER_ARC_START);
              }
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold transition-all text-xs flex items-center gap-1.5 cursor-pointer border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset To Today</span>
          </button>
        </div>

        {/* TAB 1: DAILY CHECKLIST */}
        {activeTab === 'daily' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Interactive Date Navigation Bar */}
            <div className="flex items-center justify-between bg-slate-900 p-4 rounded-2xl border-2 border-slate-800 shadow-xl">
              <button
                onClick={() => changeDateByDays(-1)}
                disabled={selectedDate <= WINTER_ARC_START}
                className={`p-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 text-xs font-mono font-bold ${
                  selectedDate <= WINTER_ARC_START 
                    ? 'opacity-40 cursor-not-allowed bg-slate-950 text-slate-600' 
                    : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                <span className="hidden sm:inline">Prev Day</span>
              </button>

              <div className="text-center">
                <span className="text-base sm:text-xl font-serif font-black text-white block">
                  {new Date(selectedDate.replace(/-/g, '/')).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="text-xs font-mono text-cyan-400 font-bold">
                  {selectedDate === todayStr ? '📍 TODAY (ACTIVE)' : `Date Selected: ${selectedDate}`}
                </span>
              </div>

              <button
                onClick={() => changeDateByDays(1)}
                disabled={selectedDate >= WINTER_ARC_END}
                className={`p-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 text-xs font-mono font-bold ${
                  selectedDate >= WINTER_ARC_END 
                    ? 'opacity-40 cursor-not-allowed bg-slate-950 text-slate-600' 
                    : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700'
                }`}
              >
                <span className="hidden sm:inline">Next Day</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Animated Circular Progress Gauge */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/50 border-2 border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-mono text-slate-400 block font-bold uppercase tracking-wider">Daily Discipline Completion</span>
                <div className="flex items-baseline justify-center sm:justify-start gap-2">
                  <span className="text-4xl font-black text-white font-serif">{completedCountForDay} / {TASKS.length}</span>
                  <span className="text-base font-mono text-cyan-400 font-bold">({dailyProgressPercent}%)</span>
                </div>
                <p className="text-xs text-slate-400 max-w-sm">
                  {dailyProgressPercent === 100 
                    ? '🎉 Perfect 100%! Day completed & logged to your Winter Arc streak!'
                    : 'Check off your 5 core daily tasks to complete the day.'}
                </p>
              </div>

              {/* Circular Gauge SVG */}
              <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="38"
                    stroke="#1e293b"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="38"
                    stroke="#06b6d4"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 38}
                    strokeDashoffset={(2 * Math.PI * 38) * (1 - dailyProgressPercent / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <span className="absolute font-mono font-black text-sm text-cyan-300">
                  {dailyProgressPercent}%
                </span>
              </div>
            </div>

            {/* Interactive Tasks Checklist Cards */}
            <div className="space-y-3">
              {TASKS.map((task) => {
                const IconComponent = task.icon;
                const isChecked = !!selectedDayLog[task.id];

                return (
                  <motion.div
                    key={task.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => toggleTask(task.id)}
                    className={`p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isChecked 
                        ? 'bg-slate-900/90 border-cyan-400/80 shadow-lg shadow-cyan-500/15' 
                        : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Interactive Checkbox */}
                      <button className="shrink-0 transition-transform active:scale-90 cursor-pointer">
                        {isChecked ? (
                          <div className="w-8 h-8 rounded-xl bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-400/30 font-bold">
                            <Check className="w-5 h-5 stroke-[3]" />
                          </div>
                        ) : (
                          <Circle className="w-8 h-8 text-slate-600 hover:text-slate-400" />
                        )}
                      </button>

                      {/* Icon */}
                      <div className={`p-3 rounded-xl ${task.bgColor} border shrink-0`}>
                        <IconComponent className={`w-6 h-6 ${task.color}`} />
                      </div>

                      {/* Task Description */}
                      <div>
                        <h3 className={`text-base font-bold transition-colors ${isChecked ? 'line-through text-slate-400' : 'text-white'}`}>
                          {task.title}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-400 block">{task.category}</span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="shrink-0">
                      <span className={`text-xs font-mono px-3 py-1 rounded-full font-bold border ${
                        isChecked 
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-700' 
                          : 'bg-slate-950 text-slate-500 border-slate-800'
                      }`}>
                        {isChecked ? 'DONE ✓' : 'PENDING'}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* TAB 2: GRAPH / PERFORMANCE TREND CHART */}
        {activeTab === 'chart' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/90 p-6 sm:p-8 rounded-3xl border-2 border-slate-800 space-y-6 shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-serif font-black text-2xl text-white flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-cyan-400" />
                  <span>Consistency & Performance Graph</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  14-Day Rolling Completion Trend centered on {selectedDate}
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
                    title={`${item.label}: ${item.count}/5 Tasks (${item.percent}%)`}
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
                        transition={{ duration: 0.5 }}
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
                      <span className={`text-[10px] font-mono block ${item.isCurrent ? 'text-cyan-400 font-bold' : 'text-slate-400'}`}>
                        {item.shortDay}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500 block truncate max-w-[32px]">
                        {item.label.split(' ')[1]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart Legend Summary */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono">
                <span className="text-slate-400">
                  Click any bar above to switch your active checklist date!
                </span>
                <span className="text-cyan-400 font-bold">
                  Selected Date: {selectedDate}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: SEASON MATRIX / CALENDAR */}
        {activeTab === 'calendar' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/90 p-6 rounded-3xl border-2 border-slate-800 space-y-6 shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-serif font-black text-xl text-white">Winter Arc 122-Day Grid</h3>
                <p className="text-xs text-slate-400 font-mono">Sep 1 to Dec 31, 2026 • Full Season Consistency Matrix</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  <span className="w-3 h-3 rounded-sm bg-cyan-400 block" /> 100% Perfect
                </span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-3 h-3 rounded-sm bg-slate-800 block" /> Partial / Missed
                </span>
              </div>
            </div>

            {/* Matrix Grid */}
            <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-2 max-h-[420px] overflow-y-auto pr-2">
              {stats.dateList.map((dateKey, index) => {
                const dayLog = logs[dateKey] || {};
                const cCount = TASKS.reduce((acc, t) => (dayLog[t.id] ? acc + 1 : acc), 0);
                const isPerfect = cCount === TASKS.length;
                const isSelected = dateKey === selectedDate;

                return (
                  <button
                    key={dateKey}
                    onClick={() => {
                      setSelectedDate(dateKey);
                      setActiveTab('daily');
                    }}
                    title={`Day ${index + 1}: ${dateKey} (${cCount}/5 Completed)`}
                    className={`h-12 rounded-xl p-1 font-mono text-[10px] flex flex-col items-center justify-center transition-all cursor-pointer border ${
                      isSelected ? 'ring-2 ring-white scale-105 z-10' : ''
                    } ${
                      isPerfect 
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md shadow-cyan-500/20' 
                        : cCount > 0 
                          ? 'bg-slate-800 text-cyan-300 border-slate-700' 
                          : 'bg-slate-950 text-slate-600 border-slate-800'
                    }`}
                  >
                    <span>D{index + 1}</span>
                    <span className="text-[9px] opacity-80">{cCount}/5</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* TAB 4: STATS & BADGES */}
        {activeTab === 'stats' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="p-6 rounded-3xl bg-slate-900 border-2 border-slate-800 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <Flame className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Longest Streak</span>
              <span className="text-3xl font-black text-white font-serif">{stats.maxStreak} Days</span>
              <p className="text-xs text-slate-400">Highest consecutive 100% completion streak achieved during Winter Arc.</p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border-2 border-slate-800 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Perfect Days</span>
              <span className="text-3xl font-black text-cyan-400 font-serif">{stats.perfectDaysCount} Days</span>
              <p className="text-xs text-slate-400">Days where all 5 discipline tasks were checked off completely.</p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border-2 border-slate-800 space-y-3 sm:col-span-2 shadow-xl">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Total Tasks Mastered</span>
              <span className="text-3xl font-black text-white font-serif">{stats.totalCompletedTasks} Completed Reps</span>
              <p className="text-xs text-slate-400">Total individual habits logged across Hydration, Clean Nutrition, DSA, Code Practice, and Sleep.</p>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
