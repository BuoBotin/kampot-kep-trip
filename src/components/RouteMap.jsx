import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ITINERARY_DAYS, MAP_LOCATIONS } from '../data/tripData';
import { IOS_SPRING, TAP_SPRING } from '../lib/motion';

function buildDayMapModel(activeDay, day2Option) {
  if (activeDay === 'day1') {
    const stops = ITINERARY_DAYS.day1.stops;
    const pinMap = new Map();
    const routeCoords = [];

    stops.forEach((stop) => {
      const loc = MAP_LOCATIONS[stop.locationKey];
      if (!loc) return;
      routeCoords.push(loc.coords);

      if (!pinMap.has(stop.locationKey)) {
        pinMap.set(stop.locationKey, {
          locationKey: stop.locationKey,
          pinNumber: stop.pinNumber,
          name: loc.name,
          coords: loc.coords,
          googleMapsUrl: stop.googleMapsUrl || loc.googleMapsUrl,
          slots: [{ id: stop.id, time: stop.time, title: stop.title }],
        });
      } else {
        pinMap
          .get(stop.locationKey)
          .slots.push({ id: stop.id, time: stop.time, title: stop.title });
      }
    });

    return {
      color: '#0F5C6E',
      pinThemeClass: 'trip-pin--day1',
      pins: Array.from(pinMap.values()),
      routeCoords,
      routeLabel: 'ថ្ងៃទី ១ · ផ្លូវកំពត – កែប',
    };
  }

  const day2 = ITINERARY_DAYS.day2;
  const afternoon = day2.afternoonOptions[day2Option];
  const stops = [
    ...day2.morningStops,
    ...afternoon.stops,
    ...day2.closingStops,
  ];

  const pinMap = new Map();
  const routeCoords = [];

  stops.forEach((stop) => {
    const loc = MAP_LOCATIONS[stop.locationKey];
    if (!loc) return;
    routeCoords.push(loc.coords);

    if (!pinMap.has(stop.locationKey)) {
      pinMap.set(stop.locationKey, {
        locationKey: stop.locationKey,
        pinNumber: stop.pinNumber,
        name: loc.name,
        coords: loc.coords,
        googleMapsUrl: stop.googleMapsUrl || loc.googleMapsUrl,
        slots: [{ id: stop.id, time: stop.time, title: stop.title }],
      });
    } else {
      pinMap
        .get(stop.locationKey)
        .slots.push({ id: stop.id, time: stop.time, title: stop.title });
    }
  });

  return {
    color: '#2D6A4F',
    pinThemeClass: 'trip-pin--day2',
    pins: Array.from(pinMap.values()),
    routeCoords,
    routeLabel:
      day2Option === 'optionA'
        ? 'ថ្ងៃទី ២ · ភ្នំបូកគោ & ស្រែអំបិល'
        : 'ថ្ងៃទី ២ · ភ្នំបូកគោ & Kayak',
  };
}

