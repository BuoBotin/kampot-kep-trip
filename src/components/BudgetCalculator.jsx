import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DEFAULT_BUDGET_ITEMS, TRIP_META } from '../data/tripData';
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

const STORAGE_KEY = 'kampot_kep_2026_budget_km_v3';

const formatUSD = (val) => `$${Number(val || 0).toFixed(2)}`;
const formatShort = (val) => {
  const n = Number(val) || 0;
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
};
const formatKHR = (usdVal) =>
  `${Math.round(Number(usdVal || 0) * TRIP_META.khrRate).toLocaleString('en-US')} KHR`;

function loadSavedBudget() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.groupSize === 'number' &&
      typeof parsed.targetPerPerson !== 'undefined' &&
      Array.isArray(parsed.items)
    ) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

// 16px on phones so iOS never zooms the page when an input is focused
const inputBaseCls =
  'glass-well rounded-full h-11 sm:h-10 text-base sm:text-sm font-heading font-semibold tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-coastal/40 dark:focus:ring-sky-300/40';

const inputCls = `${inputBaseCls} text-right`;

const stepBtn =
  'glass-tile w-11 h-11 sm:w-10 sm:h-10 rounded-full text-lg leading-none text-slate-800 dark:text-slate-100 flex items-center justify-center shrink-0';

const textBtn =
  'text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors';

