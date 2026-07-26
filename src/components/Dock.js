'use client';

import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import GlassRefraction from './GlassRefraction';

const DOCK_ITEMS = [
  { id: 'vscode', title: 'Visual Studio Code', icon: '/assets/icons/vscode.png' },
  { id: 'figma', title: 'Figma', icon: '/assets/icons/figma.png' },
  { id: 'lightroom', title: 'Adobe Lightroom', icon: '/assets/icons/lightroom.png' },
  { id: 'affinity', title: 'Affinity', icon: '/assets/icons/affinity.png' },
  { id: 'divider-creative', type: 'divider' },
  { id: 'photos', title: 'Photos', icon: '/assets/icons/photos.png' },
  { id: 'notes', title: 'About Me', icon: '/assets/icons/notes.png' },
  { id: 'divider-personal', type: 'divider' },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    icon: '/assets/icons/linkedin.png',
    href: 'https://www.linkedin.com/in/szymanskieryk',
    external: true,
  },
  {
    id: 'mail',
    title: 'Mail',
    icon: '/assets/icons/mail.png',
    href: 'mailto:szymanskieryk@icloud.com',
  },
  {
    id: 'github',
    title: 'GitHub',
    icon: '/assets/icons/github.png',
    href: 'https://github.com/szyma28',
    external: true,
  },
  { id: 'divider-bin', type: 'divider' },
  { id: 'bin', title: 'Bin', icon: '/assets/icons/bin.png' },
];

function DockTooltip({ tooltip, wrapperRef, settings }) {
  const tooltipRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [placement, setPlacement] = useState({
    left: 0,
    bottom: 0,
    width: 0,
    height: 0,
  });

  useLayoutEffect(() => {
    if (!tooltip?.element || !tooltipRef.current || !wrapperRef.current) return;

    const placeTooltip = () => {
      const anchorRect = tooltip.element.getBoundingClientRect();
      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      const width = tooltipRef.current.offsetWidth;
      const height = tooltipRef.current.offsetHeight;
      const left = anchorRect.left - wrapperRect.left + anchorRect.width / 2;
      const bottom = wrapperRect.bottom - anchorRect.top + 26;

      setPlacement({
        left,
        bottom,
        width,
        height,
      });
    };

    placeTooltip();
    const observer = new ResizeObserver(placeTooltip);
    observer.observe(tooltipRef.current);
    window.addEventListener('resize', placeTooltip);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', placeTooltip);
    };
  }, [tooltip, wrapperRef]);

  if (!tooltip) return null;

  const filterReady = placement.width > 0 && placement.height > 0;

  return (
    <>
      {filterReady && (
        <GlassRefraction
          filterId="dock-tooltip-filter"
          width={placement.width}
          height={placement.height}
          borderRadius={placement.height / 2}
          settings={{
            ...settings,
            refractWidth: 8,
            feather: 8,
            curvature: 2,
            scale: 14,
            chroma: 0.04,
          }}
        />
      )}

      <motion.div
        key={tooltip.id}
        ref={tooltipRef}
        className="dock-tooltip"
        style={{
          left: placement.left - placement.width / 2,
          bottom: placement.bottom,
        }}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.86, y: 7 }}
        animate={{ opacity: filterReady ? 1 : 0, scale: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.22,
          ease: [0.2, 0.9, 0.25, 1],
        }}
        aria-hidden="true"
      >
        {filterReady && (
          <span className="dock-tooltip-glass">
            <span
              className="dock-tooltip-live-backdrop"
              style={{
                backdropFilter: 'url(#dock-tooltip-filter) blur(1px) saturate(160%)',
                WebkitBackdropFilter: 'blur(10px) saturate(160%)',
              }}
            />
            <span className="dock-tooltip-tint" />
            <span className="dock-tooltip-glint" />
          </span>
        )}
        <span className="dock-tooltip-label">{tooltip.title}</span>
      </motion.div>
    </>
  );
}

