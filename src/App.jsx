import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import TechCircuitBg from './components/TechCircuitBg';
import Navbar from './components/Navbar';
import HeroDashboard from './components/HeroDashboard';
import BookingHub from './components/BookingHub';
import Timeline from './components/Timeline';
import RouteMap from './components/RouteMap';
import BudgetCalculator from './components/BudgetCalculator';
import PackingChecklist from './components/PackingChecklist';
import MobileBottomNav from './components/MobileBottomNav';
import SectionHeading from './components/SectionHeading';

const THEME_STORAGE_KEY = 'kampot_kep_2026_theme';

function getInitialDarkTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Ignore storage errors
  }
  return false;
}

export default function App() {
  const [isDark, setIsDark] = useState(getInitialDarkTheme);
  const [activeSection, setActiveSection] = useState('overview');
  const [activeDay, setActiveDay] = useState('day1');
  const [day2Option, setDay2Option] = useState('optionA');

  const [focusedRequest, setFocusedRequest] = useState(null);
  const [hoveredStop, setHoveredStop] = useState(null);
  const [autoFollow, setAutoFollow] = useState(true);
  const manualNavRef = useRef(null);
  const manualNavLockUntilRef = useRef(0);

  // Sync dark mode class & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore
    }
  }, [isDark]);

  // Active section scroll spy: IntersectionObserver (-25% 0px -55% 0px) on mobile + doc-top on desktop
  useEffect(() => {
    const getDocTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const mobileIds = [
      'overview',
      'bookings',
      'itinerary',
      'budget',
      'checklist',
    ];

    let mobileObserver = null;
    if (typeof IntersectionObserver !== 'undefined') {
      mobileObserver = new IntersectionObserver(
        (entries) => {
          if (window.innerWidth >= 1024) return;
          if (Date.now() < manualNavLockUntilRef.current && manualNavRef.current) {
            return;
          }
          const visible = entries.filter((e) => e.isIntersecting);
          if (visible.length === 0) return;

          // Pick the section whose top is closest to the upper-middle trigger band
          const best = visible.sort(
            (a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top)
          )[0];
          const id = best.target.id;
          if (id) setActiveSection(id);
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: 0,
        }
      );

      mobileIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) mobileObserver.observe(el);
      });
    }

    const handleScroll = () => {
      if (Date.now() < manualNavLockUntilRef.current && manualNavRef.current) {
        setActiveSection(manualNavRef.current);
        return;
      }

      if (window.scrollY < 60) {
        manualNavRef.current = null;
        setActiveSection('overview');
        return;
      }

      const isDesktop = window.innerWidth >= 1024;
      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;

      if (isDesktop) {
        const scrollPos = window.scrollY + 140;
        const desktopIds = ['overview', 'bookings', 'itinerary', 'budget'];
        let current = 'overview';

        for (const id of desktopIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (getDocTop(el) <= scrollPos) {
            current = id;
          }
        }

        if (current !== 'budget') {
          manualNavRef.current = null;
        } else if (manualNavRef.current === 'checklist' || atPageBottom) {
          current = 'checklist';
        }

        setActiveSection(current);
      } else {
        // Sync fast iOS momentum flings using the same upper-45% viewport trigger band
        const mobileTriggerPos = window.scrollY + window.innerHeight * 0.42;
        let current = 'overview';

        for (const id of mobileIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (getDocTop(el) <= mobileTriggerPos) {
            current = id;
          }
        }

        if (atPageBottom) {
          current = 'checklist';
        }

        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      if (mobileObserver) mobileObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleSelectSection = useCallback((sectionId) => {
    manualNavRef.current = sectionId;
    manualNavLockUntilRef.current = Date.now() + 900;
    setActiveSection(sectionId);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleSelectDay = useCallback((dayId) => {
    setActiveDay(dayId);
    setFocusedRequest(null);
    setHoveredStop(null);
  }, []);

  const handleSelectDay2Option = useCallback((optKey) => {
    setDay2Option(optKey);
    setFocusedRequest(null);
    setHoveredStop(null);
  }, []);

  const handleFocusStop = useCallback((stop, scrollToMapOnMobile = false) => {
    setHoveredStop(null);
    setAutoFollow(true);
    setFocusedRequest({
      stopId: stop.id,
      locationKey: stop.locationKey,
      source: 'click',
      ts: Date.now(),
    });

    if (scrollToMapOnMobile && window.innerWidth < 1024) {
      const mapEl = document.getElementById('map');
      if (mapEl) {
        mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, []);

  const handleScrollActiveStop = useCallback((stop) => {
    if (!stop || (typeof window !== 'undefined' && window.innerWidth < 1024)) {
      return;
    }
    setFocusedRequest((prev) => {
      if (prev?.stopId === stop.id && prev?.source === 'scroll') return prev;
      return {
        stopId: stop.id,
        locationKey: stop.locationKey,
        source: 'scroll',
        ts: Date.now(),
      };
    });
  }, []);

  const handleToggleAutoFollow = useCallback(() => {
    setAutoFollow((prev) => !prev);
  }, []);

  const handleUserMapInteract = useCallback(() => {
    setAutoFollow(false);
  }, []);

  const handleHoverStop = useCallback((stop) => {
    setHoveredStop(stop);
  }, []);

  const handlePinSelectStop = useCallback((stopId, locationKey) => {
    setFocusedRequest({
      stopId,
      locationKey,
      source: 'pin',
      ts: Date.now(),
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-slate-900 dark:text-slate-50 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-12">
        {/* Flowing geometric tech-line & current-pulse background */}
        <TechCircuitBg />

        {/* Soft top fade so scrolled content dissolves behind the floating navbar */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 h-20 z-30 bg-gradient-to-b from-[#F3F6FA] via-[#F3F6FA]/80 to-transparent dark:from-[#050A14] dark:via-[#050A14]/80"
        />

        <Navbar
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />

        <main>
          <HeroDashboard />

          <BookingHub />

          <section id="itinerary" className="py-10 sm:py-14 scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <SectionHeading
                title="The Plan"
                subtitle="ចុចលើចំណុចណាមួយដើម្បីមើលទីតាំងលើ Map និងប្ដូរកម្មវិធីរសៀលថ្ងៃទី ២ បានភ្លាមៗ។"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                <div className="lg:col-span-7">
                  <Timeline
                    activeDay={activeDay}
                    onSelectDay={handleSelectDay}
                    day2Option={day2Option}
                    onSelectDay2Option={handleSelectDay2Option}
                    focusedStopId={focusedRequest?.stopId || null}
                    autoFollow={autoFollow}
                    onScrollActiveStop={handleScrollActiveStop}
                    onFocusStop={handleFocusStop}
                    onHoverStop={handleHoverStop}
                  />
                </div>

                <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start lg:h-[calc(100vh-7rem)] lg:min-h-[580px]">
                  <RouteMap
                    activeDay={activeDay}
                    day2Option={day2Option}
                    focusedRequest={focusedRequest}
                    hoveredStop={hoveredStop}
                    autoFollow={autoFollow}
                    onToggleAutoFollow={handleToggleAutoFollow}
                    onUserMapInteract={handleUserMapInteract}
                    onPinSelectStop={handlePinSelectStop}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="py-10 sm:py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7">
                  <BudgetCalculator />
                </div>
                <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
                  <PackingChecklist />
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="mt-4 border-t border-black/[0.06] dark:border-white/10 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-300">
            <p>ដំណើរកម្សាន្ត កំពត – កែប · ១២–១៣ ធ្នូ ២០២៦</p>
            <p className="text-xs sm:text-sm">
              ក្រុម ៥ នាក់ · Royal Railway + Yamaha PG-1 · គោលដៅ $60/នាក់
            </p>
          </div>
        </footer>

        <MobileBottomNav
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />
      </div>
    </MotionConfig>
  );
}
