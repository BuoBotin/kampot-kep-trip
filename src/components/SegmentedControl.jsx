import React from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { IOS_SPRING, TAP_SPRING } from '../lib/motion';

/**
 * iOS-style segmented control with a Framer Motion layoutId sliding glass thumb.
 * The thumb uses pure specular surface (no backdrop-blur) so nesting stays 60fps.
 */
export default function SegmentedControl({
  options,
  value,
  onChange,
  layoutId = 'segmented-thumb',
  chrome = false,
  className = '',
}) {
  const n = options.length;

  return (
    <LayoutGroup id={layoutId}>
      <div
        role="tablist"
        className={`relative grid p-1 rounded-full ${
          chrome ? 'glass-chrome' : 'glass-well'
        } ${className}`}
        style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
      >
        {options.map((o) => {
          const selected = o.value === value;
          return (
            <motion.button
              key={o.value}
              type="button"
              role="tab"
              aria-selected={selected}
              whileTap={TAP_SPRING}
              transition={IOS_SPRING}
              onClick={() => onChange(o.value)}
              className="relative min-w-0 min-h-[44px] px-2 sm:px-4 py-1.5 sm:py-2 rounded-full text-center flex flex-col items-center justify-center"
            >
              {selected && (
                <motion.span
                  layoutId={layoutId}
                  transition={IOS_SPRING}
                  className="seg-thumb absolute inset-0 rounded-full"
                />
              )}
              <div className="relative z-10 w-full min-w-0">
                <div
                  className={`font-heading font-semibold text-xs sm:text-sm leading-snug truncate transition-colors duration-200 ${
                    selected
                      ? o.accent || 'text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {o.label}
                </div>
                {o.sub && (
                  <div
                    className={`text-[11px] sm:text-xs leading-snug truncate transition-colors duration-200 ${
                      selected
                        ? 'text-slate-600 dark:text-slate-200'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {o.sub}
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
