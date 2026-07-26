'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const SHORTCUT_SVGS = {
  profile: (
    <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
      <defs>
        <filter id="contacts-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.4"/>
        </filter>
        <linearGradient id="contacts-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E2E6" />
        </linearGradient>
        <linearGradient id="avatar-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A2A2A9" />
          <stop offset="100%" stopColor="#7E7E86" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#contacts-bg)" filter="url(#contacts-shadow)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
      <rect x="58" y="10" width="4" height="8" rx="1" fill="#FF3B30" />
      <rect x="58" y="20" width="4" height="8" rx="1" fill="#FF9500" />
      <rect x="58" y="30" width="4" height="8" rx="1" fill="#34C759" />
      <rect x="58" y="40" width="4" height="8" rx="1" fill="#007AFF" />
      <rect x="2" y="2" width="6" height="60" rx="2" fill="#D2D2D7" />
      <line x1="8" y1="2" x2="8" y2="62" stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" />
      <circle cx="5" cy="12" r="1.5" fill="#555" opacity="0.3" />
      <circle cx="5" cy="24" r="1.5" fill="#555" opacity="0.3" />
      <circle cx="5" cy="36" r="1.5" fill="#555" opacity="0.3" />
      <circle cx="5" cy="48" r="1.5" fill="#555" opacity="0.3" />
      <circle cx="33" cy="30" r="16" fill="url(#avatar-bg)" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
      <circle cx="33" cy="25" r="5" fill="#FFFFFF" />
      <path d="M22.5 39C22.5 34.5 27.2 33 33 33C38.8 33 43.5 34.5 43.5 39V40H22.5V39Z" fill="#FFFFFF" />
    </svg>
  ),
  finder: (
    <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
      <defs>
        <filter id="finder-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.4"/>
        </filter>
        <linearGradient id="finder-bg-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9BD4FF" />
          <stop offset="100%" stopColor="#3B9CFF" />
        </linearGradient>
        <linearGradient id="finder-bg-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B9CFF" />
          <stop offset="100%" stopColor="#0A60FF" />
        </linearGradient>
        <linearGradient id="finder-nose-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0B3E9E" />
          <stop offset="100%" stopColor="#1E65EB" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="15" fill="#EBF4FF" filter="url(#finder-shadow)" />
      <path d="M32 2C23.7 2 17 2 17 2C7.6 2 2 7.6 2 17V47C2 56.4 7.6 62 17 62H32V2Z" fill="url(#finder-bg-left)" />
      <path d="M32 2H47C56.4 2 62 7.6 62 17V47C62 56.4 56.4 62 47 62H32V2Z" fill="url(#finder-bg-right)" />
      <path d="M18 42C22 47 42 47 46 42" stroke="#042C75" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <circle cx="21" cy="28" r="4.5" fill="#042C75" />
      <circle cx="43" cy="28" r="4.5" fill="#042C75" />
      <path d="M32 10V33.5C32 37.5 28.5 39 28.5 39" stroke="url(#finder-nose-grad)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M32 2C27 15 27 23 32 30" stroke="#042C75" strokeWidth="1" opacity="0.1" />
    </svg>
  ),
  terminal: (
    <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
      <defs>
        <filter id="terminal-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.4"/>
        </filter>
        <linearGradient id="terminal-body-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3C3C46" />
          <stop offset="100%" stopColor="#1E1E24" />
        </linearGradient>
        <linearGradient id="terminal-screen-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0D0E11" />
          <stop offset="100%" stopColor="#17191E" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#terminal-body-grad)" filter="url(#terminal-shadow)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <path d="M2 16V17H62V16H2Z" fill="rgba(255,255,255,0.08)" />
      <circle cx="9" cy="9" r="2.5" fill="#FF5F56" />
      <circle cx="16" cy="9" r="2.5" fill="#FFBD2E" />
      <circle cx="23" cy="9" r="2.5" fill="#27C93F" />
      <rect x="6" y="16" width="52" height="42" rx="6" fill="url(#terminal-screen-grad)" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <path d="M12 25L17 29L12 33" stroke="#00FFC4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="21" y="31" width="8" height="2.5" fill="#00FFC4" />
      <rect x="12" y="39" width="30" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
      <rect x="12" y="44" width="20" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
      <rect x="12" y="49" width="36" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
      <path d="M6 16L58 50V16H6Z" fill="rgba(255,255,255,0.02)" />
    </svg>
  ),
  music: (
    <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
      <defs>
        <filter id="music-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.4"/>
        </filter>
        <linearGradient id="music-bg-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF4979" />
          <stop offset="50%" stopColor="#FF2D55" />
          <stop offset="100%" stopColor="#E00B36" />
        </linearGradient>
        <linearGradient id="note-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#ECECEC" />
        </linearGradient>
        <filter id="note-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.5" floodColor="#800018" floodOpacity="0.5" />
        </filter>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#music-bg-grad)" filter="url(#music-shadow)" />
      <rect x="3" y="3" width="58" height="58" rx="13" stroke="rgba(255,255,255,0.15)" strokeWidth="1" pointerEvents="none" />
      <g filter="url(#note-shadow)">
        <ellipse cx="23" cy="42" rx="6" ry="4.5" transform="rotate(-20 23 42)" fill="url(#note-grad)" />
        <ellipse cx="44" cy="38" rx="6" ry="4.5" transform="rotate(-20 44 38)" fill="url(#note-grad)" />
        <path d="M26.5 41V20.5" stroke="url(#note-grad)" strokeWidth="4" strokeLinecap="round" />
        <path d="M47.5 37V16" stroke="url(#note-grad)" strokeWidth="4" strokeLinecap="round" />
        <path d="M26.5 22C32 20 42 17.5 47.5 16V22C42 23.5 32 26 26.5 28V22Z" fill="url(#note-grad)" />
      </g>
      <path d="M2 17C15 8 49 8 62 17" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" fill="none" opacity="0.6" />
    </svg>
  )
};

