import React from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { IOS_SPRING, TAP_SPRING } from '../lib/motion';

const TABS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'bookings', label: 'Bookings', href: '#bookings' },
  { id: 'itinerary', label: 'The Plan', href: '#itinerary' },
  { id: 'budget', label: 'Budget', href: '#budget' },
  { id: 'checklist', label: 'Checklist', href: '#checklist' },
];

export default function MobileBottomNav({ activeSection, onSelectSection }) {
  return (
    <nav
      aria-label="Quick navigation"
      className="glass-chrome md:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 z-40 p-1 rounded-full"
    >
      <LayoutGroup id="mobile-dock">
        <div className="relative grid grid-cols-5">
          {TABS.map((tab) => {
            const isActive = activeSection === tab.id;
            return (
              <motion.a
                key={tab.id}
                href={tab.href}
                whileTap={TAP_SPRING}
                transition={IOS_SPRING}
                onPointerDown={() => onSelectSection?.(tab.id)}
                onClick={() => onSelectSection?.(tab.id)}
                className={`relative min-h-[44px] px-1 flex items-center justify-center rounded-full text-[11px] leading-none font-heading font-semibold whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'text-coastal dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-dock-pill"
                    transition={IOS_SPRING}
                    className="seg-thumb absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.a>
            );
          })}
        </div>
      </LayoutGroup>
    </nav>
  );
}
