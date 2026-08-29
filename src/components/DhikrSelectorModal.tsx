import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Check, Trash2, X, Sparkles, BookOpen } from 'lucide-react';
import { DhikrItem } from '../types';

interface DhikrSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  allDhikrs: DhikrItem[];
  selectedDhikrId: string;
  onSelectDhikr: (dhikr: DhikrItem) => void;
  onAddCustomDhikr: (item: DhikrItem) => void;
  onDeleteCustomDhikr: (id: string) => void;
  theme: 'dark' | 'light';
}

export const DhikrSelectorModal: React.FC<DhikrSelectorModalProps> = ({
  isOpen,
  onClose,
  allDhikrs,
  selectedDhikrId,
  onSelectDhikr,
  onAddCustomDhikr,
  onDeleteCustomDhikr,
  theme,
}) => {
  const isDark = theme === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddingCustom, setIsAddingCustom] = useState(false);

  // Custom Dhikr Form State
  const [customName, setCustomName] = useState('');
  const [customArabic, setCustomArabic] = useState('');
  const [customMeaning, setCustomMeaning] = useState('');
  const [customTarget, setCustomTarget] = useState('33');

  const categories = ['All', 'Daily', 'Morning & Evening', 'Forgiveness', 'Praise', 'Salawat', 'Custom'];

  const filteredDhikrs = useMemo(() => {
    return allDhikrs.filter((d) => {
      const matchesSearch =
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.arabic.includes(searchQuery) ||
        d.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.transliteration.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat =
        selectedCategory === 'All'
          ? true
          : selectedCategory === 'Custom'
          ? d.isCustom
          : d.category === selectedCategory;

      return matchesSearch && matchesCat;
    });
  }, [allDhikrs, searchQuery, selectedCategory]);

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newItem: DhikrItem = {
      id: 'custom-' + Date.now(),
      name: customName.trim(),
      arabic: customArabic.trim() || customName.trim(),
      transliteration: customName.trim(),
      meaning: customMeaning.trim() || 'Personal Dhikr / Dua',
      defaultTarget: parseInt(customTarget, 10) || 33,
      category: 'Custom',
      isCustom: true,
    };

    onAddCustomDhikr(newItem);
    setCustomName('');
    setCustomArabic('');
    setCustomMeaning('');
    setCustomTarget('33');
    setIsAddingCustom(false);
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

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 320 }}
            className={`relative w-full max-w-2xl max-h-[85vh] rounded-3xl border flex flex-col overflow-hidden z-10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] ${
              isDark
                ? 'bg-[#091522] text-white border-amber-500/30'
                : 'bg-[#FBF9F4] text-slate-900 border-amber-300'
            }`}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-amber-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg">
                    Select Dhikr
                  </h3>
                  <p className="text-xs text-slate-400">
                    Choose from authentic prescribings or add custom
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsAddingCustom(!isAddingCustom)}
                  className="px-3 py-1.5 rounded-xl bg-linear-to-r from-amber-500 to-yellow-600 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-sm hover:from-amber-400 hover:to-yellow-500 transition-all cursor-pointer"
                >
                  <Plus size={15} />
                  <span>{isAddingCustom ? 'View List' : 'Add Custom'}</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Custom Dhikr Creator Mode */}
            {isAddingCustom ? (
              <form onSubmit={handleCreateCustom} className="p-6 overflow-y-auto space-y-4">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center">
                  <span className="text-xs text-amber-300 font-medium">Live Preview</span>
                  <div className="font-arabic text-2xl text-amber-200 mt-1">
                    {customArabic || 'سُبْحَانَ اللَّهِ'}
                  </div>
                  <div className="text-sm font-semibold text-white mt-1">
                    {customName || 'Dhikr Title'}
                  </div>
                  <div className="text-xs text-slate-400">
                    {customMeaning || 'Translation or intention'} • Target: {customTarget || '33'}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                    Dhikr Title / Transliteration *
                  </label>
                  <input
                    type="text"
                    required
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="e.g. Rabbana Atina Fid-dunya"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                    Arabic Text (Optional)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={customArabic}
                    onChange={(e) => setCustomArabic(e.target.value)}
                    placeholder="رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً"
                    className="w-full font-arabic text-lg px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-amber-200 placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                      Meaning / Dua Purpose
                    </label>
                    <input
                      type="text"
                      value={customMeaning}
                      onChange={(e) => setCustomMeaning(e.target.value)}
                      placeholder="e.g. Seeking goodness in this life & hereafter"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                      Default Target Count
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10000"
                      value={customTarget}
                      onChange={(e) => setCustomTarget(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAddingCustom(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 text-xs font-bold shadow-md cursor-pointer"
                  >
                    Save & Add Dhikr
                  </button>
                </div>
              </form>
            ) : (
              <>
                {/* Search & Category Filter */}
                <div className="p-4 border-b border-amber-500/15 space-y-3">
                  <div className="relative">
                    <Search
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      placeholder="Search dhikr by name, Arabic or meaning..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 rounded-xl text-sm border focus:outline-none transition-all ${
                        isDark
                          ? 'bg-slate-900/80 border-slate-700 text-white placeholder-slate-500 focus:border-amber-400'
                          : 'bg-white border-slate-300 text-slate-800 placeholder-slate-400 focus:border-amber-500'
                      }`}
                    />
                  </div>

                  {/* Horizontal Scroll Categories */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                          selectedCategory === cat
                            ? isDark
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              : 'bg-amber-200 text-amber-900 border border-amber-400'
                            : isDark
                            ? 'text-slate-400 hover:bg-slate-800/60'
                            : 'text-slate-600 hover:bg-slate-200/60'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dhikr Cards Grid */}
                <div className="p-4 overflow-y-auto flex-1 space-y-2.5 max-h-[55vh]">
                  {filteredDhikrs.length === 0 ? (
                    <div className="py-12 text-center text-slate-400">
                      <BookOpen size={36} className="mx-auto mb-2 opacity-40 text-amber-400" />
                      <p className="text-sm">No Dhikr found matching your search.</p>
                    </div>
                  ) : (
                    filteredDhikrs.map((item) => {
                      const isSelected = item.id === selectedDhikrId;

                      return (
                        <div
                          key={item.id}
                          onClick={() => {
                            onSelectDhikr(item);
                            onClose();
                          }}
                          className={`relative p-4 rounded-2xl border transition-all cursor-pointer group ${
                            isSelected
                              ? isDark
                                ? 'bg-amber-950/25 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                                : 'bg-amber-50 border-amber-400 shadow-md'
                              : isDark
                              ? 'bg-[#0b1b2a]/60 hover:bg-[#0e2236] border-slate-800/80 hover:border-amber-500/30'
                              : 'bg-white hover:bg-amber-50/50 border-slate-200 hover:border-amber-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              {/* Arabic Calligraphy Header */}
                              <div className="font-arabic text-2xl md:text-3xl text-amber-300 leading-snug drop-shadow-sm">
                                {item.arabic}
                              </div>

                              {/* Latin Name & Meaning */}
                              <div className="flex items-center gap-2 mt-1">
                                <h4 className="font-display font-semibold text-sm text-white dark:text-white">
                                  {item.name}
                                </h4>
                                {item.category && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                                    {item.category}
                                  </span>
                                )}
                              </div>

                              <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">
                                {item.meaning}
                              </p>

                              {item.virtue && (
                                <p className="text-[11px] text-amber-400/90 mt-1 italic">
                                  ✨ {item.virtue}
                                </p>
                              )}
                            </div>

                            {/* Selection Checkmark & Target pill */}
                            <div className="flex flex-col items-end gap-2 shrink-0">
                              {isSelected && (
                                <div className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-md">
                                  <Check size={14} className="stroke-[3]" />
                                </div>
                              )}
                              <span className="text-[11px] px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono font-medium">
                                Target {item.defaultTarget}
                              </span>

                              {item.isCustom && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onDeleteCustomDhikr(item.id);
                                  }}
                                  className="text-slate-500 hover:text-rose-400 p-1 rounded-md transition-colors"
                                  title="Delete custom dhikr"
                                >
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
