import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  size: number;
}

interface Ripple {
  id: number;
}

interface CounterButtonProps {
  onIncrement: () => void;
  disabled?: boolean;
  theme: 'dark' | 'light';
  currentCount: number;
  targetCount: number;
}

export const CounterButton: React.FC<CounterButtonProps> = ({
  onIncrement,
  disabled = false,
  theme,
  currentCount,
  targetCount,
}) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const isDark = theme === 'dark';

  const handleClick = (e?: React.MouseEvent | React.TouchEvent) => {
    if (disabled) return;

    // Trigger parent increment logic (sound & haptics handled there or here)
    onIncrement();

    // Trigger visual ripple effect
    const rippleId = Date.now();
    setRipples((prev) => [...prev.slice(-3), { id: rippleId }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 700);

    // Spawn 8 mini floating golden particles bursting around the button perimeter
    const newParticles: Particle[] = Array.from({ length: 8 }).map((_, i) => {
      const angle = (i * 45 + Math.random() * 20) * (Math.PI / 180);
      const distance = 80 + Math.random() * 45;
      return {
        id: rippleId + i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        angle,
        distance,
        size: Math.random() * 4 + 3,
      };
    });

    setParticles(newParticles);
    setTimeout(() => {
      setParticles([]);
    }, 600);
  };

  const progressPercent = Math.min(100, Math.round((currentCount / targetCount) * 100));

  return (
    <div className="relative flex items-center justify-center py-4 select-none touch-none">
      {/* Dynamic Golden Ring Halo / Pulse Effect on Tap */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0.85, opacity: 0.8 }}
            animate={{ scale: 1.4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`absolute w-48 h-48 md:w-56 md:h-56 rounded-full border-2 pointer-events-none ${
              isDark ? 'border-amber-400/60 shadow-[0_0_25px_rgba(251,191,36,0.4)]' : 'border-amber-500/70 shadow-[0_0_20px_rgba(217,119,6,0.3)]'
            }`}
          />
        ))}
      </AnimatePresence>

      {/* Floating Gold Sparkle Particles */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            animate={{
              opacity: 0,
              x: p.x,
              y: p.y,
              scale: 0.4,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
            className="absolute rounded-full pointer-events-none bg-gradient-to-tr from-amber-300 to-yellow-100 shadow-[0_0_8px_#fde047]"
            style={{ width: p.size, height: p.size }}
          />
        ))}
      </AnimatePresence>

      {/* Outer Decorative Target Accent Ring (Inspired by the Reference Image) */}
      <div
        className={`absolute w-56 h-56 md:w-64 md:h-64 rounded-full p-[3px] transition-all duration-500 pointer-events-none ${
          isDark
            ? 'bg-gradient-to-tr from-amber-600/40 via-yellow-500/60 to-amber-700/30'
            : 'bg-gradient-to-tr from-amber-400/50 via-yellow-600/60 to-amber-500/40'
        }`}
        style={{
          boxShadow: isDark
            ? '0 0 35px -5px rgba(212, 163, 89, 0.25), inset 0 0 15px rgba(0,0,0,0.5)'
            : '0 0 25px -5px rgba(217, 119, 6, 0.2), inset 0 0 10px rgba(0,0,0,0.1)',
        }}
      >
        {/* Subtle segmented tick dots or Islamic compass accents */}
        <div className="w-full h-full rounded-full border border-amber-400/20 flex items-center justify-center relative">
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" />
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" />
          <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" />
          <div className="absolute right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" />
        </div>
      </div>

      {/* Main Interactive Button with Multi-Tier Metallic & Pearl Casing */}
      <motion.button
        id="main-tasbeeh-button"
        aria-label="Count Dhikr"
        onClick={handleClick}
        disabled={disabled}
        whileTap={{ scale: 0.93 }}
        animate={{ scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 18,
          mass: 0.7,
        }}
        className={`group relative z-10 w-44 h-44 md:w-52 md:h-52 rounded-full cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-amber-400/70 active:outline-none transition-transform duration-75 flex items-center justify-center`}
        style={{
          background: isDark
            ? 'radial-gradient(circle at 35% 30%, #453723 0%, #1c150b 55%, #0d0a06 100%)'
            : 'radial-gradient(circle at 35% 30%, #E8D3A7 0%, #C9A865 60%, #8E6C2D 100%)',
          boxShadow: isDark
            ? '0 18px 38px -10px rgba(0, 0, 0, 0.9), 0 0 25px rgba(245, 158, 11, 0.25), inset 0 2px 4px rgba(255, 235, 175, 0.5), inset 0 -4px 8px rgba(0, 0, 0, 0.8)'
            : '0 14px 28px -6px rgba(139, 92, 246, 0.08), 0 10px 20px -4px rgba(180, 83, 9, 0.3), inset 0 2px 5px rgba(255, 255, 255, 0.8), inset 0 -3px 6px rgba(110, 60, 5, 0.4)',
        }}
      >
        {/* Layer 2: Gold Metallic Bezel Ring */}
        <div
          className={`w-[88%] h-[88%] rounded-full p-[2.5px] flex items-center justify-center ${
            isDark
              ? 'bg-gradient-to-b from-amber-300 via-amber-600 to-amber-900 shadow-inner'
              : 'bg-gradient-to-b from-yellow-100 via-amber-400 to-amber-700 shadow-inner'
          }`}
        >
          {/* Layer 3: Dark Trench Ring */}
          <div
            className={`w-full h-full rounded-full p-[3px] flex items-center justify-center ${
              isDark
                ? 'bg-gradient-to-b from-[#0a121a] to-[#04080d] shadow-[inset_0_4px_8px_rgba(0,0,0,0.9)]'
                : 'bg-gradient-to-b from-[#2d2417] to-[#171109] shadow-[inset_0_4px_8px_rgba(0,0,0,0.6)]'
            }`}
          >
            {/* Layer 4: Central Tactile Pearl / Glass Dome Button */}
            <div
              className={`w-full h-full rounded-full flex flex-col items-center justify-center relative overflow-hidden transition-all duration-150 group-active:brightness-95 ${
                isDark
                  ? 'bg-gradient-to-b from-[#f5f7fa] via-[#dce1e8] to-[#9aa6b5] text-[#0f172a]'
                  : 'bg-gradient-to-b from-[#ffffff] via-[#f1f4f8] to-[#cbd5e1] text-[#0f172a]'
              }`}
              style={{
                boxShadow: isDark
                  ? 'inset 0 4px 6px rgba(255, 255, 255, 0.95), inset 0 -6px 12px rgba(15, 23, 42, 0.7), 0 6px 16px rgba(0, 0, 0, 0.6)'
                  : 'inset 0 4px 7px rgba(255, 255, 255, 1), inset 0 -5px 10px rgba(30, 41, 59, 0.5), 0 6px 14px rgba(0, 0, 0, 0.25)',
              }}
            >
              {/* Gloss highlight arc at top */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-[70%] h-[32%] rounded-full bg-gradient-to-b from-white/90 to-white/0 pointer-events-none" />

              {/* Central Spiritual Icon / Label */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center">
                <span className="font-display text-[13px] md:text-[14px] font-bold tracking-widest uppercase text-slate-800/80 drop-shadow-sm">
                  TAP
                </span>
                <span className="font-sans text-[11px] md:text-[12px] font-semibold tracking-wider text-amber-700/90 -mt-0.5">
                  TASBEEH
                </span>
                
                {/* Subtle Mini Progress Bar or Counter Dot */}
                <div className="mt-1 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_4px_#f59e0b]" />
                  <span className="text-[10px] font-semibold text-slate-600">
                    {progressPercent}%
                  </span>
                </div>
              </div>

              {/* Bottom Subtle Reflection */}
              <div className="absolute bottom-1 w-[50%] h-[15%] rounded-full bg-gradient-to-t from-white/40 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </motion.button>
    </div>
  );
};
