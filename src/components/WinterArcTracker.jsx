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
  Award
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
  // Helper to format Date string YYYY-MM-DD
  const formatDateStr = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = useMemo(() => formatDateStr(new Date()), []);
  const [selectedDate, setSelectedDate] = useState(todayStr);

  // Saved Data State: { '2026-09-01': { water: true, junk_food: true, ... } }
  const [logs, setLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('winter_arc_logs_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [activeTab, setActiveTab] = useState('daily'); // 'daily' | 'calendar' | 'stats'

  // Persist logs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('winter_arc_logs_v1', JSON.stringify(logs));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [logs]);

  // Calculate total Winter Arc days (Sep 1 to Dec 31, 2026 = 122 days)
  const totalSeasonDays = 122;

  // Calculate days elapsed from Sep 1, 2026 to today (or current date)
  const daysElapsed = useMemo(() => {
    const start = new Date(WINTER_ARC_START);
    const curr = new Date();
    const diffTime = curr - start;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return Math.min(Math.max(diffDays, 0), totalSeasonDays);
  }, []);

  // Calculate current selected day's tasks
  const selectedDayLog = logs[selectedDate] || {};

  const completedCountForDay = useMemo(() => {
    return TASKS.reduce((acc, t) => (selectedDayLog[t.id] ? acc + 1 : acc), 0);
  }, [selectedDayLog]);

  const dailyProgressPercent = Math.round((completedCountForDay / TASKS.length) * 100);

  // Toggle Task Completion
  const toggleTask = (taskId) => {
    setLogs((prev) => {
      const dayData = prev[selectedDate] || {};
      const updatedDayData = {
        ...dayData,
        [taskId]: !dayData[taskId]
      };
      return {
        ...prev,
        [selectedDate]: updatedDayData
      };
    });
  };

  // Calculate overall statistics
  const stats = useMemo(() => {
    let totalCompletedTasks = 0;
    let perfectDaysCount = 0;
    let currentStreak = 0;
    let maxStreak = 0;
    let streakActive = true;

    // Generate list of all 122 dates in the Winter Arc
    const dateList = [];
    let d = new Date(WINTER_ARC_START);
    const endD = new Date(WINTER_ARC_END);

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

  // Navigate Date
  const changeDateByDays = (offset) => {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() + offset);
    setSelectedDate(formatDateStr(current));
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden pb-16">
      
      {/* Background Ambient Glows */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-cyan-950/30 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-10 right-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 relative z-10 space-y-8">
        
        {/* Top Winter Arc Header Banner */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Shimmer Corner */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-cyan-500/20 via-transparent to-transparent pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Header Title & Subtitle */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>4-Month Discipline Engine</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight text-white flex items-center gap-3">
                <span>❄️ WINTER ARC</span>
                <span className="text-sm font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-700/60 px-3 py-1 rounded-xl">
                  2026
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 font-mono">
                1 Sep 2026 – 31 Dec 2026 • 122 Days of Relentless Growth
              </p>
            </div>

            {/* Live Streak & Overall Progress Badge */}
            <div className="flex items-center gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 shrink-0">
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

            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(6,182,212,0.5)]"
                style={{ width: `${Math.min(100, Math.max(0, (daysElapsed / totalSeasonDays) * 100))}%` }}
              />
            </div>
          </div>

        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center justify-between bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800 font-mono text-xs">
          <div className="flex items-center gap-1">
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
              onClick={() => setActiveTab('calendar')}
              className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'calendar' 
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              <span>Season Matrix</span>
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
              <span>Analytics & Badges</span>
            </button>
          </div>

          <button
            onClick={() => setSelectedDate(todayStr)}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold transition-all text-[11px] flex items-center gap-1.5 cursor-pointer border border-slate-700 hidden sm:flex"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Go To Today</span>
          </button>
        </div>

        {/* TAB 1: DAILY CHECKLIST */}
        {activeTab === 'daily' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Date Navigator Bar */}
            <div className="flex items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <button
                onClick={() => changeDateByDays(-1)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="text-center">
                <span className="text-lg font-serif font-black text-white block">
                  {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="text-[11px] font-mono text-cyan-400">
                  {selectedDate === todayStr ? '📍 TODAY' : `Log Entry: ${selectedDate}`}
                </span>
              </div>

              <button
                onClick={() => changeDateByDays(1)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Daily Completion Score Overview */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-cyan-950/40 border border-cyan-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Daily Goal Progress</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white font-serif">{completedCountForDay} / {TASKS.length}</span>
                  <span className="text-sm font-mono text-cyan-400 font-bold">({dailyProgressPercent}%)</span>
                </div>
              </div>

              {dailyProgressPercent === 100 ? (
                <div className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono font-bold text-xs flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>DAY COMPLETE! 🏆</span>
                </div>
              ) : (
                <div className="w-32 bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5">
                  <div 
                    className="h-full bg-cyan-400 rounded-full transition-all duration-300"
                    style={{ width: `${dailyProgressPercent}%` }}
                  />
                </div>
              )}
            </div>

            {/* Tasks Interactive List */}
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
                    className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isChecked 
                        ? 'bg-slate-900/90 border-cyan-500/60 shadow-lg shadow-cyan-500/10' 
                        : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Interactive Checkbox */}
                      <button className="shrink-0 transition-transform active:scale-90">
                        {isChecked ? (
                          <CheckCircle2 className="w-7 h-7 text-cyan-400 fill-cyan-400/20" />
                        ) : (
                          <Circle className="w-7 h-7 text-slate-600 hover:text-slate-400" />
                        )}
                      </button>

                      {/* Icon */}
                      <div className={`p-3 rounded-xl ${task.bgColor} border shrink-0`}>
                        <IconComponent className={`w-6 h-6 ${task.color}`} />
                      </div>

                      {/* Task Info */}
                      <div>
                        <h3 className={`text-base font-bold transition-colors ${isChecked ? 'line-through text-slate-400' : 'text-white'}`}>
                          {task.title}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-500 block">{task.category}</span>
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

        {/* TAB 2: SEASON MATRIX / CALENDAR */}
        {activeTab === 'calendar' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/90 p-6 rounded-3xl border border-slate-800 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-serif font-black text-xl text-white">Winter Arc 122-Day Grid</h3>
                <p className="text-xs text-slate-400 font-mono">Sep 1 to Dec 31, 2026 • Visual Habit Consistency Matrix</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <span className="w-3 h-3 rounded-sm bg-cyan-400 block" /> 100% Perfect
                </span>
                <span className="flex items-center gap-1.5 text-slate-500">
                  <span className="w-3 h-3 rounded-sm bg-slate-800 block" /> Partial / Missed
                </span>
              </div>
            </div>

            {/* Matrix Grid */}
            <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-12 gap-2 max-h-[420px] overflow-y-auto pr-2">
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
                    className={`h-11 rounded-xl p-1 font-mono text-[10px] flex flex-col items-center justify-center transition-all cursor-pointer border ${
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

        {/* TAB 3: STATS & BADGES */}
        {activeTab === 'stats' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <Flame className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Longest Streak</span>
              <span className="text-3xl font-black text-white font-serif">{stats.maxStreak} Days</span>
              <p className="text-xs text-slate-500">Highest consecutive 100% completion streak achieved during Winter Arc.</p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Perfect Days</span>
              <span className="text-3xl font-black text-cyan-400 font-serif">{stats.perfectDaysCount} Days</span>
              <p className="text-xs text-slate-500">Days where all 5 discipline tasks were checked off completely.</p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3 sm:col-span-2">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono text-slate-400 block font-bold uppercase">Total Tasks Mastered</span>
              <span className="text-3xl font-black text-white font-serif">{stats.totalCompletedTasks} Completed Reps</span>
              <p className="text-xs text-slate-500">Total individual habits logged across Hydration, Clean Nutrition, DSA, Code Practice, and Sleep.</p>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
