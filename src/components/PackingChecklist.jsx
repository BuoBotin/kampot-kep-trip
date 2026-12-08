import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DEFAULT_CHECKLIST_ITEMS } from '../data/tripData';
import {
  EASE_OUT,
  FADE_UP_INITIAL,
  FADE_UP_VISIBLE,
  FADE_UP_TRANSITION,
  IOS_SPRING,
  PROGRESS_SPRING,
  REVEAL_VIEWPORT,
  TAP_SPRING,
} from '../lib/motion';
import SectionHeading from './SectionHeading';

const CHECKLIST_STORAGE_KEY = 'kampot_kep_2026_checklist_km_v2';

const buildInitial = () =>
  DEFAULT_CHECKLIST_ITEMS.map((item) => ({
    id: item.id,
    text: item.text,
    checked: item.defaultChecked,
    isCustom: false,
  }));

function loadSaved() {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // ignore
  }
  return null;
}

export default function PackingChecklist() {
  const [items, setItems] = useState(() => loadSaved() ?? buildInitial());
  const [customText, setCustomText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const stats = useMemo(() => {
    const total = items.length;
    const completed = items.filter((i) => i.checked).length;
    return { total, completed, pct: total ? Math.round((completed / total) * 100) : 0 };
  }, [items]);

  const toggle = (id) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
    );

  const handleAdd = (e) => {
    e.preventDefault();
    const text = customText.trim();
    if (!text) return;
    setItems((prev) => [
      ...prev,
      { id: `custom-chk-${Date.now()}`, text, checked: false, isCustom: true },
    ]);
    setCustomText('');
  };

  const handleReset = () => {
    setItems(buildInitial());
    try {
      localStorage.removeItem(CHECKLIST_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div id="checklist" className="scroll-mt-24">
      <SectionHeading
        title="Checklist"
        subtitle={`រួចរាល់ ${stats.completed} ក្នុង ${stats.total} ចំណុច`}
      >
        <motion.button
          type="button"
          whileTap={TAP_SPRING}
          transition={IOS_SPRING}
          onClick={handleReset}
          className="min-h-[44px] inline-flex items-center text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          Reset
        </motion.button>
      </SectionHeading>

      <motion.div
        initial={FADE_UP_INITIAL}
        whileInView={FADE_UP_VISIBLE}
        viewport={REVEAL_VIEWPORT}
        transition={FADE_UP_TRANSITION}
        className="glass-card p-4 sm:p-7"
      >
        <div className="flex items-center gap-3">
          <div className="glass-well flex-1 h-3.5 rounded-full overflow-hidden p-[2px]">
            <motion.div
              initial={false}
              animate={{ scaleX: stats.pct / 100 }}
              transition={PROGRESS_SPRING}
              style={{ transformOrigin: '0% 50%' }}
              className="h-full w-full rounded-full bg-gradient-to-r from-emerald-300 to-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            />
          </div>
          <span className="text-xs font-heading font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {stats.pct}%
          </span>
        </div>

        <ul className="mt-2">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.li
                key={item.id}
                initial={item.isCustom ? { opacity: 0, height: 0, y: -6 } : false}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -4 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className="hairline overflow-hidden"
              >
                <div
                  onClick={() => toggle(item.id)}
                  className="min-h-[44px] flex items-start gap-3 py-3 cursor-pointer select-none"
                >
                  <motion.button
                    type="button"
                    role="checkbox"
                    aria-checked={item.checked}
                    aria-label={item.text}
                    whileTap={TAP_SPRING}
                    transition={IOS_SPRING}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(item.id);
                    }}
                    className={`mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                      item.checked
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
                        : 'border-slate-400/70 dark:border-slate-500 hover:border-emerald-500'
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {item.checked && (
                        <motion.svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="w-3.5 h-3.5 text-white"
                          aria-hidden="true"
                        >
                          <motion.path
                            d="M5 12.5l4.2 4.2L19 7.5"
                            stroke="currentColor"
                            strokeWidth={3}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            exit={{ pathLength: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: EASE_OUT }}
                          />
                        </motion.svg>
                      )}
                    </AnimatePresence>
                  </motion.button>
                  <span
                    className={`flex-1 text-sm leading-relaxed transition-colors duration-200 ${
                      item.checked
                        ? 'text-slate-500 dark:text-slate-400 line-through'
                        : 'text-slate-900 dark:text-slate-50'
                    }`}
                  >
                    {item.text}
                  </span>
                  {item.isCustom && (
                    <motion.button
                      type="button"
                      whileTap={TAP_SPRING}
                      transition={IOS_SPRING}
                      onClick={(e) => {
                        e.stopPropagation();
                        setItems((prev) => prev.filter((i) => i.id !== item.id));
                      }}
                      className="text-xs text-slate-500 hover:text-red-600"
                    >
                      លុប
                    </motion.button>
                  )}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <form onSubmit={handleAdd} className="mt-4 flex items-center gap-2">
          <input
            type="text"
            placeholder="បន្ថែមចំណុចផ្ទាល់ខ្លួន..."
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            className="glass-well rounded-full flex-1 min-w-0 h-11 px-4 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          />
          <motion.button
            type="submit"
            whileTap={TAP_SPRING}
            transition={IOS_SPRING}
            className="min-h-[44px] h-11 px-4 sm:px-5 rounded-full text-sm font-heading font-semibold bg-emerald-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] hover:bg-emerald-500 transition-colors shrink-0 whitespace-nowrap"
          >
            បន្ថែម
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
