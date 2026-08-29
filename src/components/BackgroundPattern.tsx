import React, { useMemo } from 'react';

interface BackgroundPatternProps {
  theme: 'dark' | 'light';
}

export const BackgroundPattern: React.FC<BackgroundPatternProps> = ({ theme }) => {
  // Generate random static particles to avoid re-rendering
  const particles = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${(i * 17 + 7) % 96}%`,
      top: `${(i * 23 + 11) % 94}%`,
      size: `${(i % 3) + 2}px`,
      duration: `${14 + (i % 8) * 3}s`,
      delay: `${(i % 5) * 1.5}s`,
      opacity: (i % 3 === 0 ? 0.4 : 0.25),
    }));
  }, []);

  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Base Gradient Layer */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isDark
            ? 'bg-gradient-to-b from-[#061019] via-[#091825] to-[#040b12]'
            : 'bg-gradient-to-b from-[#FBF9F4] via-[#F4EFE6] to-[#EBE3D3]'
        }`}
      />

      {/* Radial Gold Ambient Glow behind center */}
      <div
        className={`absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[140px] transition-opacity duration-700 pointer-events-none ${
          isDark ? 'bg-amber-500/10' : 'bg-amber-400/15'
        }`}
      />

      {/* Top ambient soft teal/emerald glow for spiritual depth */}
      <div
        className={`absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full blur-[120px] pointer-events-none ${
          isDark ? 'bg-emerald-900/15' : 'bg-emerald-600/5'
        }`}
      />

      {/* Islamic Geometric Star Pattern SVG */}
      <svg
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          isDark ? 'opacity-[0.045]' : 'opacity-[0.06]'
        }`}
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="islamic-grid"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(0)"
          >
            {/* 8-Pointed Star Motif */}
            <path
              d="M40 10 L50 25 L65 25 L55 40 L65 55 L50 55 L40 70 L30 55 L15 55 L25 40 L15 25 L30 25 Z"
              fill="none"
              stroke={isDark ? '#D4A359' : '#8C6828'}
              strokeWidth="0.8"
            />
            {/* Interlacing diamond connectors */}
            <rect
              x="30"
              y="30"
              width="20"
              height="20"
              transform="rotate(45 40 40)"
              fill="none"
              stroke={isDark ? '#E5C07B' : '#B4883C'}
              strokeWidth="0.6"
            />
            <circle
              cx="40"
              cy="40"
              r="6"
              fill="none"
              stroke={isDark ? '#D4A359' : '#8C6828'}
              strokeWidth="0.5"
            />
            {/* Corner intersections */}
            <path
              d="M0 0 L10 10 M80 0 L70 10 M0 80 L10 70 M80 80 L70 70"
              stroke={isDark ? '#D4A359' : '#8C6828'}
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-grid)" />
      </svg>

      {/* Floating gentle golden particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-amber-300"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            boxShadow: `0 0 8px 1px ${isDark ? 'rgba(253, 230, 138, 0.6)' : 'rgba(217, 119, 6, 0.4)'}`,
            animation: `floatParticle ${p.duration} ease-in-out infinite`,
            animationDelay: p.delay,
          }}
        />
      ))}

      <style>{`
        @keyframes floatParticle {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
          }
          50% {
            transform: translateY(-24px) translateX(12px) scale(1.3);
          }
        }
      `}</style>
    </div>
  );
};