export default function BudgetCalculator() {
  const saved = useMemo(() => loadSavedBudget(), []);

  const [groupSize, setGroupSize] = useState(
    saved?.groupSize ?? TRIP_META.defaultGroupSize
  );
  const [targetPerPerson, setTargetPerPerson] = useState(
    saved?.targetPerPerson ?? TRIP_META.defaultTargetPerPerson
  );
  const [items, setItems] = useState(saved?.items ?? DEFAULT_BUDGET_ITEMS);

  const [newLabel, setNewLabel] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newMode, setNewMode] = useState('perPerson');

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ groupSize, targetPerPerson, items })
      );
    } catch {
      // ignore
    }
  }, [groupSize, targetPerPerson, items]);

  const safeGroupSize = Math.min(8, Math.max(1, Number(groupSize) || 1));
  const safeTarget = Math.max(1, Number(targetPerPerson) || 60);

  const metrics = useMemo(() => {
    let grandTotal = 0;
    let totalDepositPaid = 0;

    const rows = items.map((item) => {
      const amt = Math.max(0, Number(item.amount) || 0);
      const rowTotal = item.mode === 'group' ? amt : amt * safeGroupSize;
      const rowPerPerson = item.mode === 'group' ? amt / safeGroupSize : amt;
      const dep = Math.max(0, Number(item.depositPaid) || 0);
      grandTotal += rowTotal;
      totalDepositPaid += dep;
      return { ...item, rowTotal, rowPerPerson, depositPaid: dep };
    });

    const costPerPerson = grandTotal / safeGroupSize;
    const cashNeededTotal = Math.max(0, grandTotal - totalDepositPaid);
    const diffFromTarget = costPerPerson - safeTarget;

    return {
      rows,
      grandTotal,
      costPerPerson,
      totalDepositPaid,
      depositPerPerson: totalDepositPaid / safeGroupSize,
      cashNeededTotal,
      cashNeededPerPerson: cashNeededTotal / safeGroupSize,
      diffFromTarget,
      isOverBudget: diffFromTarget > 0.004,
      progressPct: Math.min(100, Math.max(0, (costPerPerson / safeTarget) * 100)),
    };
  }, [items, safeGroupSize, safeTarget]);

  const handleAmountChange = (id, rawValue) => {
    const parsed = rawValue === '' ? '' : Math.max(0, Number(rawValue));
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, amount: parsed } : item))
    );
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const label = newLabel.trim();
    const amt = Number(newAmount);
    if (!label || Number.isNaN(amt) || amt <= 0) return;
    setItems((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        section: 'trip',
        label,
        mode: newMode,
        amount: amt,
        depositPaid: 0,
        isCustom: true,
      },
    ]);
    setNewLabel('');
    setNewAmount('');
  };

  const handleReset = () => {
    setGroupSize(TRIP_META.defaultGroupSize);
    setTargetPerPerson(TRIP_META.defaultTargetPerPerson);
    setItems(DEFAULT_BUDGET_ITEMS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const bookedRows = metrics.rows.filter((r) => r.section === 'booked');
  const tripRows = metrics.rows.filter((r) => r.section === 'trip');

  const summary = [
    {
      label: 'សរុបរួម',
      value: formatUSD(metrics.grandTotal),
      sub: formatKHR(metrics.grandTotal),
      tone: 'text-slate-900 dark:text-slate-50',
    },
    {
      label: 'ក្នុង ១ នាក់',
      value: formatUSD(metrics.costPerPerson),
      sub: formatKHR(metrics.costPerPerson),
      tone: metrics.isOverBudget
        ? 'text-red-600 dark:text-rose-300'
        : 'text-coastal dark:text-sky-300',
    },
    {
      label: 'កក់មុនរួច',
      value: formatUSD(metrics.totalDepositPaid),
      sub: `${formatUSD(metrics.depositPerPerson)} / នាក់`,
      tone: 'text-emerald-700 dark:text-emerald-300',
    },
    {
      label: 'លុយសុទ្ធបន្ថែម',
      value: formatUSD(metrics.cashNeededPerPerson),
      sub: `${formatKHR(metrics.cashNeededPerPerson)}/នាក់`,
      tone: 'text-amber-700 dark:text-amber-300',
    },
  ];

  const renderRow = (row) => (
    <motion.div
      key={row.id}
      initial={row.isCustom ? { opacity: 0, height: 0, y: -6 } : false}
      animate={{ opacity: 1, height: 'auto', y: 0 }}
      exit={{ opacity: 0, height: 0, y: -4 }}
      transition={{ duration: 0.24, ease: EASE_OUT }}
      className="hairline overflow-hidden"
    >
      <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="min-w-0 sm:flex-1">
          <div className="text-sm font-medium text-slate-900 dark:text-slate-50 leading-snug">
            {row.label}
          </div>
          {row.section === 'booked' && (
            <div className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5 tabular-nums">
              កក់មុន {formatUSD(row.depositPaid)} · នៅខ្វះ{' '}
              {formatUSD(Math.max(0, row.rowTotal - row.depositPaid))}
            </div>
          )}
          {row.isCustom && (
            <motion.button
              type="button"
              whileTap={TAP_SPRING}
              transition={IOS_SPRING}
              onClick={() => setItems((prev) => prev.filter((i) => i.id !== row.id))}
              className="text-xs text-slate-500 hover:text-red-600 mt-0.5"
            >
              លុបចេញ
            </motion.button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400">
                $
              </span>
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="0.1"
                aria-label={row.label}
                value={row.amount}
                onChange={(e) => handleAmountChange(row.id, e.target.value)}
                className={`w-24 pl-7 pr-3 ${inputCls}`}
              />
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
              {row.mode === 'group' ? '/ ក្រុម' : '/ នាក់'}
            </span>
          </div>
          <div className="text-right min-w-[76px] sm:w-24 shrink-0">
            <div className="font-heading font-semibold text-sm text-slate-900 dark:text-slate-50 tabular-nums">
              {formatUSD(row.rowTotal)}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              {formatUSD(row.rowPerPerson)}/នាក់
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div id="budget" className="scroll-mt-24">
      <SectionHeading
        title="Budget"
        subtitle={`គោលដៅ ${formatShort(safeTarget)} ក្នុង ១ នាក់ សម្រាប់ក្រុម ${safeGroupSize} នាក់ (1 USD = 4,000 KHR)។`}
      >
        <motion.button
          type="button"
          whileTap={TAP_SPRING}
          transition={IOS_SPRING}
          onClick={handleReset}
          className={`${textBtn} min-h-[44px] inline-flex items-center`}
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
        {/* Controls (1–8 travelers) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
          <div className="hairline sm:border-b-0 flex items-center justify-between py-3">
            <div>
              <label
                htmlFor="budget-group-size"
                className="text-sm font-medium text-slate-900 dark:text-slate-50 block"
              >
                ចំនួនសមាជិក
              </label>
              <span className="text-xs text-slate-600 dark:text-slate-300">
                កែបាន ១–៨ នាក់
              </span>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={TAP_SPRING}
                transition={IOS_SPRING}
                onClick={() => setGroupSize((g) => Math.max(1, Number(g) - 1))}
                className={stepBtn}
                aria-label="បន្ថយចំនួនសមាជិក"
              >
                −
              </motion.button>
              <input
                id="budget-group-size"
                type="number"
                inputMode="numeric"
                min="1"
                max="8"
                value={groupSize}
                onChange={(e) =>
                  setGroupSize(
                    Math.min(8, Math.max(1, parseInt(e.target.value, 10) || 1))
                  )
                }
                className={`w-14 ${inputBaseCls} text-center px-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
              />
              <motion.button
                type="button"
                whileTap={TAP_SPRING}
                transition={IOS_SPRING}
                onClick={() => setGroupSize((g) => Math.min(8, Number(g) + 1))}
                className={stepBtn}
                aria-label="បន្ថែមចំនួនសមាជិក"
              >
                +
              </motion.button>
            </div>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <label
                htmlFor="budget-target-pp"
                className="text-sm font-medium text-slate-900 dark:text-slate-50 block"
              >
                គោលដៅ / នាក់
              </label>
              <span className="text-xs text-slate-600 dark:text-slate-300">USD</span>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400">
                $
              </span>
              <input
                id="budget-target-pp"
                type="number"
                inputMode="decimal"
                min="1"
                step="1"
                value={targetPerPerson}
                onChange={(e) => setTargetPerPerson(e.target.value)}
                className={`w-28 pl-7 pr-3.5 ${inputCls}`}
              />
            </div>
          </div>
        </div>

        {/* Guardrail */}
        <div className="mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p
              className={`font-heading font-semibold text-sm tabular-nums transition-colors duration-300 ${
                metrics.isOverBudget
                  ? 'text-red-600 dark:text-rose-300'
                  : 'text-emerald-700 dark:text-emerald-300'
              }`}
            >
              {metrics.isOverBudget
                ? `លើសគោលដៅ៖ +${formatUSD(metrics.diffFromTarget)} / នាក់ ⚠️`
                : `ស្ថិតក្នុងគោលដៅ៖ ${formatUSD(metrics.costPerPerson)} / នាក់ ✓`}
            </p>
            <span className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              {formatUSD(metrics.costPerPerson)} / {formatUSD(safeTarget)}
            </span>
          </div>
          <div className="glass-well mt-2.5 h-3.5 rounded-full overflow-hidden p-[2px]">
            <motion.div
              initial={false}
              animate={{ scaleX: metrics.progressPct / 100 }}
              transition={PROGRESS_SPRING}
              style={{ transformOrigin: '0% 50%' }}
              className={`h-full w-full rounded-full transition-colors duration-300 ${
                metrics.isOverBudget
                  ? 'bg-gradient-to-r from-rose-400 to-red-500 shadow-[0_0_14px_rgba(244,63,94,0.6)]'
                  : 'bg-gradient-to-r from-emerald-300 to-emerald-500 shadow-[0_0_14px_rgba(16,185,129,0.6)]'
              }`}
            />
          </div>
        </div>

        {/* 4 Summary Boxes (2x2 on mobile with breathing room, 4-col on sm+) */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {summary.map((c) => (
            <div
              key={c.label}
              className="glass-well rounded-[18px] flex flex-col justify-between px-3 sm:px-3.5 py-3.5 min-w-0"
            >
              <span className="text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                {c.label}
              </span>
              <span
                className={`my-1 font-heading font-bold text-xl sm:text-2xl tabular-nums leading-tight ${c.tone}`}
              >
                {c.value}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 tabular-nums truncate">
                {c.sub}
              </span>
            </div>
          ))}
        </div>

        <h3 className="mt-8 font-muol font-bold text-[15px] leading-[1.6] text-slate-900 dark:text-slate-50">
          បានកក់មុនរួច
        </h3>
        <div>{bookedRows.map(renderRow)}</div>

        <h3 className="mt-8 font-muol font-bold text-[15px] leading-[1.6] text-slate-900 dark:text-slate-50">
          ចំណាយក្នុងដំណើរកម្សាន្ត
        </h3>
        <div>
          <AnimatePresence initial={false}>{tripRows.map(renderRow)}</AnimatePresence>
        </div>

        <form onSubmit={handleAdd} className="mt-5 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="បន្ថែមចំណាយផ្សេងៗ (ឧ. ជិះ Kayak)"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            className="glass-well rounded-full w-full sm:flex-1 min-w-0 h-11 px-4 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-coastal/40 dark:focus:ring-sky-300/40"
          />
          <div className="w-full sm:w-auto flex items-center gap-2">
            <input
              type="number"
              inputMode="decimal"
              min="0.1"
              step="0.1"
              placeholder="$0.00"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              className={`min-w-0 flex-1 sm:flex-none sm:w-24 px-3.5 ${inputCls}`}
            />
            <select
              value={newMode}
              onChange={(e) => setNewMode(e.target.value)}
              aria-label="ប្រភេទចំណាយ"
              className="glass-well rounded-full h-11 sm:h-10 px-2.5 sm:px-3 text-base sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-coastal/40 shrink-0"
            >
              <option value="perPerson">/ នាក់</option>
              <option value="group">/ ក្រុម</option>
            </select>
            <motion.button
              type="submit"
              whileTap={TAP_SPRING}
              transition={IOS_SPRING}
              className="min-h-[44px] h-11 sm:h-10 px-4 sm:px-5 rounded-full text-sm font-heading font-semibold bg-coastal text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] hover:bg-coastal-light transition-colors shrink-0 whitespace-nowrap"
            >
              + បន្ថែម
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
