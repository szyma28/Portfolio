'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import GlassRefraction from './GlassRefraction';

const MAXIMIZED_INSET = 12;
const MAXIMIZED_BOTTOM_GAP = 92;
const MOBILE_BREAKPOINT = 700;
const MOBILE_LANDSCAPE_BREAKPOINT = 900;
const MOBILE_INSET = 8;
const MOBILE_BOTTOM_GAP = 96;

function usesMobileWindowLayout() {
  return window.innerWidth <= MOBILE_BREAKPOINT
    || (
      window.innerWidth <= MOBILE_LANDSCAPE_BREAKPOINT
      && window.matchMedia('(pointer: coarse)').matches
    );
}

export default function Window({
  id,
  title,
  isActive,
  isMinimized,
  isMaximized,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  defaultWidth = 640,
  defaultHeight = 460,
  defaultLeft = 100,
  defaultTop = 100,
  settings,
  fitViewport = false,
  centerOnMount = false,
  children
}) {
  const prefersReducedMotion = useReducedMotion();
  const [position, setPosition] = useState({ left: defaultLeft, top: defaultTop });
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const [isResizing, setIsResizing] = useState(false);

  const filterId = `lens-filter-${id}`;
  const PAD = 20;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let targetWidth = defaultWidth;
    let targetHeight = defaultHeight;
    let targetLeft = defaultLeft;
    let targetTop = defaultTop;
    const isMobileViewport = usesMobileWindowLayout();

    if (isMobileViewport) {
      targetWidth = Math.max(0, window.innerWidth - MOBILE_INSET * 2);
      targetHeight = Math.max(0, window.innerHeight - MOBILE_INSET - MOBILE_BOTTOM_GAP);
      targetLeft = MOBILE_INSET;
      targetTop = MOBILE_INSET;
    } else if (fitViewport) {
      const maxW = Math.max(320, window.innerWidth - 32);
      targetWidth = Math.min(defaultWidth, maxW);

      const maxH = Math.max(240, window.innerHeight - 110);
      targetHeight = Math.min(defaultHeight, maxH);
    }

    if (centerOnMount && !isMobileViewport) {
      targetLeft = Math.max(0, (window.innerWidth - targetWidth) / 2);
      targetTop = Math.max(0, (window.innerHeight - targetHeight - 80) / 2);
    }

    const frameId = requestAnimationFrame(() => {
      setSize({ width: targetWidth, height: targetHeight });
      setPosition({ left: targetLeft, top: targetTop });
    });
    return () => cancelAnimationFrame(frameId);
  }, [defaultWidth, defaultHeight, defaultLeft, defaultTop, fitViewport, centerOnMount]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      const isMobileViewport = usesMobileWindowLayout();

      if (isMobileViewport) {
        setSize({
          width: Math.max(0, window.innerWidth - MOBILE_INSET * 2),
          height: Math.max(0, window.innerHeight - MOBILE_INSET - MOBILE_BOTTOM_GAP),
        });
        setPosition({ left: MOBILE_INSET, top: MOBILE_INSET });
        return;
      }

      if (!fitViewport) {
        setSize({ width: defaultWidth, height: defaultHeight });
        setPosition({ left: defaultLeft, top: defaultTop });
        return;
      }

      let nextWidth = defaultWidth;
      let nextHeight = defaultHeight;

      setSize((currentSize) => {
        const maxW = Math.max(320, window.innerWidth - 32);
        nextWidth = Math.min(defaultWidth, maxW);
        const maxH = Math.max(240, window.innerHeight - 110);
        nextHeight = Math.min(defaultHeight, maxH);
        return { width: nextWidth, height: nextHeight };
      });

      setPosition((currentPos) => {
        const maxLeft = window.innerWidth - 100;
        const maxTop = window.innerHeight - 48;
        const minLeft = 100 - nextWidth;
        const minTop = 0;
        const newLeft = Math.min(Math.max(minLeft, currentPos.left), maxLeft);
        const newTop = Math.min(Math.max(minTop, currentPos.top), maxTop);
        return { left: newLeft, top: newTop };
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [fitViewport, defaultWidth, defaultHeight, defaultLeft, defaultTop]);

  const handleDragStart = (e) => {
    if (
      isMaximized
      || usesMobileWindowLayout()
      || e.button !== 0
      || e.target.closest('.window-btn')
    ) return;

    e.preventDefault();
    onFocus();

    const startX = e.clientX;
    const startY = e.clientY;
    const startLeft = position.left;
    const startTop = position.top;

    const handlePointerMove = (moveEvent) => {
      const targetLeft = startLeft + moveEvent.clientX - startX;
      const targetTop = startTop + moveEvent.clientY - startY;

      const titleBarHeight = 48;
      const minVisibleWidth = 100;

      const maxTop = window.innerHeight - titleBarHeight;
      const minTop = 0;
      const minLeft = minVisibleWidth - size.width;
      const maxLeft = window.innerWidth - minVisibleWidth;

      setPosition({
        left: Math.max(minLeft, Math.min(maxLeft, targetLeft)),
        top: Math.max(minTop, Math.min(maxTop, targetTop))
      });
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handleTitleBarDoubleClick = (event) => {
    if (event.target.closest('.window-btn')) return;

    onFocus();
    onMaximize();
  };

  const handleResizeStart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);

    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = size.width;
    const startHeight = size.height;

    const handleMouseMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      setSize({
        width: Math.max(320, startWidth + deltaX),
        height: Math.max(240, startHeight + deltaY)
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  // Dynamic window position style
  const style = isMaximized
    ? {
        left: MAXIMIZED_INSET,
        top: MAXIMIZED_INSET,
        right: MAXIMIZED_INSET,
        bottom: MAXIMIZED_BOTTOM_GAP,
        width: `calc(100% - ${MAXIMIZED_INSET * 2}px)`,
        height: `calc(100% - ${MAXIMIZED_INSET + MAXIMIZED_BOTTOM_GAP}px)`,
        zIndex: isActive ? 100 : 50,
      }
    : {
        left: position.left,
        top: position.top,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex: isActive ? 100 : 50,
      };

  // Sync wallpaper refraction offset relative to layout
  // We offset it in reverse (with -PAD offset to align mapping coordinates)
  const refractOffsetLeft = isMaximized
    ? -(MAXIMIZED_INSET - PAD)
    : -(position.left - PAD);
  const refractOffsetTop = isMaximized
    ? -(MAXIMIZED_INSET - PAD)
    : -(position.top - PAD);

  // We want to force-refract the glass whenever resizing, dragging, or on mount
  const [windowDimensions, setWindowDimensions] = useState({ w: defaultWidth, h: defaultHeight });

  useEffect(() => {
    if (isResizing) return;

    const frameId = requestAnimationFrame(() => {
      if (isMaximized) {
        setWindowDimensions({
          w: Math.max(320, window.innerWidth - MAXIMIZED_INSET * 2),
          h: Math.max(240, window.innerHeight - MAXIMIZED_INSET - MAXIMIZED_BOTTOM_GAP),
        });
      } else {
        setWindowDimensions({ w: size.width, h: size.height });
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [size, isMaximized, isResizing]);

  // Sync window resize dimensions
  useEffect(() => {
    const handleResize = () => {
      if (isMaximized) {
        setWindowDimensions({
          w: Math.max(320, window.innerWidth - MAXIMIZED_INSET * 2),
          h: Math.max(240, window.innerHeight - MAXIMIZED_INSET - MAXIMIZED_BOTTOM_GAP),
        });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMaximized]);

  return (
    <>
      <GlassRefraction
        filterId={filterId}
        width={windowDimensions.w}
        height={windowDimensions.h}
        borderRadius={16}
        settings={settings}
      />
      <motion.div
        layout
        layoutDependency={isMaximized}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={prefersReducedMotion
          ? { duration: 0 }
          : {
              layout: { duration: 0.46, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.18 },
              scale: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
            }}
        data-app-id={id}
        role="dialog"
        aria-label={title}
        className={`window absolute flex flex-col rounded-2xl overflow-hidden select-none ${isActive ? 'active' : ''}`}
        style={{
          ...style,
          display: isMinimized ? 'none' : 'flex'
        }}
        onPointerDown={onFocus}
      >
        {/* Glass Background Elements */}
        <div className="window-glass absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-0">
          <div className="lens-clip absolute inset-0 rounded-2xl overflow-hidden">
            <div
              className="lens-refraction absolute inset-0"
              style={{ filter: `url(#${filterId})` }}
            >
              <div
                className="refraction-wallpaper absolute bg-no-repeat"
                style={{
                  backgroundImage: 'url("/assets/wallpaper.png")',
                  backgroundSize: 'cover',
                  left: refractOffsetLeft,
                  top: refractOffsetTop,
                  width: '100vw',
                  height: '100dvh',
                }}
              />
            </div>
          </div>
          <div className="lens-tint absolute inset-0 bg-black/10" />
          {/* Faint edge sheen border (glow) */}
          <div className="lens-glint absolute inset-0 border border-white/20 rounded-2xl" />
        </div>

        {/* Title Bar */}
        <div
          className="window-titlebar flex justify-between items-center h-12 px-4 border-b border-white/10 z-10 cursor-default"
          onPointerDown={handleDragStart}
          onDoubleClick={handleTitleBarDoubleClick}
          style={id === 'notes' ? {
            backdropFilter: 'blur(16px) saturate(145%)',
            WebkitBackdropFilter: 'blur(16px) saturate(145%)',
          } : undefined}
        >
          {/* Traffic light window controls */}
          <div className="window-controls flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="window-btn btn-close"
              aria-label={`Close ${title}`}
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMinimize();
              }}
              className="window-btn btn-minimize"
              aria-label={`Minimize ${title}`}
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMaximize();
              }}
              className="window-btn btn-maximize"
              aria-label={`Maximize ${title}`}
            />
          </div>

          <span className="window-title text-sm font-semibold select-none text-white/95">
            {title}
          </span>
          <div className="w-14" /> {/* Spacer */}
        </div>

        {/* Content Area */}
        <div className="window-content flex-grow overflow-auto relative z-10 text-white/95">
          {children}
        </div>

        {/* Resize Handle */}
        {!isMaximized && (
          <div
            className="window-resize-handle resize-se absolute bottom-0 right-0 w-[15px] h-[15px] cursor-se-resize z-50"
            onPointerDown={handleResizeStart}
          />
        )}
      </motion.div>
    </>
  );
}
