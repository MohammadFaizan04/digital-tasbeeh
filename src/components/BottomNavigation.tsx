import React from 'react';
import { Home, Sparkles, History, BarChart3, Settings } from 'lucide-react';

export type ActiveTab = 'counter' | 'dhikr' | 'history' | 'stats' | 'settings';

interface BottomNavigationProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  theme: 'dark' | 'light';
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab,
  onSelectTab,
  theme,
}) => {
  const isDark = theme === 'dark';

  const navItems = [
    { id: 'counter' as ActiveTab, label: 'Counter', icon: Home },
    { id: 'dhikr' as ActiveTab, label: 'Dhikr', icon: Sparkles },
    { id: 'history' as ActiveTab, label: 'History', icon: History },
    { id: 'stats' as ActiveTab, label: 'Progress', icon: BarChart3 },
    { id: 'settings' as ActiveTab, label: 'Settings', icon: Settings },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-3 left-4 right-4 z-40 md:hidden flex justify-center pointer-events-auto"
    >
      <div
        className={`w-full max-w-md px-2 py-2 rounded-2xl flex items-center justify-around border backdrop-blur-xl transition-all duration-300 shadow-2xl ${
          isDark
            ? 'bg-[#091522]/90 border-amber-500/30 text-slate-300 shadow-[0_10px_35px_rgba(0,0,0,0.7)]'
            : 'bg-white/90 border-amber-300 text-slate-600 shadow-[0_10px_30px_rgba(217,119,6,0.15)]'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              aria-label={item.label}
              className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? isDark
                    ? 'text-amber-300'
                    : 'text-amber-700'
                  : 'hover:text-slate-400 text-slate-400'
              }`}
            >
              {isActive && (
                <div
                  className={`absolute inset-0 rounded-xl transition-all ${
                    isDark
                      ? 'bg-amber-500/15 border border-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                      : 'bg-amber-100 border border-amber-300'
                  }`}
                />
              )}
              <Icon size={18} className="relative z-10" />
              <span className="relative z-10 text-[10px] font-medium mt-0.5 tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