function createPinIcon(pinNumber, pinThemeClass, isActive) {
  return L.divIcon({
    className: 'trip-pin-wrapper',
    html: `<div class="trip-pin ${pinThemeClass} ${
      isActive ? 'trip-pin--active' : ''
    }">${pinNumber}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -18],
  });
}

function createPopupHtml(pin, accentColor, isDay1) {
  const timeClass = isDay1 ? 'trip-popup-time--day1' : 'trip-popup-time--day2';
  const slotsHtml = pin.slots
    .map(
      (slot) => `
      <div class="trip-popup-slot">
        <div class="trip-popup-time ${timeClass}">
          ${slot.time}
        </div>
        <div class="trip-popup-desc">
          ${slot.title}
        </div>
      </div>`
    )
    .join('');

  return `
    <div class="trip-popup-body">
      <div style="display:flex;align-items:center;gap:6px;">
        <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:9999px;background:${accentColor};color:#fff;font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:11px;flex-shrink:0;">
          ${pin.pinNumber}
        </span>
        <div class="trip-popup-title">
          ${pin.name}
        </div>
      </div>
      ${slotsHtml}
      <a
        href="${pin.googleMapsUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="trip-popup-link"
        style="background:${accentColor};"
      >
        បើកក្នុង Google Maps ↗
      </a>
    </div>
  `;
}

export default function RouteMap({
  activeDay,
  day2Option,
  focusedRequest,
  hoveredStop,
  autoFollow = true,
  onToggleAutoFollow,
  onUserMapInteract,
  onPinSelectStop,
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);
  const markersByLocationRef = useRef({});
  const isProgrammaticMoveRef = useRef(false);
  const programmaticTimerRef = useRef(null);
  const isFullscreenRef = useRef(false);
  const onUserMapInteractRef = useRef(onUserMapInteract);
  onUserMapInteractRef.current = onUserMapInteract;
  isFullscreenRef.current = isFullscreen;

  const markProgrammaticMove = (durationMs = 800) => {
    isProgrammaticMoveRef.current = true;
    if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
    programmaticTimerRef.current = setTimeout(() => {
      isProgrammaticMoveRef.current = false;
    }, durationMs);
  };

  const mapModel = useMemo(
    () => buildDayMapModel(activeDay, day2Option),
    [activeDay, day2Option]
  );

  // Initialize Leaflet Map once (scrollWheelZoom: false, mobile single-finger scroll-safe)
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const containerEl = containerRef.current;
    const isMobileTouch = L.Browser.mobile;

    const map = L.map(containerEl, {
      center: [10.56, 104.22],
      zoom: 11,
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: !isMobileTouch,
      tap: false,
      touchZoom: true,
    });

    // Enable smooth two-finger pan/zoom on inline touch devices; allow 1-finger pan in fullscreen
    const handleTouchStart = (e) => {
      if (!isMobileTouch || isFullscreenRef.current) return;
      if (e.touches && e.touches.length >= 2) {
        map.dragging.enable();
      } else {
        map.dragging.disable();
      }
    };
    const handleTouchEnd = (e) => {
      if (!isMobileTouch || isFullscreenRef.current) return;
      if (!e.touches || e.touches.length < 2) {
        map.dragging.disable();
      }
    };

    containerEl.addEventListener('touchstart', handleTouchStart, { passive: true });
    containerEl.addEventListener('touchend', handleTouchEnd, { passive: true });
    containerEl.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    // Detect real user drag or manual zoom without triggering on programmatic flyTo/fitBounds
    const handleDragStart = () => {
      isProgrammaticMoveRef.current = false;
      onUserMapInteractRef.current?.();
    };
    const handleZoomStart = () => {
      if (!isProgrammaticMoveRef.current) {
        onUserMapInteractRef.current?.();
      }
    };
    const handleMoveEnd = () => {
      if (isProgrammaticMoveRef.current) {
        if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
        programmaticTimerRef.current = setTimeout(() => {
          isProgrammaticMoveRef.current = false;
        }, 120);
      }
    };

    map.on('dragstart', handleDragStart);
    map.on('zoomstart', handleZoomStart);
    map.on('moveend', handleMoveEnd);

    const handleWindowResize = () => {
      map.invalidateSize();
    };
    window.addEventListener('resize', handleWindowResize);

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
      containerEl.removeEventListener('touchstart', handleTouchStart);
      containerEl.removeEventListener('touchend', handleTouchEnd);
      containerEl.removeEventListener('touchcancel', handleTouchEnd);
      map.off('dragstart', handleDragStart);
      map.off('zoomstart', handleZoomStart);
      map.off('moveend', handleMoveEnd);
      window.removeEventListener('resize', handleWindowResize);
      if (resizeObserver) resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Handle True Fullscreen mode: lock body scroll, enable 1-finger pan, Escape to close, invalidateSize
  useEffect(() => {
    const map = mapRef.current;

    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
      if (map && L.Browser.mobile) {
        map.dragging.enable();
      }
    } else {
      document.body.style.overflow = '';
      if (map && L.Browser.mobile) {
        map.dragging.disable();
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    if (map) {
      requestAnimationFrame(() => map.invalidateSize());
      const t1 = setTimeout(() => map.invalidateSize(), 160);
      const t2 = setTimeout(() => map.invalidateSize(), 340);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  // Render Markers & Dashed Polyline whenever Day or Day 2 Option changes
  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();
    markersByLocationRef.current = {};

    if (mapModel.routeCoords.length > 1) {
      L.polyline(mapModel.routeCoords, {
        color: mapModel.color,
        weight: 7,
        opacity: 0.16,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(layerGroup);

      L.polyline(mapModel.routeCoords, {
        color: mapModel.color,
        weight: 3.5,
        opacity: 0.9,
        dashArray: '8, 8',
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(layerGroup);
    }

    const isSmallScreen =
      typeof window !== 'undefined' && window.innerWidth < 640;

    mapModel.pins.forEach((pin) => {
      const marker = L.marker(pin.coords, {
        icon: createPinIcon(pin.pinNumber, mapModel.pinThemeClass, false),
        title: `${pin.pinNumber}. ${pin.name}`,
      });

      marker.bindPopup(
        createPopupHtml(pin, mapModel.color, activeDay === 'day1'),
        {
          maxWidth: isSmallScreen ? 220 : 270,
          closeButton: true,
          autoPan: true,
          autoPanPaddingTopLeft: L.point(16, 72),
          autoPanPaddingBottomRight: L.point(16, 24),
        }
      );

      marker.on('click', () => {
        if (pin.slots[0] && onPinSelectStop) {
          onPinSelectStop(pin.slots[0].id, pin.locationKey);
        }
      });

      marker.addTo(layerGroup);
      markersByLocationRef.current[pin.locationKey] = {
        marker,
        pin,
      };
    });

    const fitRouteWithPadding = (animate = false) => {
      map.invalidateSize();
      if (mapModel.routeCoords.length > 0) {
        markProgrammaticMove(animate ? 700 : 250);
        const bounds = L.latLngBounds(mapModel.routeCoords);
        map.fitBounds(bounds, {
          padding: [36, 36],
          maxZoom: 13,
          animate,
          duration: 0.45,
        });
      }
    };

    requestAnimationFrame(() => fitRouteWithPadding(false));
    const settleTimer = setTimeout(() => fitRouteWithPadding(false), 140);
    return () => clearTimeout(settleTimer);
  }, [mapModel, onPinSelectStop]);

  // Highlight active/hovered pin icon cleanly (hover highlights pin only, no viewport pan)
  const highlightedLocationKey =
    hoveredStop?.locationKey || focusedRequest?.locationKey || null;

  useEffect(() => {
    Object.entries(markersByLocationRef.current).forEach(
      ([locKey, { marker, pin }]) => {
        const isActive = locKey === highlightedLocationKey;
        marker.setIcon(
          createPinIcon(pin.pinNumber, mapModel.pinThemeClass, isActive)
        );
        marker.setZIndexOffset(isActive ? 1000 : 0);
      }
    );
  }, [highlightedLocationKey, mapModel.pinThemeClass]);

  // Fly/pan & open popup on timeline click, pin click, or scroll-to-focus auto-pan
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focusedRequest?.locationKey) return;
    if (focusedRequest.source === 'scroll' && !autoFollow) return;

    const entry = markersByLocationRef.current[focusedRequest.locationKey];
    if (!entry) return;

    map.invalidateSize();
    const currentZoom = map.getZoom();
    const targetZoom = Math.max(currentZoom, 13);
    const currentCenter = map.getCenter();
    const targetLatLng = L.latLng(entry.pin.coords);
    const distanceMeters = currentCenter.distanceTo(targetLatLng);

    const openPopupWithClearance = () => {
      markProgrammaticMove(450);
      entry.marker.openPopup();
    };

    // Already centered at target zoom -> open immediately so autoPan keeps it clear of header
    if (currentZoom >= targetZoom && distanceMeters < 40) {
      openPopupWithClearance();
      return;
    }

    let opened = false;
    const onMoveDone = () => {
      if (opened) return;
      opened = true;
      openPopupWithClearance();
    };

    markProgrammaticMove(1100);
    map.once('moveend', onMoveDone);

    // Open popup after flyTo/panTo finishes so autoPanPaddingTopLeft is never cancelled mid-flight
    if (currentZoom >= 13 && distanceMeters < 4500) {
      map.panTo(targetLatLng, {
        animate: true,
        duration: 0.45,
      });
    } else {
      map.flyTo(targetLatLng, targetZoom, {
        animate: true,
        duration: 0.55,
      });
    }

    const fallbackTimer = setTimeout(onMoveDone, 680);
    return () => {
      clearTimeout(fallbackTimer);
      map.off('moveend', onMoveDone);
    };
  }, [focusedRequest, autoFollow]);

  const handleResetBounds = () => {
    const map = mapRef.current;
    if (!map || mapModel.routeCoords.length === 0) return;
    onUserMapInteractRef.current?.();
    map.closePopup();
    map.invalidateSize();
    markProgrammaticMove(750);
    const bounds = L.latLngBounds(mapModel.routeCoords);
    map.fitBounds(bounds, {
      padding: [36, 36],
      maxZoom: 13,
      animate: true,
      duration: 0.5,
    });
  };

  return (
    <div
      id="map"
      className={
        isFullscreen
          ? 'map-fullscreen fixed inset-0 z-50 h-[100dvh] w-screen bg-[#F3F6FA] dark:bg-[#050A14] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] flex flex-col no-print'
          : 'glass-bezel scroll-mt-24 h-[56dvh] min-h-[420px] lg:h-full lg:min-h-0 overflow-hidden flex flex-col no-print'
      }
    >
      {/* Frosted-Glass Map Header Bar: 1 balanced row on lg+, clean 2-row (no gap) on mobile */}
      <div className="px-3.5 py-2.5 border-b border-black/5 dark:border-white/10 bg-white/75 dark:bg-slate-900/75 backdrop-blur-xl shrink-0">
        {/* Desktop (lg+) single-row header */}
        <div className="hidden lg:flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="font-heading font-semibold text-xs xl:text-[13px] text-slate-900 dark:text-white truncate">
              {mapModel.routeLabel}
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-300 whitespace-nowrap shrink-0">
              ({mapModel.pins.length} ចំណុច)
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <motion.button
              type="button"
              whileTap={TAP_SPRING}
              transition={IOS_SPRING}
              onClick={handleResetBounds}
              className="glass-tile rounded-full h-8 px-2.5 xl:px-3 text-[11px] xl:text-xs font-medium text-slate-900 dark:text-white whitespace-nowrap"
            >
              មើលផ្លូវទាំងអស់
            </motion.button>
            <motion.button
              type="button"
              whileTap={TAP_SPRING}
              transition={IOS_SPRING}
              onClick={onToggleAutoFollow}
              aria-pressed={autoFollow}
              className={`glass-tile inline-flex items-center gap-1.5 rounded-full h-8 px-2.5 xl:px-3 text-[11px] xl:text-xs font-heading font-semibold whitespace-nowrap transition-colors ${
                autoFollow
                  ? 'text-emerald-800 dark:text-emerald-300 ring-1 ring-emerald-500/35'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full transition-colors ${
                  autoFollow
                    ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]'
                    : 'bg-slate-400 dark:bg-slate-500'
                }`}
              />
              <span>Auto-Follow: {autoFollow ? 'On' : 'Off'}</span>
            </motion.button>
          </div>
        </div>

        {/* Mobile (< lg) single-row header: route label + stop count on left, Expand/Close on right */}
        <div className="flex lg:hidden items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="font-heading font-semibold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
              {mapModel.routeLabel}
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-300 whitespace-nowrap shrink-0">
              {mapModel.pins.length} ចំណុច
            </span>
          </div>

          {isFullscreen ? (
            <motion.button
              type="button"
              whileTap={TAP_SPRING}
              transition={IOS_SPRING}
              onClick={() => setIsFullscreen(false)}
              className="glass-tile inline-flex items-center justify-center rounded-full min-h-[34px] px-3 text-[11px] sm:text-xs font-heading font-semibold text-slate-900 dark:text-white shrink-0 whitespace-nowrap"
            >
              ✕ បិទ
            </motion.button>
          ) : (
            <motion.button
              type="button"
              whileTap={TAP_SPRING}
              transition={IOS_SPRING}
              onClick={() => setIsFullscreen(true)}
              className="glass-tile inline-flex items-center justify-center rounded-full min-h-[34px] px-2.5 sm:px-3 text-[11px] sm:text-xs font-medium text-slate-900 dark:text-white shrink-0 whitespace-nowrap"
            >
              ពង្រីក Map
            </motion.button>
          )}
        </div>
      </div>

      {/* Leaflet Map Canvas + Mobile bottom-left Fit Route pill */}
      <div className="relative flex-1 min-h-0 w-full">
        <div ref={containerRef} className="absolute inset-0" />

        <div className="lg:hidden absolute bottom-3 left-3 z-[400] pointer-events-none">
          <motion.button
            type="button"
            whileTap={TAP_SPRING}
            transition={IOS_SPRING}
            onClick={handleResetBounds}
            className="pointer-events-auto glass-float inline-flex items-center justify-center rounded-full min-h-[36px] px-3.5 text-xs font-medium text-slate-900 dark:text-white whitespace-nowrap"
          >
            មើលផ្លូវទាំងអស់
          </motion.button>
        </div>
      </div>
    </div>
  );
}
