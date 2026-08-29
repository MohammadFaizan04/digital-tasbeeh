import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Flame, Trophy, CheckCircle2, Sparkles, X, Heart } from 'lucide-react';
import { StreakInfo, TasbeehSession } from '../types';

interface TodayStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  streak: StreakInfo;
  history: TasbeehSession[];
  todayCount: number;
  theme: 'dark' | 'light';
}

export const TodayStatsModal: React.FC<TodayStatsModalProps> = ({
  isOpen,
  onClose,
  streak,
  history,
  todayCount,
  theme,
}) => {
  const isDark = theme === 'dark';
  const todayStr = new Date().toISOString().split('T')[0];

  const todaySessions = history.filter((s) => s.dateStr === todayStr);
  const totalCountToday = todaySessions.reduce((acc, s) => acc + s.count, 0) + todayCount;
  const completedTargetsToday = todaySessions.filter((s) => s.completed).length;

  // Most used dhikr calculation
  const dhikrFrequency: Record<string, number> = {};
  history.forEach((s) => {
    dhikrFrequency[s.dhikrName] = (dhikrFrequency[s.dhikrName] || 0) + s.count;
  });

  let mostUsedDhikr = 'SubhanAllah';
  let maxCount = 0;
  Object.entries(dhikrFrequency).forEach(([name, count]) => {
    if (count > maxCount) {
      maxCount = count;
      mostUsedDhikr = name;
    }
  });

  // Last 7 days activity chart data
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dStr = d.toISOString().split('T')[0];
    const count = streak.dailyHistory[dStr] || 0;
    return {
      day: daysOfWeek[d.getDay()],
      dateStr: dStr,
      count,
      isToday: dStr === todayStr,
    };
  });

  const maxWeeklyCount = Math.max(1, ...last7Days.map((d) => d.count));

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 320 }}
            className={`relative w-full max-w-lg max-h-[88vh] rounded-3xl border flex flex-col overflow-hidden z-10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] ${
              isDark
                ? 'bg-[#091522] text-white border-amber-500/30'
                : 'bg-[#FBF9F4] text-slate-900 border-amber-300'
            }`}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-amber-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg">
                    Today&apos;s Dhikr &amp; Progress
                  </h3>
                  <p className="text-xs text-slate-400">
                    Your daily devotion and remembrance summary
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {/* Daily Streak Highlight Banner */}
              <div
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  isDark
                    ? 'bg-linear-to-r from-amber-950/40 to-[#0b1b2a] border-amber-500/30'
                    : 'bg-linear-to-r from-amber-100 to-amber-50 border-amber-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-2xl shadow-inner">
                    🔥
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-amber-300">
                      {streak.currentStreak} Day Streak
                    </h4>
                    <p className="text-xs text-slate-400">
                      Longest: {streak.longestStreak} days • Keep going!
                    </p>
                  </div>
                </div>

                <span className="text-xs px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
                  Consistent
                </span>
              </div>

              {/* 4 Key Metric Mini Cards */}
              <div className="grid grid-cols-2 gap-3">
                {/* Total Count */}
                <div
                  className={`p-4 rounded-2xl border ${
                    isDark
                      ? 'bg-[#0b1c2b]/80 border-slate-800'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs font-semibold">Total Count</span>
                    <Sparkles size={15} className="text-amber-400" />
                  </div>
                  <div className={`font-display text-2xl md:text-3xl font-bold  ${isDark ? 'text-white' : 'text-amber-950'}`}>
                    {totalCountToday}
                  </div>
                  <span className="text-[11px] text-amber-400/80 mt-0.5 block">
                    Recitations today
                  </span>
                </div>

                {/* Sessions */}
                <div
                  className={`p-4 rounded-2xl border ${
                    isDark
                      ? 'bg-[#0b1c2b]/80 border-slate-800'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs font-semibold">Sessions</span>
                    <Flame size={15} className="text-amber-500" />
                  </div>
                  <div className={`font-display text-2xl md:text-3xl font-bold  ${isDark ? 'text-white' : 'text-amber-950'}`}>
                    {todaySessions.length}
                  </div>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">
                    Recorded rounds
                  </span>
                </div>

                {/* Completed Targets */}
                <div
                  className={`p-4 rounded-2xl border ${
                    isDark
                      ? 'bg-[#0b1c2b]/80 border-slate-800'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs font-semibold">Targets Met</span>
                    <CheckCircle2 size={15} className="text-emerald-400" />
                  </div>
                  <div className={`font-display text-2xl md:text-3xl font-bold  ${isDark ? 'text-white' : 'text-amber-950'}`}>
                    {completedTargetsToday}
                  </div>
                  <span className="text-[11px] text-emerald-400/80 mt-0.5 block">
                    Goals accomplished
                  </span>
                </div>

                {/* Most Used Dhikr */}
                <div
                  className={`p-4 rounded-2xl border ${
                    isDark
                      ? 'bg-[#0b1c2b]/80 border-slate-800'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-xs font-semibold">Most Frequent</span>
                    <Trophy size={15} className="text-yellow-400" />
                  </div>
                  <div className={`font-display text-base md:text-lg font-bold  ${isDark ? 'text-amber-300' : 'text-amber-950'} truncate`}>
                    {mostUsedDhikr}
                  </div>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">
                    Favorite dhikr
                  </span>
                </div>
              </div>

              {/* 7-Day Activity Chart */}
              <div
                className={`p-5 rounded-2xl border ${
                  isDark
                    ? 'bg-[#0b1c2b]/60 border-slate-800'
                    : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    7-Day Activity
                  </h4>
                  <span className="text-xs text-slate-400">Past Week</span>
                </div>

                <div className="flex items-end justify-between gap-2 h-28 pt-2">
                  {last7Days.map((item, index) => {
                    const heightPercent = Math.max(8, (item.count / maxWeeklyCount) * 100);
                    return (
                      <div
                        key={index}
                        className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                      >
                        <span className="text-[10px] font-mono text-slate-400">
                          {item.count > 0 ? item.count : '-'}
                        </span>
                        <div className="w-full max-w-[28px] h-20 bg-slate-800/80 rounded-t-lg overflow-hidden flex flex-col justify-end p-0.5">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${heightPercent}%` }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className={`w-full rounded-t-sm ${
                              item.isToday
                                ? 'bg-linear-to-t from-amber-500 to-yellow-300 shadow-[0_0_10px_#f59e0b]'
                                : 'bg-linear-to-t from-slate-600 to-amber-500/60'
                            }`}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-semibold ${
                            item.isToday ? 'text-amber-400 font-bold' : 'text-slate-500'
                          }`}
                        >
                          {item.day}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Spiritual Reflection Quote */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center">
                <Heart size={16} className="mx-auto text-amber-400 mb-1.5" />
                <p className="font-arabic text-lg text-amber-300">
                  أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ
                </p>
                <p className="text-xs text-slate-400 italic mt-1">
                  &quot;Unquestionably, by the remembrance of Allah hearts are assured.&quot; (Surah Ar-Ra&apos;d: 28)
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
