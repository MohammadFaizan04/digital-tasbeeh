import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Volume2, Vibrate, Moon, Sun, Keyboard, X, Play, Sparkles, Link, CreativeCommons } from 'lucide-react';
import { AppSettings } from '../types';
import { playTasbeehClick } from '../utils/audio';
import { triggerHaptic } from '../utils/haptics';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  theme,
  onToggleTheme,
}) => {
  const isDark = theme === 'dark';

  const handleSoundToggle = () => {
    const updated = { ...settings, soundEnabled: !settings.soundEnabled };
    onUpdateSettings(updated);
    if (updated.soundEnabled) {
      playTasbeehClick(updated.soundType);
    }
  };

  const handleHapticToggle = () => {
    const updated = { ...settings, hapticEnabled: !settings.hapticEnabled };
    onUpdateSettings(updated);
    if (updated.hapticEnabled) {
      triggerHaptic(25);
    }
  };

  const handleSoundTypeChange = (type: 'soft_click' | 'wood_bead' | 'crystal_tap') => {
    const updated = { ...settings, soundType: type };
    onUpdateSettings(updated);
    playTasbeehClick(type);
  };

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

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 320 }}
            className={`relative w-full max-w-lg max-h-[85vh] rounded-3xl border flex flex-col overflow-hidden z-10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] ${
              isDark
                ? 'bg-[#091522] text-white border-amber-500/30'
                : 'bg-[#FBF9F4] text-slate-900 border-amber-300'
            }`}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-amber-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Settings size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg">
                    Preferences &amp; Settings
                  </h3>
                  <p className="text-xs text-slate-400">
                    Customize your tasbeeh sound, haptics &amp; style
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

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Sound Section */}
              <div
                className={`p-4 rounded-2xl border ${
                  isDark ? 'bg-[#0b1c2b]/70 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                      <Volume2 size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Tasbeeh Audio Feedback
                      </h4>
                      <p className="text-xs text-slate-400">
                        Plays a soft acoustic sound on each counter tap
                      </p>
                    </div>
                  </div>

                  {/* Toggle Button */}
                  <button
                    onClick={handleSoundToggle}
                    className={`w-12 h-6.5 rounded-full p-0.5 transition-colors cursor-pointer flex items-center ${
                      settings.soundEnabled
                        ? 'bg-amber-500 justify-end'
                        : 'bg-slate-700 justify-start'
                    }`}
                  >
                    <motion.div
                      layout
                      className="w-5.5 h-5.5 rounded-full bg-white shadow-md"
                    />
                  </button>
                </div>

                {/* Sound Type Selection */}
                {settings.soundEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 pt-4 border-t border-slate-800/80 space-y-2"
                  >
                    <label className="block text-xs font-semibold text-amber-300">
                      Sound Style:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'soft_click', label: 'Digital Click' },
                        { id: 'wood_bead', label: 'Wood Beads' },
                        { id: 'crystal_tap', label: 'Crystal Tap' },
                      ].map((s) => (
                        <button
                          key={s.id}
                          onClick={() =>
                            handleSoundTypeChange(s.id as 'soft_click' | 'wood_bead' | 'crystal_tap')
                          }
                          className={`p-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            settings.soundType === s.id
                              ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-sm'
                              : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:text-white'
                          }`}
                        >
                          <Play size={10} className="fill-current" />
                          <span>{s.label}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Haptic Vibration Section */}
              <div
                className={`p-4 rounded-2xl border ${
                  isDark ? 'bg-[#0b1c2b]/70 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                      <Vibrate size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Haptic Vibration
                      </h4>
                      <p className="text-xs text-slate-400">
                        Vibrates lightly on mobile devices per tap
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleHapticToggle}
                    className={`w-12 h-6.5 rounded-full p-0.5 transition-colors cursor-pointer flex items-center ${
                      settings.hapticEnabled
                        ? 'bg-amber-500 justify-end'
                        : 'bg-slate-700 justify-start'
                    }`}
                  >
                    <motion.div
                      layout
                      className="w-5.5 h-5.5 rounded-full bg-white shadow-md"
                    />
                  </button>
                </div>
              </div>

              {/* Theme Selector */}
              <div
                className={`p-4 rounded-2xl border ${
                  isDark ? 'bg-[#0b1c2b]/70 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                      {isDark ? <Moon size={20} /> : <Sun size={20} />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Appearance</h4>
                      <p className="text-xs text-slate-400">
                        {isDark ? 'Midnight Navy & Gold' : 'Warm Sand & Gold'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={onToggleTheme}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-semibold cursor-pointer transition-all"
                  >
                    {isDark ? 'Dark Mode' : 'Light Mode'}
                  </button>
                </div>
              </div>

              {/* Keyboard Shortcuts */}
              <div
                className={`p-4 rounded-2xl border ${
                  isDark ? 'bg-[#0b1c2b]/70 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 mb-3 text-amber-300">
                  <Keyboard size={16} />
                  <h4 className="text-xs font-bold uppercase tracking-wider">
                    Keyboard Shortcuts
                  </h4>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center justify-between py-1 border-b border-slate-800">
                    <span>Increment Counter</span>
                    <kbd className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300 font-mono text-[11px]">
                      Space / Enter
                    </kbd>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-slate-800">
                    <span>Reset Counter</span>
                    <kbd className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300 font-mono text-[11px]">
                      R
                    </kbd>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span>Save Session</span>
                    <kbd className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300 font-mono text-[11px]">
                      S
                    </kbd>
                  </div>
                </div>
              </div>

              {/* Privacy / Local info */}
              <div className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
                <Sparkles size={13} className="text-amber-500/80" />
                <span>100% Offline &amp; Private — Stored securely in your browser.</span>
              </div>
              <div className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
                
                <CreativeCommons size={13} className="text-amber-500/80" />
                <span> Created by ' Mohammad Faizan '    : </span>
                <a className="text-sky-700 font-bold underline" href="https://m-faizan-portfolio.vercel.app" target="_blank" rel="noopener noreferrer">
                <Link size={13} className="text-amber-500/80 inline  " />
                 <span className="text-sky-700 font-bold underline px-1"> Visit Faizan </span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
