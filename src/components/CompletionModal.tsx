import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, BookmarkCheck, ArrowRight } from 'lucide-react';
import { DhikrItem } from '../types';

interface CompletionModalProps {
  isOpen: boolean;
  dhikr: DhikrItem;
  count: number;
  target: number;
  onContinue: () => void;
  onSaveAndReset: () => void;
  onSwitchDhikr: () => void;
}

export const  CompletionModal: React.FC<CompletionModalProps> = ({
  isOpen,
  dhikr,
  count,
  target,
  onContinue,
  onSaveAndReset,
  onSwitchDhikr,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 22, stiffness: 300 }}
            className="relative w-full max-w-md rounded-3xl bg-linear-to-b from-[#0b1c2b] via-[#091522] to-[#050c14] text-white p-6 md:p-8 border border-amber-400/40 shadow-[0_0_50px_rgba(245,158,11,0.25)] text-center overflow-hidden z-10"
          >
            {/* Glowing Accent Orb */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />

            {/* Sacred Crown / Icon */}
            <div className="relative mx-auto w-16 h-16 rounded-2xl bg-linear-to-tr from-amber-500 to-yellow-200 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.4)] mb-4">
              <Sparkles className="w-8 h-8 text-[#091522]" />
            </div>

            {/* Arabic Alhamdulillah Banner */}
            <div className="font-arabic text-3xl md:text-4xl text-amber-300 font-bold mb-1 drop-shadow-md">
              الْحَمْدُ لِلَّهِ
            </div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-white tracking-wide">
              Target Completed!
            </h3>

            <p className="text-sm text-slate-300 mt-2 mb-4 leading-relaxed">
              May Allah accept your dhikr and bestow His blessings and peace upon you.
            </p>

            {/* Dhikr Summary Box */}
            <div className="p-4 rounded-2xl bg-[#06111a]/80 border border-amber-500/20 mb-6 flex flex-col items-center">
              <span className="font-arabic text-xl text-amber-200">{dhikr.arabic}</span>
              <span className="text-sm font-semibold text-slate-200 mt-0.5">{dhikr.name}</span>
              <div className="mt-2 flex items-center gap-2 text-xs text-amber-400 font-mono font-medium">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30">
                  Completed {count} / {target}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2.5">
              <button
                onClick={onSaveAndReset}
                className="w-full py-3 px-4 rounded-xl bg-linear-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-sm shadow-[0_4px_20px_rgba(245,158,11,0.3)] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <BookmarkCheck size={18} />
                <span>Save Session & Reset</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={onContinue}
                  className="py-2.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw size={15} />
                  <span>Continue Counting</span>
                </button>

                <button
                  onClick={onSwitchDhikr}
                  className="py-2.5 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Next Dhikr</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
