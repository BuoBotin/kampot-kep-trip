import React from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { IOS_SPRING, TAP_SPRING } from '../lib/motion';

const NAV_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'bookings', label: 'Bookings', href: '#bookings' },
  { id: 'itinerary', label: 'The Plan', href: '#itinerary' },
  { id: 'budget', label: 'Budget', href: '#budget' },
  { id: 'checklist', label: 'Checklist', href: '#checklist' },
];

const iconProps = { strokeWidth: 1.6, className: 'w-[18px] h-[18px] shrink-0' };

const navSurfaceCls =
  'bg-[#f4f7f8]/95 dark:bg-[#0b1120]/95 backdrop-blur-md border border-white/85 dark:border-white/14 shadow-[0_10px_36px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.14)]';

export default function Navbar({
  activeSection,
  onSelectSection,
  isDark,
  onToggleTheme,
}) {
  const ThemeIcon = isDark ? Sun : Moon;
  const themeLabel = isDark ? 'Light Mode' : 'Dark Mode';

  return (
    <header className="sticky top-[max(0.5rem,env(safe-area-inset-top))] md:top-3 z-40 px-3 md:px-6">
      {/* Desktop floating pill */}
      <div className={`${navSurfaceCls} hidden md:flex mx-auto max-w-6xl min-h-[60px] py-1.5 pl-6 pr-2.5 rounded-full items-center justify-between gap-4`}>
        <a
          href="#overview"
          onClick={() => onSelectSection?.('overview')}
          className="font-kantumruy flex flex-col justify-center shrink-0"
        >
          <span className="font-bold text-[15px] text-slate-900 dark:text-white block leading-normal">
            កំពត – កែប
          </span>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-normal -mt-0.5">
            ១២–១៣ ធ្នូ ២០២៦
          </span>
        </a>

        <LayoutGroup id="desktop-nav">
          <nav aria-label="Sections" className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  whileTap={TAP_SPRING}
                  transition={IOS_SPRING}
                  onClick={() => onSelectSection?.(link.id)}
                  className={`relative px-3.5 py-2 rounded-full text-sm font-heading font-semibold transition-colors ${
                    isActive
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={IOS_SPRING}
                      className="seg-thumb absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </motion.a>
              );
            })}
          </nav>
        </LayoutGroup>

        <motion.button
          type="button"
          whileTap={TAP_SPRING}
          transition={IOS_SPRING}
          onClick={onToggleTheme}
          aria-label={themeLabel}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-full text-sm font-heading font-medium text-slate-700 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors shrink-0"
        >
          <ThemeIcon {...iconProps} />
          <span className="hidden lg:inline">{themeLabel}</span>
        </motion.button>
      </div>

      {/* Compact single-row Mobile floating pill (px-3 py-2, 44px toggle target) */}
      <div className={`${navSurfaceCls} flex md:hidden px-3 py-2 rounded-full items-center justify-between gap-2`}>
        <a
          href="#overview"
          onClick={() => onSelectSection?.('overview')}
          className="font-kantumruy flex flex-col justify-center pl-1.5 min-w-0"
        >
          <span className="font-bold text-sm text-slate-900 dark:text-white block leading-normal truncate">
            កំពត – កែប
          </span>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 leading-normal -mt-0.5 truncate">
            ១២–១៣ ធ្នូ ២០២៦
          </span>
        </a>
        <motion.button
          type="button"
          whileTap={TAP_SPRING}
          transition={IOS_SPRING}
          onClick={onToggleTheme}
          aria-label={themeLabel}
          className="glass-tile inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-full text-xs font-heading font-semibold text-slate-800 dark:text-slate-100 shrink-0 whitespace-nowrap"
        >
          <ThemeIcon {...iconProps} />
          <span>{themeLabel}</span>
        </motion.button>
      </div>
    </header>
  );
}
