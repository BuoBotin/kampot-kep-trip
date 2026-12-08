import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TRIP_META } from '../data/tripData';
import { EASE_OUT } from '../lib/motion';

function computeCountdown(nowMs, startMs, endMs) {
  if (nowMs < startMs) {
    const diff = Math.max(0, startMs - nowMs);
    return {
      phase: 'upcoming',
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }
  if (nowMs <= endMs) return { phase: 'live' };
  return { phase: 'completed' };
}

const TICK_SPRING = {
  type: 'spring',
  stiffness: 460,
  damping: 24,
};

function CountdownTile({ label, value, isSeconds = false }) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div
      className={`relative glass-tile min-w-0 rounded-[18px] sm:rounded-[22px] py-3 sm:py-5 px-1 sm:px-2 text-center ${
        isSeconds
          ? 'ring-1 ring-coastal/40 dark:ring-sky-400/45 bg-white/80 dark:bg-sky-400/12'
          : ''
      }`}
    >
      {isSeconds && (
        <motion.span
          key={`pulse-${formatted}`}
          aria-hidden="true"
          initial={{ opacity: 0.5, scale: 0.96 }}
          animate={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="pointer-events-none absolute inset-0 rounded-[18px] sm:rounded-[22px] ring-2 ring-coastal/50 dark:ring-sky-400/55"
        />
      )}
      <div className="relative h-8 sm:h-12 lg:h-14 xl:h-[60px] overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 14, opacity: 0, scale: 0.84 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -14, opacity: 0, scale: 0.84 }}
            transition={TICK_SPRING}
            className={`block font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl xl:text-[54px] tabular-nums leading-none ${
              isSeconds
                ? 'text-coastal dark:text-sky-300'
                : 'text-slate-900 dark:text-white'
            }`}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm font-semibold text-slate-600 dark:text-slate-300 truncate">
        {label}
      </div>
    </div>
  );
}

export default function HeroDashboard() {
  const startMs = new Date(TRIP_META.startTimeISO).getTime();
  const endMs = new Date(TRIP_META.endTimeISO).getTime();
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(Date.now(), startMs, endMs)
  );

  useEffect(() => {
    const timer = setInterval(
      () => setCountdown(computeCountdown(Date.now(), startMs, endMs)),
      1000
    );
    return () => clearInterval(timer);
  }, [startMs, endMs]);

  return (
    <section id="overview" className="pt-5 sm:pt-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="glass-hero rounded-[28px] sm:rounded-[32px] px-4 py-6 sm:p-10 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0, ease: EASE_OUT }}
            className="lg:col-span-6 min-w-0"
          >
            <p className="text-xs sm:text-sm font-semibold text-coastal dark:text-sky-300">
              {TRIP_META.routeTag}
            </p>
            <h1 className="mt-2.5 sm:mt-3 font-muol font-bold text-[1.45rem] sm:text-3xl lg:text-[34px] xl:text-[38px] leading-[1.55] sm:leading-[1.6] text-balance text-slate-900 dark:text-slate-50">
              {TRIP_META.titleMain}{' '}
              <span className="whitespace-nowrap">{TRIP_META.titleGroup}</span>
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed text-balance lg:whitespace-nowrap">
              {TRIP_META.subtitle}
            </p>
          </motion.div>

          {/* Enlarged, Lively Countdown Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE_OUT }}
            className="lg:col-span-6 min-w-0"
          >
            <div className="countdown-panel rounded-[22px] sm:rounded-[26px] border bg-white/55 dark:bg-slate-900/50 p-3.5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-3.5 sm:mb-4">
                <div className="inline-flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500" />
                  </span>
                  <span className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Countdown
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                  ចេញដំណើរ សៅរ៍ ១២ ធ្នូ · 7:00 AM
                </span>
              </div>

              {countdown.phase === 'upcoming' && (
                <>
                  <div className="grid grid-cols-4 gap-2 sm:gap-3">
                    <CountdownTile label="ថ្ងៃ" value={countdown.days} />
                    <CountdownTile label="ម៉ោង" value={countdown.hours} />
                    <CountdownTile label="នាទី" value={countdown.minutes} />
                    <CountdownTile
                      label="វិនាទី"
                      value={countdown.seconds}
                      isSeconds
                    />
                  </div>
                  <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm text-center text-slate-600 dark:text-slate-300">
                    ជួបជុំនៅស្ថានីយរថភ្លើងភ្នំពេញមុន <strong className="font-semibold text-slate-900 dark:text-white">6:30 AM</strong>
                  </p>
                </>
              )}

              {countdown.phase === 'live' && (
                <div className="glass-tile rounded-[22px] p-6 text-center">
                  <p className="font-muol font-bold text-lg sm:text-xl leading-[1.6] text-slate-900 dark:text-white">
                    {TRIP_META.liveStatusText}
                  </p>
                </div>
              )}

              {countdown.phase === 'completed' && (
                <div className="glass-tile rounded-[22px] p-6 text-center">
                  <p className="font-muol font-bold text-lg sm:text-xl leading-[1.6] text-slate-900 dark:text-white">
                    {TRIP_META.completedStatusText}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* 4-Item Summary Strip (2x2 on mobile, 4-col on md+) */}
        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT }}
          className="glass-well mt-4 sm:mt-5 rounded-[20px] sm:rounded-[22px] overflow-hidden grid grid-cols-2 md:grid-cols-4"
        >
          {TRIP_META.summary.map((item, i) => (
            <div
              key={item}
              className={`px-2.5 sm:px-4 py-3.5 sm:py-4 flex items-center justify-center text-center font-sans font-medium text-[13px] sm:text-sm leading-[1.75] tabular-nums text-slate-900 dark:text-slate-50 border-black/[0.06] dark:border-white/10 ${
                i < 2 ? 'border-b md:border-b-0' : ''
              } ${i % 2 === 1 ? 'border-l' : ''} ${i > 0 ? 'md:border-l' : ''}`}
            >
              {item}
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
