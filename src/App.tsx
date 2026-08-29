'use client';

/**
 * Digital Tasbeeh / Dhikr Counter Application
 */

import { useState, useEffect, useCallback } from 'react';
import { AppSettings, DhikrItem, StreakInfo, TasbeehSession } from './types';
import { DEFAULT_DHIKR_LIST } from './data/defaultDhikr';
import { StorageService } from './utils/storage';
import { playTasbeehClick, playCompletionChime } from './utils/audio';
import { triggerHaptic, triggerCompletionHaptic } from './utils/haptics';

import { BackgroundPattern } from './components/BackgroundPattern';
import { Header } from './components/Header';
import { TasbeehCounter } from './components/TasbeehCounter';
import { DhikrSelectorModal } from './components/DhikrSelectorModal';
import { HistoryModal } from './components/HistoryModal';
import { TodayStatsModal } from './components/TodayStatsModal';
import { SettingsModal } from './components/SettingsModal';
import { CompletionModal } from './components/CompletionModal';
import { Toast, ToastMessage } from './components/Toast';
import { ConfirmDialog } from './components/ConfirmDialog';
import { BottomNavigation, ActiveTab } from './components/BottomNavigation';

export default function App() {
  // Keep the first render deterministic for Next.js SSR/hydration.
  // Browser-only persisted state is loaded after mount.
  const [allDhikrs, setAllDhikrs] = useState<DhikrItem[]>(DEFAULT_DHIKR_LIST);
  const [currentDhikrId, setCurrentDhikrId] = useState<string>('subhanallah');
  const [count, setCount] = useState<number>(0);
  const [target, setTarget] = useState<number>(33);
  const [history, setHistory] = useState<TasbeehSession[]>([]);
  const [streak, setStreak] = useState<StreakInfo>({
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: '',
    dailyHistory: {},
  });
  const [settings, setSettings] = useState<AppSettings>({
    soundEnabled: false,
    soundType: 'soft_click',
    hapticEnabled: true,
    theme: 'dark',
    autoResetOnTarget: false,
    keyboardShortcutsEnabled: true,
  });
  const [hydrated, setHydrated] = useState(false);

  // UI state
  const [activeTab, setActiveTab] = useState<ActiveTab>('counter');
  const [isDhikrModalOpen, setIsDhikrModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isCompletionModalOpen, setIsCompletionModalOpen] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  // Hydrate persisted state on the client only. This prevents localStorage
  // from causing server/client markup mismatches in the Next.js App Router.
  useEffect(() => {
    setAllDhikrs(StorageService.getAllDhikrs());
    setCurrentDhikrId(StorageService.getCurrentDhikrId());
    setCount(StorageService.getCurrentCount());
    setTarget(StorageService.getCurrentTarget());
    setHistory(StorageService.getHistory());
    setStreak(StorageService.getStreak());
    setSettings(StorageService.getSettings());
    setHydrated(true);
  }, []);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'info' | 'warning', title: string, description?: string) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Find active Dhikr item
  const currentDhikr = allDhikrs.find((d) => d.id === currentDhikrId) || allDhikrs[0];

  // Theme synchronization with HTML root element
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (settings.theme === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [settings.theme]);

  // Persist count & target changes
  useEffect(() => {
    if (hydrated) StorageService.setCurrentCount(count);
  }, [count, hydrated]);

  useEffect(() => {
    if (hydrated) StorageService.setCurrentTarget(target);
  }, [target, hydrated]);

  useEffect(() => {
    if (hydrated) StorageService.setCurrentDhikrId(currentDhikrId);
  }, [currentDhikrId, hydrated]);

  // Handle Dhikr Increment
  const handleIncrement = useCallback(() => {
    const nextCount = count + 1;
    setCount(nextCount);

    // Audio & Haptic feedback
    if (settings.soundEnabled) {
      playTasbeehClick(settings.soundType);
    }
    if (settings.hapticEnabled) {
      triggerHaptic(12);
    }

    // Update streak activity
    const updatedStreak = StorageService.recordActivity(1);
    setStreak(updatedStreak);

    // Target completion check
    if (nextCount === target) {
      if (settings.soundEnabled) {
        setTimeout(() => playCompletionChime(), 150);
      }
      if (settings.hapticEnabled) {
        triggerCompletionHaptic();
      }
      setIsCompletionModalOpen(true);
    }
  }, [count, target, settings]);

  // Reset Counter
  const handleConfirmReset = () => {
    setCount(0);
    setIsResetConfirmOpen(false);
    addToast('info', 'Counter Reset', 'Tasbeeh counter is set back to 0.');
  };

  // Save Current Session to History
  const handleSaveSession = useCallback(() => {
    if (count === 0) {
      addToast('warning', 'Nothing to save', 'Please count at least 1 dhikr before saving a session.');
      return;
    }

    const saved = StorageService.saveSession({
      dhikrId: currentDhikr.id,
      dhikrName: currentDhikr.name,
      arabic: currentDhikr.arabic,
      count,
      target,
      completed: count >= target,
    });

    setHistory((prev) => [saved, ...prev]);
    addToast(
      'success',
      'Session Saved',
      `Recorded ${count} of ${currentDhikr.name} to your session history.`
    );
  }, [count, target, currentDhikr]);

  // Select new Dhikr
  const handleSelectDhikr = (dhikr: DhikrItem) => {
    setCurrentDhikrId(dhikr.id);
    setTarget(dhikr.defaultTarget);
    setCount(0);
    addToast('info', 'Dhikr Selected', `Switched to ${dhikr.name}`);
  };

  // Quick Select from pill bar
  const handleQuickSelect = (dhikrId: string) => {
    if (dhikrId === currentDhikrId) return;
    const selected = allDhikrs.find((d) => d.id === dhikrId);
    if (selected) {
      setCurrentDhikrId(selected.id);
      setTarget(selected.defaultTarget);
      setCount(0);
    }
  };

  // Add Custom Dhikr
  const handleAddCustomDhikr = (item: DhikrItem) => {
    const updated = StorageService.saveCustomDhikr(item);
    const fullList = [...allDhikrs.filter((d) => !d.isCustom), ...updated];
    setAllDhikrs(fullList);
    setCurrentDhikrId(item.id);
    setTarget(item.defaultTarget);
    setCount(0);
    addToast('success', 'Custom Dhikr Added', `"${item.name}" is now ready for your tasbeeh.`);
  };

  // Delete Custom Dhikr
  const handleDeleteCustomDhikr = (id: string) => {
    const updated = StorageService.deleteCustomDhikr(id);
    const fullList = [...allDhikrs.filter((d) => !d.isCustom), ...updated];
    setAllDhikrs(fullList);
    if (currentDhikrId === id) {
      setCurrentDhikrId('subhanallah');
      setTarget(33);
      setCount(0);
    }
    addToast('info', 'Dhikr Removed', 'Custom dhikr has been deleted.');
  };

  // History operations
  const handleDeleteSession = (id: string) => {
    const updated = StorageService.deleteSession(id);
    setHistory(updated);
    addToast('info', 'Session Removed', 'Session deleted from history.');
  };

  const handleClearAllHistory = () => {
    StorageService.clearAllHistory();
    setHistory([]);
    addToast('info', 'History Cleared', 'All session history has been cleared.');
  };

  // Theme toggle
  const handleToggleTheme = () => {
    const nextTheme: AppSettings['theme'] = settings.theme === 'dark' ? 'light' : 'dark';
    const updated = { ...settings, theme: nextTheme };
    setSettings(updated);
    StorageService.saveSettings(updated);
  };

  // Sound toggle from header
  const handleToggleSound = () => {
    const updated = { ...settings, soundEnabled: !settings.soundEnabled };
    setSettings(updated);
    StorageService.saveSettings(updated);
    if (updated.soundEnabled) {
      playTasbeehClick(updated.soundType);
      addToast('info', 'Sound Enabled', 'Gentle audio click will play per tap.');
    } else {
      addToast('info', 'Sound Muted', 'Audio feedback is disabled.');
    }
  };

  // Update full settings
  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    StorageService.saveSettings(newSettings);
  };

  // Completion modal handlers
  const handleCompletionSaveAndReset = () => {
    handleSaveSession();
    setCount(0);
    setIsCompletionModalOpen(false);
  };

  const handleCompletionSwitchDhikr = () => {
    setIsCompletionModalOpen(false);
    setIsDhikrModalOpen(true);
  };

  // Mobile navigation tab switcher
  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'dhikr') setIsDhikrModalOpen(true);
    if (tab === 'history') setIsHistoryModalOpen(true);
    if (tab === 'stats') setIsStatsModalOpen(true);
    if (tab === 'settings') setIsSettingsModalOpen(true);
  };

  // Global Keyboard Navigation (Space / Enter to count, R to reset, S to save)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!hydrated || !settings.keyboardShortcutsEnabled) return;

      // Ignore if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault(); // Prevent page scroll on space
        handleIncrement();
      } else if (e.key === 'r' || e.key === 'R') {
        setIsResetConfirmOpen(true);
      } else if (e.key === 's' || e.key === 'S') {
        handleSaveSession();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleIncrement, handleSaveSession, hydrated, settings.keyboardShortcutsEnabled]);

  return (
    <div
      className={`min-h-screen relative flex flex-col justify-between font-sans transition-colors duration-500 overflow-x-hidden ${
        settings.theme === 'dark' ? 'bg-[#08131d] text-[#e8edf2]' : 'bg-[#FBF9F4] text-[#1e293b]'
      }`}
    >
      {/* Dynamic Ambient Islamic Pattern Background */}
      <BackgroundPattern theme={settings.theme} />

      {/* App Header */}
      <Header
        theme={settings.theme}
        onToggleTheme={handleToggleTheme}
        soundEnabled={settings.soundEnabled}
        onToggleSound={handleToggleSound}
        streak={streak}
        onOpenDhikr={() => setIsDhikrModalOpen(true)}
        onOpenHistory={() => setIsHistoryModalOpen(true)}
        onOpenStats={() => setIsStatsModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
      />

      {/* Main Counter View */}
      <main className="flex-1 flex flex-col justify-center items-center py-2 md:py-6">
        <TasbeehCounter
          currentDhikr={currentDhikr}
          count={count}
          target={target}
          onIncrement={handleIncrement}
          onRequestReset={() => setIsResetConfirmOpen(true)}
          onSaveSession={handleSaveSession}
          onChangeTarget={setTarget}
          onOpenDhikrSelector={() => setIsDhikrModalOpen(true)}
          onQuickSelectDhikr={handleQuickSelect}
          allDhikrs={allDhikrs}
          streak={streak}
          onOpenStats={() => setIsStatsModalOpen(true)}
          theme={settings.theme}
        />
      </main>

      {/* Mobile Floating Bottom Navigation */}
      <BottomNavigation
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        theme={settings.theme}
      />

      {/* Modals */}
      <DhikrSelectorModal
        isOpen={isDhikrModalOpen}
        onClose={() => {
          setIsDhikrModalOpen(false);
          setActiveTab('counter');
        }}
        allDhikrs={allDhikrs}
        selectedDhikrId={currentDhikr.id}
        onSelectDhikr={handleSelectDhikr}
        onAddCustomDhikr={handleAddCustomDhikr}
        onDeleteCustomDhikr={handleDeleteCustomDhikr}
        theme={settings.theme}
      />

      <HistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => {
          setIsHistoryModalOpen(false);
          setActiveTab('counter');
        }}
        history={history}
        onDeleteSession={handleDeleteSession}
        onClearAllHistory={handleClearAllHistory}
        theme={settings.theme}
      />

      <TodayStatsModal
        isOpen={isStatsModalOpen}
        onClose={() => {
          setIsStatsModalOpen(false);
          setActiveTab('counter');
        }}
        streak={streak}
        history={history}
        todayCount={count}
        theme={settings.theme}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => {
          setIsSettingsModalOpen(false);
          setActiveTab('counter');
        }}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        theme={settings.theme}
        onToggleTheme={handleToggleTheme}
      />

      <CompletionModal
        isOpen={isCompletionModalOpen}
        dhikr={currentDhikr}
        count={count}
        target={target}
        onContinue={() => setIsCompletionModalOpen(false)}
        onSaveAndReset={handleCompletionSaveAndReset}
        onSwitchDhikr={handleCompletionSwitchDhikr}
      />

      <ConfirmDialog
        isOpen={isResetConfirmOpen}
        title="Reset Current Count?"
        message={`Are you sure you want to reset your count for ${currentDhikr.name}? Your count will be set back to 0.`}
        confirmText="Reset Count"
        danger
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetConfirmOpen(false)}
      />

      {/* Floating Toast Notification Bar */}
      <Toast toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
