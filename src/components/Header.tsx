import React from 'react';
import { Volume2, VolumeX, Moon, Sun, History, BarChart3, Settings as SettingsIcon } from 'lucide-react';
import { StreakInfo } from '../types';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  streak: StreakInfo;
  onOpenDhikr: () => void;
  onOpenHistory: () => void;
  onOpenStats: () => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  streak,
  onOpenHistory,
  onOpenStats,
  onOpenSettings,
}) => {
  const isDark = theme === 'dark';

  return (
    <header className="relative z-20 w-full max-w-4xl mx-auto px-4 py-3 md:py-4 flex items-center justify-between transition-colors duration-300">
      {/* Brand Identity */}
      <div className="flex items-center gap-2.5">
        <div className="relative w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.35)] p-0.5">
          <div className="w-full h-full rounded-[10px] bg-[#07131d] flex items-center justify-center">
            {/* Islamic Crescent & Star Icon */}
            <span className="text-amber-400 text-lg md:text-xl font-bold select-none">
              ☪
            </span>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="font-display text-lg md:text-xl font-bold tracking-tight text-white dark:text-white">
              <span className="gold-gradient-text">Tasbeeh</span>
            </h1>
            <span className="text-[10px] font-semibold tracking-wider px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/20">
              PRO
            </span>
          </div>
          <p className="text-[11px] text-slate-400 -mt-0.5 hidden sm:block">
            Digital Dhikr & Remembrance
          </p>
        </div>
      </div>

      {/* Center Streak Pill */}
      <button
        onClick={onOpenStats}
        aria-label="View streak statistics"
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer ${
          isDark
            ? 'bg-amber-950/30 hover:bg-amber-900/40 text-amber-300 border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.1)]'
            : 'bg-amber-100 hover:bg-amber-200 text-amber-800 border-amber-300 shadow-sm'
        }`}
      >
        <span className="text-sm">🔥</span>
        <span>{streak.currentStreak} Day Streak</span>
      </button>

      {/* Header Quick Actions */}
      <div className="flex items-center gap-1 md:gap-2">
        {/* Quick Sound Toggle */}
        <button
          id="header-sound-toggle"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Disable audio sound' : 'Enable audio sound'}
          title={soundEnabled ? 'Sound is ON' : 'Sound is OFF'}
          className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
            soundEnabled
              ? isDark
                ? 'bg-amber-500/20 text-amber-400 border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                : 'bg-amber-100 text-amber-700 border-amber-400 shadow-sm'
              : isDark
              ? 'bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-700/60'
              : 'bg-white/80 hover:bg-white text-slate-600 hover:text-slate-900 border-slate-200 shadow-sm'
          }`}
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>

        {/* Theme Toggle */}
        <button
          id="header-theme-toggle"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
          className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
            isDark
              ? 'bg-slate-800/60 hover:bg-slate-800 text-amber-300 border-slate-700/60'
              : 'bg-white/80 hover:bg-white text-slate-700 border-slate-200 shadow-sm'
          }`}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Desktop Quick Nav Icons */}
        <div className="hidden md:flex items-center gap-1.5 pl-1">
          <button
            onClick={onOpenStats}
            title="Today's Progress & Stats"
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-700/60 transition-all cursor-pointer"
          >
            <BarChart3 size={18} />
          </button>
          <button
            onClick={onOpenHistory}
            title="Dhikr History"
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-700/60 transition-all cursor-pointer"
          >
            <History size={18} />
          </button>
          <button
            onClick={onOpenSettings}
            title="Settings"
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-700/60 transition-all cursor-pointer"
          >
            <SettingsIcon size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};
