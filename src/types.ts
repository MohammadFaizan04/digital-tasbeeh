export interface DhikrItem {
  id: string;
  name: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  virtue?: string;
  defaultTarget: number;
  category?: 'Daily' | 'Morning & Evening' | 'Forgiveness' | 'Praise' | 'Salawat' | 'Custom';
  isCustom?: boolean;
}

export interface TasbeehSession {
  id: string;
  dhikrId: string;
  dhikrName: string;
  arabic: string;
  count: number;
  target: number;
  completed: boolean;
  timestamp: number; // Date.now()
  dateStr: string; // YYYY-MM-DD
  timeStr: string; // e.g. "8:42 PM"
}

export interface AppSettings {
  soundEnabled: boolean;
  soundType: 'soft_click' | 'wood_bead' | 'crystal_tap';
  hapticEnabled: boolean;
  theme: 'dark' | 'light';
  autoResetOnTarget: boolean;
  keyboardShortcutsEnabled: boolean;
}

export interface StreakInfo {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  dailyHistory: Record<string, number>; // dateStr -> total counts on that day
}