export default function DesktopGrid({ apps, onOpenApp }) {
  const [selectedId, setSelectedId] = useState(null);
  const [usesCoarsePointer, setUsesCoarsePointer] = useState(false);
  const [usesMobileLayout, setUsesMobileLayout] = useState(false);

  useEffect(() => {
    const handleOutsideClick = () => {
      setSelectedId(null);
    };
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: coarse)');
    const viewportQuery = window.matchMedia(
      '(max-width: 700px), (max-width: 900px) and (pointer: coarse)',
    );
    const updateInputMode = () => {
      setUsesCoarsePointer(pointerQuery.matches);
      setUsesMobileLayout(viewportQuery.matches);
    };

    updateInputMode();
    pointerQuery.addEventListener('change', updateInputMode);
    viewportQuery.addEventListener('change', updateInputMode);
    return () => {
      pointerQuery.removeEventListener('change', updateInputMode);
      viewportQuery.removeEventListener('change', updateInputMode);
    };
  }, []);

  const handleKeyDown = (e, appId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenApp?.(appId);
    }
  };

  return (
    <div className="desktop-grid absolute inset-0 z-10 pointer-events-none select-none">
      <div className="desktop-icons-layer absolute inset-0">
        {apps.map((app) => {
          const isSelected = selectedId === app.id;

          return (
            <motion.div
              key={app.id}
              role="button"
              tabIndex={0}
              aria-label={app.id === 'miribeth' ? "Open Miribeth case study" : `Open ${app.title}`}
              onClick={(e) => {
                e.stopPropagation();
                if (usesCoarsePointer || usesMobileLayout) {
                  onOpenApp?.(app.id);
                } else {
                  setSelectedId(app.id);
                }
              }}
              onDoubleClick={() => onOpenApp?.(app.id)}
              onKeyDown={(e) => handleKeyDown(e, app.id)}
              style={usesMobileLayout ? undefined : app.position}
              className={`desktop-icon absolute flex flex-col items-center justify-center w-24 h-24 rounded-xl border border-transparent p-2 text-center transition-all pointer-events-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
                isSelected ? 'bg-blue-500/25 border-blue-500/50' : 'hover:bg-white/10 hover:border-white/15'
              }`}
              drag={!usesCoarsePointer && !usesMobileLayout}
              dragMomentum={false}
              dragElastic={0}
              onDragStart={(e) => setSelectedId(app.id)}
            >
              {/* Icon Container */}
              <div className={`mb-1.5 drop-shadow-md select-none pointer-events-none ${
                app.iconStyle === 'thumbnail'
                  ? 'w-16 h-12 overflow-hidden rounded-md border border-white/45 bg-white shadow-sm'
                  : 'w-12 h-12'
              }`}>
                {app.icon ? (
                  <Image
                    src={app.icon}
                    alt=""
                    width={app.iconStyle === 'thumbnail' ? 96 : 64}
                    height={52}
                    className={`h-full w-full ${
                      app.iconStyle === 'thumbnail' ? 'object-cover' : 'object-contain'
                    }`}
                    draggable={false}
                  />
                ) : SHORTCUT_SVGS[app.id]}
              </div>

              {/* Title Text with premium drop shadow */}
              <span 
                className="text-[11.5px] font-medium text-white select-none pointer-events-none max-w-full truncate px-1"
                style={{
                  textShadow: '0 1px 3px rgba(0, 0, 0, 0.8), 0 2px 8px rgba(0, 0, 0, 0.5)'
                }}
              >
                {app.title}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
