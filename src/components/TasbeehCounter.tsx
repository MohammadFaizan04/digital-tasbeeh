import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, BookmarkCheck, ChevronDown, Minus, Plus, Target, Sparkles, CheckCircle2 } from 'lucide-react';
import { DhikrItem, StreakInfo } from '../types';
import { CounterButton } from './CounterButton';

interface TasbeehCounterProps {
  currentDhikr: DhikrItem;
  count: number;
  target: number;
  onIncrement: () => void;
  onRequestReset: () => void;
  onSaveSession: () => void;
  onChangeTarget: (newTarget: number) => void;
  onOpenDhikrSelector: () => void;
  onQuickSelectDhikr: (dhikrId: string) => void;
  allDhikrs: DhikrItem[];
  streak: StreakInfo;
  onOpenStats: () => void;
  theme: 'dark' | 'light';
}

const TARGET_PRESETS = [33, 99, 100, 300, 500, 1000];

export const TasbeehCounter: React.FC<TasbeehCounterProps> = ({
  currentDhikr,
  count,
  target,
  onIncrement,
  onRequestReset,
  onSaveSession,
  onChangeTarget,
  onOpenDhikrSelector,
  onQuickSelectDhikr,
  allDhikrs,
  streak,
  onOpenStats,
  theme,
}) => {
  const isDark = theme === 'dark';
  const [showCustomTargetInput, setShowCustomTargetInput] = useState(false);
  const [customTargetVal, setCustomTargetVal] = useState(target.toString());

  const progressPercent = Math.min(100, Math.round((count / target) * 100));
  const isTargetMet = count >= target;

  const handleCustomTargetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(customTargetVal, 10);
    if (parsed && parsed > 0) {
      onChangeTarget(parsed);
      setShowCustomTargetInput(false);
    }
  };

  // Get top 4-5 quick dhikr presets for the compact horizontal switcher
  const quickDhikrs = allDhikrs.slice(0, 5);

  return (
    <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center px-4 pb-20 md:pb-8 select-none">
      {/* 1. Quick Dhikr Switcher Horizontal Pills */}
      <div className="w-full flex items-center justify-start sm:justify-start gap-1.5 overflow-x-auto py-1 px-1 mb-3 no-scrollbar">
        {quickDhikrs.map((d) => {
          const isSelected = d.id === currentDhikr.id;
          return (
            <button
              key={d.id}
              onClick={() => onQuickSelectDhikr(d.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1 ${isSelected
                  ? isDark
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                    : 'bg-amber-200 text-amber-900 border border-amber-400 shadow-sm'
                  : isDark
                    ? 'bg-slate-900/60 hover:bg-slate-800 text-slate-400 border border-slate-800'
                    : 'bg-white/80 hover:bg-white text-slate-600 border border-slate-200 shadow-xs'
                }`}
            >
              <span>{d.name}</span>
            </button>
          );
        })}
        <button
          onClick={onOpenDhikrSelector}
          className="px-2.5 py-1.5 rounded-full text-xs font-semibold text-amber-400 hover:text-amber-300 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
        >
          <span>More</span>
          <ChevronDown size={13} />
        </button>
      </div>

      {/* Main Digital Tasbeeh Device Housing / Card (Inspired by the Reference Image) */}
      <div
        className={`w-full rounded-[36px] p-5 md:p-6 transition-all duration-300 border backdrop-blur-md relative overflow-hidden flex flex-col items-center ${isDark
            ? 'bg-linear-to-b from-[#0a1827]/90 via-[#07131f]/95 to-[#040c14] border-amber-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(253,230,138,0.2)]'
            : 'bg-linear-to-b from-[#FFFFFF] via-[#FAF6ED] to-[#F2ECE1] border-amber-300/80 shadow-[0_20px_40px_rgba(217,119,6,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)]'
          }`}
      >
        {/* Subtle top gold frame trim */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-1 rounded-b-full bg-linear-to-r from-transparent via-amber-400 to-transparent" />

        {/* 2. Active Dhikr Calligraphy Banner */}
        <div
          onClick={onOpenDhikrSelector}
          className="w-full text-center py-2 px-3 rounded-2xl group cursor-pointer hover:bg-amber-500/5 transition-all relative"
        >
          {/* Arabic Script Display */}
          <motion.div
            key={currentDhikr.arabic}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="font-arabic text-3xl md:text-4xl lg:text-5xl font-bold text-amber-300 drop-shadow-[0_2px_10px_rgba(245,158,11,0.3)] tracking-wide leading-relaxed"
          >
            {currentDhikr.arabic}
          </motion.div>

          {/* English Transliteration & Meaning */}
          <div className="flex flex-col items-center mt-1">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-sm md:text-base font-bold text-white tracking-wide">
                {currentDhikr.name}
              </span>
              <span className="text-[10px] text-amber-400 group-hover:translate-y-0.5 transition-transform">
                ▼
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 max-w-xs mx-auto line-clamp-1 italic">
              {currentDhikr.meaning}
            </p>
          </div>
        </div>

        {/* 3. Action Control Bar (Reset - Big Digital Counter - Save) Inspired by Reference */}
        <div className="w-full grid grid-cols-3 items-center gap-2 mt-4 px-2">
          {/* Reset Button */}
          <div className="flex justify-start">
            <button
              id="reset-counter-button"
              onClick={onRequestReset}
              aria-label="Reset counter"
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all duration-150 flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer ${isDark
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30'
                }`}
            >
              <RotateCcw size={14} className="stroke-[2.5]" />
              <span>Reset</span>
            </button>
          </div>

          {/* Big Digital Counter Display in Center */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={count}
                  initial={{ opacity: 0.6, scale: 0.88, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.12, y: 4 }}
                  transition={{ type: 'spring', stiffness: 600, damping: 20 }}
                  // className="font-display text-4xl md:text-5xl font-black text-white tracking-tight drop-shadow-[0_0_12px_rgba(255,255,255,0.2)] block text-center"
                  className={`font-display text-4xl md:text-5xl font-black tracking-tight block text-center transition-colors duration-150 ${isDark
                      ? 'text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]'
                      : 'text-amber-950 drop-shadow-[0_0_12px_rgba(217,119,6,0.15)]'
                    }`}
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="text-[11px] font-medium text-slate-400 -mt-0.5">
              of {target}
            </span>
          </div>

          {/* Save Session Button */}
          <div className="flex justify-end">
            <button
              id="save-session-button"
              onClick={onSaveSession}
              aria-label="Save current dhikr session"
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all duration-150 flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer ${isDark
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30'
                }`}
            >
              <BookmarkCheck size={14} className="stroke-[2.5]" />
              <span>Save</span>
            </button>
          </div>
        </div>

        {/* 4. Target Progress Bar / Gauge (Slider Style Inspired by Reference) */}
        <div className="w-full max-w-sm mt-5 px-3">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 mb-1.5">
            <span>Target Progress</span>
            <div className="flex items-center gap-1 font-mono text-amber-400">
              {isTargetMet ? (
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 size={12} /> Target Met!
                </span>
              ) : (
                <span>{progressPercent}%</span>
              )}
            </div>
          </div>

          {/* Smooth Metallic Gauge Track */}
          <div className="relative w-full h-3 rounded-full bg-slate-900 border border-slate-700/80 p-0.5 overflow-hidden shadow-inner">
            <motion.div
              className={`h-full rounded-full transition-all ${isTargetMet
                  ? 'bg-linear-to-r from-emerald-400 via-amber-400 to-yellow-300 shadow-[0_0_10px_#fde047]'
                  : 'bg-linear-to-r from-amber-600 via-amber-400 to-yellow-300 shadow-[0_0_8px_#f59e0b]'
                }`}
              style={{ width: `${progressPercent}%` }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            />
            {/* Slider Knob Indicator */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-amber-500 shadow-md pointer-events-none transition-all"
              style={{
                left: `calc(${progressPercent}% - 8px)`,
                opacity: progressPercent > 0 ? 1 : 0,
              }}
            />
          </div>
        </div>

        {/* 5. Central Digital Tasbeeh Interactive Button */}
        <div className="my-2">
          <CounterButton
            onIncrement={onIncrement}
            theme={theme}
            currentCount={count}
            targetCount={target}
          />
        </div>

        {/* Keyboard hint */}
        <p className="text-[11px] text-slate-500 tracking-wide -mt-1 hidden sm:block">
          Tap button or press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-[10px]">Space</kbd> to count
        </p>

        {/* 6. Target Count Adjuster & Presets */}
        <div className="w-full mt-4 pt-4 border-t border-slate-800/80 flex flex-col items-center">
          <div className="flex items-center justify-between w-full max-w-sm px-2 mb-2.5">
            {/* Stepper Decrement */}
            <button
              onClick={() => onChangeTarget(Math.max(1, target - 1))}
              aria-label="Decrease target"
              className="w-8 h-8 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Minus size={14} />
            </button>

            {/* Target Label & Value */}
            <button
              onClick={() => setShowCustomTargetInput(!showCustomTargetInput)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Target size={13} />
              <span>Target: {target}</span>
              <span className="text-[10px] text-slate-400">(change)</span>
            </button>

            {/* Stepper Increment */}
            <button
              onClick={() => onChangeTarget(target + 1)}
              aria-label="Increase target"
              className="w-8 h-8 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Target Quick Presets Row */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {TARGET_PRESETS.map((t) => (
              <button
                key={t}
                onClick={() => onChangeTarget(t)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${target === t
                    ? 'bg-amber-500 text-slate-950 shadow-sm font-bold scale-105'
                    : isDark
                      ? 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 border border-slate-800'
                      : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
              >
                {t}
              </button>
            ))}
            <button
              onClick={() => setShowCustomTargetInput(true)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-amber-400 hover:bg-amber-500/10 transition-colors cursor-pointer"
            >
              Custom
            </button>
          </div>

          {/* Custom Target Input Dropdown */}
          <AnimatePresence>
            {showCustomTargetInput && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleCustomTargetSubmit}
                className="mt-3 flex items-center gap-2"
              >
                <input
                  type="number"
                  min="1"
                  max="100000"
                  value={customTargetVal}
                  onChange={(e) => setCustomTargetVal(e.target.value)}
                  placeholder="Set custom target"
                  className="w-32 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400 font-mono text-center"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                >
                  Set
                </button>
                <button
                  type="button"
                  onClick={() => setShowCustomTargetInput(false)}
                  className="text-xs text-slate-400 hover:text-white px-2 py-1"
                >
                  Cancel
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 7. Today's Progress Quick Snapshot Mini Card */}
      <div
        onClick={onOpenStats}
        className={`w-full mt-4 p-4 rounded-3xl border flex items-center justify-between transition-all cursor-pointer group ${isDark
            ? 'bg-[#0a1827]/70 hover:bg-[#0d2134] border-slate-800/80 hover:border-amber-500/30'
            : 'bg-white/90 hover:bg-white border-slate-200 hover:border-amber-300 shadow-sm'
          }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
            <Sparkles size={18} />
          </div>
          <div>
            <h4 className={`text-xs font-bold  ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            {/* <h4 className="text-xs font-bold text-slate-200"> */}
              Today&apos;s Dhikr Progress
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {streak.dailyHistory[new Date().toISOString().split('T')[0]] || count} recitations logged today
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-amber-400 group-hover:translate-x-0.5 transition-transform">
            View Stats →
          </span>
        </div>
      </div>
    </div>
  );
};
