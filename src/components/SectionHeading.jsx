import React from 'react';
import { motion } from 'framer-motion';
import {
  FADE_UP_INITIAL,
  FADE_UP_VISIBLE,
  FADE_UP_TRANSITION,
  REVEAL_VIEWPORT,
} from '../lib/motion';

export default function SectionHeading({ title, subtitle, children }) {
  return (
    <motion.div
      initial={FADE_UP_INITIAL}
      whileInView={FADE_UP_VISIBLE}
      viewport={REVEAL_VIEWPORT}
      transition={FADE_UP_TRANSITION}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 px-1"
    >
      <div>
        <h2 className="font-muol font-bold text-2xl sm:text-3xl text-slate-900 dark:text-slate-50 leading-[1.5]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </motion.div>
  );
}
