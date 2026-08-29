import { AppSettings, DhikrItem, StreakInfo, TasbeehSession } from '../types';
import { DEFAULT_DHIKR_LIST } from '../data/defaultDhikr';

const STORAGE_KEYS = {
  CURRENT_DHIKR_ID: 'tasbeeh_current_dhikr_id',
  CURRENT_COUNT: 'tasbeeh_current_count',
  CURRENT_TARGET: 'tasbeeh_current_target',
  CUSTOM_DHIKR: 'tasbeeh_custom_dhikr',
  HISTORY: 'tasbeeh_history',
  SETTINGS: 'tasbeeh_settings',
  STREAK: 'tasbeeh_streak',
};

export const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: false,
  soundType: 'soft_click',
  hapticEnabled: true,
  theme: 'dark',
  autoResetOnTarget: false,
  keyboardShortcutsEnabled: true,
};

export function getTodayDateStr(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getFormattedTime(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Initial realistic sample history so user sees how beautiful the history & stats are right away, but easy to clear!
const SAMPLE_HISTORY: TasbeehSession[] = [
  {
    id: 'sample-1',
    dhikrId: 'subhanallah',
    dhikrName: 'SubhanAllah',
    arabic: 'سُبْحَانَ اللَّهِ',
    count: 33,
    target: 33,
    completed: true,
    timestamp: Date.now() - 3600000 * 2,
    dateStr: getTodayDateStr(),
    timeStr: '07:15 AM',
  },
  {
    id: 'sample-2',
    dhikrId: 'alhamdulillah',
    dhikrName: 'Alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    count: 33,
    target: 33,
    completed: true,
    timestamp: Date.now() - 3600000 * 1.5,
    dateStr: getTodayDateStr(),
    timeStr: '07:20 AM',
  },
  {
    id: 'sample-3',
    dhikrId: 'astaghfirullah',
    dhikrName: 'Astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    count: 100,
    target: 100,
    completed: true,
    timestamp: Date.now() - 86400000,
    dateStr: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    timeStr: '08:45 PM',
  },
];

export const StorageService = {
  getCurrentDhikrId(): string {
    if (typeof window === 'undefined') return 'subhanallah';
    return localStorage.getItem(STORAGE_KEYS.CURRENT_DHIKR_ID) || 'subhanallah';
  },

  setCurrentDhikrId(id: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.CURRENT_DHIKR_ID, id);
  },

  getCurrentCount(): number {
    if (typeof window === 'undefined') return 0;
    const val = localStorage.getItem(STORAGE_KEYS.CURRENT_COUNT);
    return val ? Math.max(0, parseInt(val, 10) || 0) : 0;
  },

  setCurrentCount(count: number): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.CURRENT_COUNT, count.toString());
  },

  getCurrentTarget(): number {
    if (typeof window === 'undefined') return 33;
    const val = localStorage.getItem(STORAGE_KEYS.CURRENT_TARGET);
    return val ? Math.max(1, parseInt(val, 10) || 33) : 33;
  },

  setCurrentTarget(target: number): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.CURRENT_TARGET, target.toString());
  },

  getCustomDhikrs(): DhikrItem[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_DHIKR);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveCustomDhikr(item: DhikrItem): DhikrItem[] {
    const list = this.getCustomDhikrs();
    const existingIndex = list.findIndex((x) => x.id === item.id);
    let updated: DhikrItem[];
    if (existingIndex >= 0) {
      updated = list.map((x) => (x.id === item.id ? item : x));
    } else {
      updated = [item, ...list];
    }
    localStorage.setItem(STORAGE_KEYS.CUSTOM_DHIKR, JSON.stringify(updated));
    return updated;
  },

  deleteCustomDhikr(id: string): DhikrItem[] {
    const list = this.getCustomDhikrs().filter((x) => x.id !== id);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_DHIKR, JSON.stringify(list));
    return list;
  },

  getAllDhikrs(): DhikrItem[] {
    const custom = this.getCustomDhikrs();
    return [...DEFAULT_DHIKR_LIST, ...custom];
  },

  getHistory(): TasbeehSession[] {
    if (typeof window === 'undefined') return SAMPLE_HISTORY;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(SAMPLE_HISTORY));
        return SAMPLE_HISTORY;
      }
      return JSON.parse(data);
    } catch {
      return SAMPLE_HISTORY;
    }
  },

  saveSession(session: Omit<TasbeehSession, 'id' | 'timestamp' | 'dateStr' | 'timeStr'>): TasbeehSession {
    const history = this.getHistory();
    const newSession: TasbeehSession = {
      ...session,
      id: 'session-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      timestamp: Date.now(),
      dateStr: getTodayDateStr(),
      timeStr: getFormattedTime(),
    };
    const updated = [newSession, ...history];
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
    return newSession;
  },

  deleteSession(id: string): TasbeehSession[] {
    const history = this.getHistory().filter((s) => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    return history;
  },

  clearAllHistory(): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify([]));
  },

  getSettings(): AppSettings {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings: AppSettings): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  getStreak(): StreakInfo {
    const today = getTodayDateStr();
    const defaultStreak: StreakInfo = {
      currentStreak: 3,
      longestStreak: 5,
      lastActiveDate: today,
      dailyHistory: {
        [today]: 66,
      },
    };
    if (typeof window === 'undefined') return defaultStreak;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STREAK);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(defaultStreak));
        return defaultStreak;
      }
      return JSON.parse(data);
    } catch {
      return defaultStreak;
    }
  },

  recordActivity(countIncrement: number): StreakInfo {
    if (countIncrement <= 0) return this.getStreak();
    const streak = this.getStreak();
    const today = getTodayDateStr();
    const history = { ...streak.dailyHistory };
    history[today] = (history[today] || 0) + countIncrement;

    let currentStreak = streak.currentStreak;
    let longestStreak = streak.longestStreak;

    if (streak.lastActiveDate !== today) {
      const lastDate = new Date(streak.lastActiveDate);
      const currentDate = new Date(today);
      const diffTime = Math.abs(currentDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        currentStreak += 1;
      } else if (diffDays > 1) {
        currentStreak = 1;
      }
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }
    }

    const updated: StreakInfo = {
      currentStreak,
      longestStreak,
      lastActiveDate: today,
      dailyHistory: history,
    };

    localStorage.setItem(STORAGE_KEYS.STREAK, JSON.stringify(updated));
    return updated;
  },
};