export default function Dock({ settings, onOpenApp, onShowError }) {
  const wrapperRef = useRef(null);
  const shelfRef = useRef(null);
  const [shelfRect, setShelfRect] = useState({ width: 0, height: 58, left: 0, top: 0 });
  const [activeTooltip, setActiveTooltip] = useState(null);
  const PAD = 20;

  useEffect(() => {
    const updateShelfRect = () => {
      if (!shelfRef.current) return;
      const rect = shelfRef.current.getBoundingClientRect();
      setShelfRect({
        width: rect.width,
        height: rect.height,
        left: rect.left,
        top: rect.top
      });
    };

    updateShelfRect();
    const observer = new ResizeObserver(updateShelfRect);
    observer.observe(shelfRef.current);
    window.addEventListener('resize', updateShelfRect);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateShelfRect);
    };
  }, []);

  const filterId = 'dock-shelf-filter';

  return (
    <div ref={wrapperRef} className="dock-container-wrapper">
      {shelfRect.width > 0 && (
        <GlassRefraction
          filterId={filterId}
          width={shelfRect.width}
          height={shelfRect.height}
          borderRadius={20}
          settings={{
            ...settings,
            refractWidth: 14,
            scale: 10,
            edgeHighlight: 0.5,
            glow: 0.4
          }}
        />
      )}

      <motion.div
        ref={shelfRef}
        className="dock-shelf"
        style={{
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="window-glass absolute inset-0 rounded-[20px] overflow-hidden pointer-events-none">
          <div className="lens-clip absolute inset-0 rounded-[20px] overflow-hidden">
            <div
              className="lens-refraction absolute inset-0"
              style={{
                width: `${shelfRect.width + 2 * PAD}px`,
                height: `${shelfRect.height + 2 * PAD}px`,
                filter: `url(#${filterId})`
              }}
            >
              <div
                className="refraction-wallpaper absolute bg-no-repeat"
                style={{
                  backgroundImage: 'url("/assets/wallpaper.png")',
                  backgroundSize: 'cover',
                  left: -(shelfRect.left - PAD),
                  top: -(shelfRect.top - PAD),
                  width: '100vw',
                  height: '100dvh',
                }}
              />
            </div>
          </div>
          <div className="lens-tint absolute inset-0 bg-black/15" />
          <div className="lens-glint absolute inset-0 border border-white/20 rounded-[20px]" />
        </div>
      </motion.div>

      <div className="dock-scroll">
        <div className="dock dock-expanded" role="navigation" aria-label="Portfolio dock">
          {DOCK_ITEMS.map((item) => {
            if (item.type === 'divider') {
              return <div key={item.id} className="dock-divider" role="separator" />;
            }

            const DockItem = item.href ? 'a' : 'button';

            return (
              <DockItem
                key={item.id}
                {...(item.href
                  ? {
                      href: item.href,
                      target: item.external ? '_blank' : undefined,
                      rel: item.external ? 'noopener noreferrer' : undefined,
                    }
                  : {
                      type: 'button',
                    })}
                className="dock-item dock-app"
                aria-label={item.title}
                onClick={(event) => {
                  setActiveTooltip(null);

                  if (['vscode', 'figma', 'lightroom', 'affinity'].includes(item.id)) {
                    onShowError(item.id, event.currentTarget);
                  } else if (item.id === 'photos') {
                    onOpenApp('photos');
                  } else if (item.id === 'notes') {
                    onOpenApp('notes');
                  }
                }}
                onPointerEnter={(event) => {
                  setActiveTooltip({
                    id: item.id,
                    title: item.title,
                    element: event.currentTarget,
                  });
                }}
                onPointerLeave={() => setActiveTooltip(null)}
                onFocus={(event) => {
                  setActiveTooltip({
                    id: item.id,
                    title: item.title,
                    element: event.currentTarget,
                  });
                }}
                onBlur={() => setActiveTooltip(null)}
              >
                <span className="dock-icon">
                  <Image
                    src={item.icon}
                    alt=""
                    width={48}
                    height={48}
                    draggable={false}
                  />
                </span>
              </DockItem>
            );
          })}
        </div>
      </div>

      <DockTooltip
        tooltip={activeTooltip}
        wrapperRef={wrapperRef}
        settings={settings}
      />
    </div>
  );
}
