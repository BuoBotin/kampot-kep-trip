import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ITINERARY_DAYS } from '../data/tripData';
import {
  EASE_OUT,
  FADE_UP_INITIAL,
  FADE_UP_VISIBLE,
  FADE_UP_TRANSITION,
  IOS_SPRING,
  REVEAL_VIEWPORT,
  TAP_SPRING,
} from '../lib/motion';
import SegmentedControl from './SegmentedControl';

function StopCard({
  stop,
  stepNumber,
  dayId,
  isFocused,
  isTipOpen,
  onToggleTip,
  onFocusStop,
  onHoverStop,
  registerCardRef,
}) {
  const isDay1 = dayId === 'day1';
  const accentText = isDay1
    ? 'text-coastal dark:text-sky-300'
    : 'text-pine dark:text-emerald-300';
  const displayStep = stepNumber ?? stop.pinNumber;

  const setArticleRef = useCallback(
    (node) => {
      registerCardRef?.(stop.id, node);
    },
    [registerCardRef, stop.id]
  );

  return (
    <motion.div
      initial={FADE_UP_INITIAL}
      whileInView={FADE_UP_VISIBLE}
      viewport={REVEAL_VIEWPORT}
      transition={FADE_UP_TRANSITION}
    >
      <article
        ref={setArticleRef}
        data-stop-id={stop.id}
        onMouseEnter={() => onHoverStop(stop)}
        onMouseLeave={() => onHoverStop(null)}
        onClick={() => onFocusStop(stop, false)}
        className={`glass-card p-4 sm:p-6 transition-transform duration-200 cursor-pointer active:scale-[0.99] min-w-0 ${
          isFocused
            ? isDay1
              ? 'ring-2 ring-coastal/45 dark:ring-sky-300/50'
              : 'ring-2 ring-pine/45 dark:ring-emerald-300/50'
            : ''
        }`}
      >
        <div className="flex items-center gap-2.5 text-sm">
          <span
            className={`w-6 h-6 rounded-full text-white text-xs font-heading font-bold flex items-center justify-center tabular-nums shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${
              isDay1 ? 'bg-coastal' : 'bg-pine'
            }`}
          >
            {displayStep}
          </span>
          <span className={`font-heading font-semibold tabular-nums ${accentText}`}>
            {stop.time}
          </span>
          <span className="text-slate-400 dark:text-slate-500">·</span>
          <span className="text-slate-600 dark:text-slate-300">{stop.category}</span>
        </div>

        <h3 className="mt-3 font-muol font-bold text-[15px] sm:text-[17px] text-slate-900 dark:text-slate-50 leading-[1.7]">
          {stop.title}
        </h3>
        <p className="mt-1.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
          {stop.description}
        </p>

        {stop.isSunsetAlert && (
          <p className="mt-3 pl-3 border-l-2 border-amber-500 text-sm text-amber-800 dark:text-amber-300 leading-relaxed">
            {stop.sunsetNote}
          </p>
        )}

        {stop.proTip && (
          <div className="mt-3">
            <motion.button
              type="button"
              whileTap={TAP_SPRING}
              transition={IOS_SPRING}
              onClick={(e) => {
                e.stopPropagation();
                onToggleTip(stop.id);
              }}
              aria-expanded={isTipOpen}
              className="bg-transparent border-0 p-0 appearance-none outline-none focus:outline-none focus-visible:underline inline-flex items-center gap-1 min-h-[36px] text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              <span>Pro Tip</span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: isTipOpen ? 180 : 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="inline-block text-xs"
              >
                ▾
              </motion.span>
            </motion.button>
            <AnimatePresence initial={false}>
              {isTipOpen && (
                <motion.div
                  key="tip-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="mt-1.5 pl-3 border-l-2 border-black/10 dark:border-white/15 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {stop.proTip}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
          <motion.button
            type="button"
            whileTap={TAP_SPRING}
            transition={IOS_SPRING}
            onClick={(e) => {
              e.stopPropagation();
              onFocusStop(stop, true);
            }}
            className={`${accentText} bg-transparent border-0 p-0 appearance-none outline-none focus:outline-none focus-visible:underline min-h-[40px] inline-flex items-center hover:underline underline-offset-4`}
          >
            មើលលើ Map (<span className="font-heading tabular-nums">Pin #{stop.pinNumber}</span>)
          </motion.button>
          <motion.a
            href={stop.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={TAP_SPRING}
            transition={IOS_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="min-h-[40px] inline-flex items-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4"
          >
            Google Maps ↗
          </motion.a>
        </div>
      </article>

      {stop.connector && (
        <div className="flex items-stretch gap-3 pl-8 py-1 text-sm text-slate-600 dark:text-slate-300">
          <span className="w-px min-h-[28px] bg-slate-400/60 dark:bg-slate-500/70" />
          <span className="self-center">
            {stop.connector.mode} · {stop.connector.detail}
          </span>
        </div>
      )}
    </motion.div>
  );
}

export default function Timeline({
  activeDay,
  onSelectDay,
  day2Option,
  onSelectDay2Option,
  focusedStopId,
  autoFollow,
  onScrollActiveStop,
  onFocusStop,
  onHoverStop,
}) {
  const [openTips, setOpenTips] = useState({});
  const hoverTimerRef = useRef(null);

  const day1 = ITINERARY_DAYS.day1;
  const day2 = ITINERARY_DAYS.day2;
  const currentAfternoon = day2.afternoonOptions[day2Option];

  // Lookup map for all active stops in the current view
  const activeStopsMap = useMemo(() => {
    const stops =
      activeDay === 'day1'
        ? day1.stops
        : [
            ...day2.morningStops,
            ...currentAfternoon.stops,
            ...day2.closingStops,
          ];
    const map = new Map();
    stops.forEach((s) => map.set(s.id, s));
    return map;
  }, [activeDay, day1.stops, day2.morningStops, currentAfternoon.stops, day2.closingStops]);

  // Refs for scroll-to-focus IntersectionObserver (safe with AnimatePresence mode="wait")
  const cardNodesRef = useRef(new Map());
  const observerRef = useRef(null);
  const autoFollowRef = useRef(autoFollow);
  const onScrollActiveStopRef = useRef(onScrollActiveStop);
  const activeStopsMapRef = useRef(activeStopsMap);
  const hasUserScrolledRef = useRef(false);
  const baselineScrollYRef = useRef(
    typeof window !== 'undefined' ? window.scrollY : 0
  );
  const lastScrolledStopIdRef = useRef(null);

  autoFollowRef.current = autoFollow;
  onScrollActiveStopRef.current = onScrollActiveStop;
  activeStopsMapRef.current = activeStopsMap;

  // Recreate IntersectionObserver cleanly whenever Day 1/Day 2 or Option A/Option B changes
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    // Do not auto-pan before user scrolls so full-route fitBounds stays visible first
    hasUserScrolledRef.current = false;
    baselineScrollYRef.current = window.scrollY;
    lastScrolledStopIdRef.current = null;

    const handleUserScroll = () => {
      if (window.innerWidth < 1024) return;
      if (!hasUserScrolledRef.current && Math.abs(window.scrollY - baselineScrollYRef.current) > 4) {
        hasUserScrolledRef.current = true;
      }
    };
    window.addEventListener('scroll', handleUserScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 1024 || !hasUserScrolledRef.current || !autoFollowRef.current) {
          return;
        }

        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (intersecting.length === 0) return;

        const stopId = intersecting[0].target.getAttribute('data-stop-id');
        if (!stopId || stopId === lastScrolledStopIdRef.current) return;

        const stop = activeStopsMapRef.current.get(stopId);
        if (!stop) return;

        lastScrolledStopIdRef.current = stopId;
        onScrollActiveStopRef.current?.(stop);
      },
      {
        rootMargin: '-38% 0px -42% 0px',
        threshold: 0.2,
      }
    );

    observerRef.current = observer;

    // Observe any already-mounted cards for the active day/option
    cardNodesRef.current.forEach((node, stopId) => {
      if (node && activeStopsMapRef.current.has(stopId)) {
        observer.observe(node);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleUserScroll);
      observer.disconnect();
      observerRef.current = null;
    };
  }, [activeDay, day2Option]);

  // Reset duplicate guard when autoFollow is manually toggled back On
  useEffect(() => {
    if (autoFollow) {
      lastScrolledStopIdRef.current = null;
    }
  }, [autoFollow]);

  // Register/unregister StopCard DOM nodes as AnimatePresence mounts/unmounts them
  const registerCardRef = useCallback((stopId, node) => {
    const prevNode = cardNodesRef.current.get(stopId);
    if (prevNode && prevNode !== node && observerRef.current) {
      observerRef.current.unobserve(prevNode);
    }

    if (node) {
      cardNodesRef.current.set(stopId, node);
      if (observerRef.current && activeStopsMapRef.current.has(stopId)) {
        observerRef.current.observe(node);
      }
    } else {
      cardNodesRef.current.delete(stopId);
    }
  }, []);

  const handleToggleTip = (stopId) =>
    setOpenTips((prev) => ({ ...prev, [stopId]: !prev[stopId] }));

  const handleHover = (stop) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (!stop) {
      onHoverStop(null);
      return;
    }
    hoverTimerRef.current = setTimeout(() => onHoverStop(stop), 60);
  };

  const cardProps = (stop, dayId, stepNumber) => ({
    stop,
    stepNumber,
    dayId,
    isFocused: focusedStopId === stop.id,
    isTipOpen: !!openTips[stop.id],
    onToggleTip: handleToggleTip,
    onFocusStop,
    onHoverStop: handleHover,
    registerCardRef,
  });

  const dayOptions = [
    {
      value: 'day1',
      label: day1.tabLabel,
      sub: day1.tabSubtitle,
      accent: 'text-coastal dark:text-sky-300',
    },
    {
      value: 'day2',
      label: day2.tabLabel,
      sub: day2.tabSubtitle,
      accent: 'text-pine dark:text-emerald-300',
    },
  ];

  const afternoonOptions = ['optionA', 'optionB'].map((key) => ({
    value: key,
    label: day2.afternoonOptions[key].label,
    sub: day2.afternoonOptions[key].tag,
    accent: 'text-pine dark:text-emerald-300',
  }));

  return (
    <div>
      {/* Sticky iOS segmented control under the floating navbar */}
      <div className="sticky top-[calc(4.15rem+env(safe-area-inset-top))] md:top-[76px] z-20 -mx-2 px-2 pt-1 pb-4 scroll-fade">
        <SegmentedControl
          chrome
          layoutId="day-switcher-thumb"
          options={dayOptions}
          value={activeDay}
          onChange={onSelectDay}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <h3 className="mt-2 mb-4 px-1 font-muol font-bold text-lg sm:text-xl text-slate-900 dark:text-slate-50 leading-[1.65]">
            {activeDay === 'day1' ? day1.fullHeading : day2.fullHeading}
          </h3>

          {activeDay === 'day1' && (
            <div>
              {day1.stops.map((stop, idx) => (
                <StopCard key={stop.id} {...cardProps(stop, 'day1', idx + 1)} />
              ))}
            </div>
          )}

          {activeDay === 'day2' && (
            <div>
              {day2.morningStops.map((stop, idx) => (
                <StopCard key={stop.id} {...cardProps(stop, 'day2', idx + 1)} />
              ))}

              {/* Afternoon chooser */}
              <div className="my-3 py-5 border-y border-black/[0.06] dark:border-white/10">
                <p className="px-1 text-sm text-slate-600 dark:text-slate-300">
                  12:00 – 15:10 · ជ្រើសរើសកម្មវិធីរសៀល (Map ប្ដូរតាមភ្លាមៗ)
                </p>
                <SegmentedControl
                  layoutId="day2-option-thumb"
                  className="mt-3"
                  options={afternoonOptions}
                  value={day2Option}
                  onChange={onSelectDay2Option}
                />

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={day2Option}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <p className="mt-3 px-1 text-sm text-slate-700 dark:text-slate-200">
                      {currentAfternoon.subtitle}
                    </p>

                    <div className="mt-4">
                      {currentAfternoon.stops.map((stop, idx) => (
                        <StopCard
                          key={stop.id}
                          {...cardProps(
                            stop,
                            'day2',
                            day2.morningStops.length + idx + 1
                          )}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {day2.closingStops.map((stop, idx) => (
                <StopCard
                  key={stop.id}
                  {...cardProps(
                    stop,
                    'day2',
                    day2.morningStops.length + currentAfternoon.stops.length + idx + 1
                  )}
                />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
