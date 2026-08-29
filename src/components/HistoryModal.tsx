import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Trash2, X, CheckCircle2, Calendar, Clock } from 'lucide-react';
import { TasbeehSession } from '../types';
import { ConfirmDialog } from './ConfirmDialog';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: TasbeehSession[];
  onDeleteSession: (id: string) => void;
  onClearAllHistory: () => void;
  theme: 'dark' | 'light';
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onDeleteSession,
  onClearAllHistory,
  theme,
}) => {
  const isDark = theme === 'dark';
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Group history sessions by Today, Yesterday, Older
  const todayStr = new Date().toISOString().split('T')[0];
  const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  const grouped = history.reduce(
    (acc, session) => {
      if (session.dateStr === todayStr) {
        acc.today.push(session);
      } else if (session.dateStr === yesterdayStr) {
        acc.yesterday.push(session);
      } else {
        acc.older.push(session);
      }
      return acc;
    },
    { today: [] as TasbeehSession[], yesterday: [] as TasbeehSession[], older: [] as TasbeehSession[] }
  );

  const totalRecitations = history.reduce((sum, s) => sum + s.count, 0);

  return (
    <>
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
              className={`relative w-full max-w-xl max-h-[85vh] rounded-3xl border flex flex-col overflow-hidden z-10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] ${
                isDark
                  ? 'bg-[#091522] text-white border-amber-500/30'
                  : 'bg-[#FBF9F4] text-slate-900 border-amber-300'
              }`}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-amber-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <History size={18} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">
                      Session History
                    </h3>
                    <p className="text-xs text-slate-400">
                      {history.length} saved sessions • {totalRecitations} total count
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {history.length > 0 && (
                    <button
                      onClick={() => setShowClearConfirm(true)}
                      className="p-2 rounded-xl text-rose-400 hover:bg-rose-950/40 border border-rose-500/20 transition-all cursor-pointer"
                      title="Clear all history"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Sessions List */}
              <div className="p-4 md:p-6 overflow-y-auto flex-1 space-y-5">
                {history.length === 0 ? (
                  <div className="py-16 text-center text-slate-400">
                    <History size={40} className="mx-auto mb-2 opacity-30 text-amber-400" />
                    <p className="text-base font-semibold text-slate-300">No sessions recorded yet</p>
                    <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                      Whenever you perform dhikr and click &quot;Save Session&quot;, your record will appear here.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Today */}
                    {grouped.today.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2.5">
                          <Calendar size={14} className="text-amber-400" />
                          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                            Today
                          </h4>
                          <span className="text-[11px] text-slate-500">
                            ({grouped.today.length})
                          </span>
                        </div>
                        <div className="space-y-2.5">
                          {grouped.today.map((item) => renderSessionCard(item, onDeleteSession, isDark))}
                        </div>
                      </div>
                    )}

                    {/* Yesterday */}
                    {grouped.yesterday.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2.5">
                          <Calendar size={14} className="text-amber-400" />
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Yesterday
                          </h4>
                          <span className="text-[11px] text-slate-500">
                            ({grouped.yesterday.length})
                          </span>
                        </div>
                        <div className="space-y-2.5">
                          {grouped.yesterday.map((item) => renderSessionCard(item, onDeleteSession, isDark))}
                        </div>
                      </div>
                    )}

                    {/* Older */}
                    {grouped.older.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-2.5">
                          <Calendar size={14} className="text-slate-500" />
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Previous Days
                          </h4>
                          <span className="text-[11px] text-slate-500">
                            ({grouped.older.length})
                          </span>
                        </div>
                        <div className="space-y-2.5">
                          {grouped.older.map((item) => renderSessionCard(item, onDeleteSession, isDark))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={showClearConfirm}
        title="Clear All History?"
        message="Are you sure you want to delete all saved tasbeeh sessions? This action cannot be undone."
        confirmText="Clear History"
        danger
        onConfirm={() => {
          onClearAllHistory();
          setShowClearConfirm(false);
        }}
        onCancel={() => setShowClearConfirm(false)}
      />
    </>
  );
};

function renderSessionCard(
  session: TasbeehSession,
  onDelete: (id: string) => void,
  isDark: boolean
) {
  const percent = Math.min(100, Math.round((session.count / session.target) * 100));

  return (
    <div
      key={session.id}
      className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
        isDark
          ? 'bg-[#0b1b2a]/70 border-slate-800 hover:border-amber-500/30'
          : 'bg-white border-slate-200 hover:border-amber-300 shadow-sm'
      }`}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className="font-arabic text-xl text-amber-300 font-bold truncate">
            {session.arabic}
          </span>
          <span className="text-xs font-semibold text-slate-200 truncate">
            {session.dhikrName}
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-2 w-full h-1.5 rounded-full bg-slate-800 overflow-hidden flex">
          <div
            className={`h-full rounded-full ${
              session.completed
                ? 'bg-gradient-to-r from-amber-400 to-yellow-300'
                : 'bg-amber-500'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="flex items-center gap-3 mt-1.5 text-[11px] text-slate-400">
          <div className="flex items-center gap-1 font-mono text-amber-300/90 font-medium">
            <span>
              {session.count} / {session.target}
            </span>
            <span>({percent}%)</span>
          </div>

          <div className="flex items-center gap-1 text-slate-500">
            <Clock size={11} />
            <span>{session.timeStr}</span>
          </div>

          {session.completed && (
            <div className="flex items-center gap-1 text-emerald-400 font-medium">
              <CheckCircle2 size={12} />
              <span>Completed</span>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => onDelete(session.id)}
        className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800/60 transition-colors"
        title="Delete session"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
