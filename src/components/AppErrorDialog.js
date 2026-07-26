'use client';

import React, { useEffect, useId, useRef } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const LIGHTROOM_DIALOG_STYLE = {
  width: 'min(460px, calc(100vw - 32px))',
  padding: '24px 24px 20px',
  alignItems: 'flex-start',
  border: '1px solid rgba(255, 255, 255, 0.14)',
  borderRadius: 12,
  background: 'linear-gradient(180deg, #2d3036 0%, #202227 100%)',
  color: '#f5f7fa',
  boxShadow: '0 24px 80px rgba(0, 0, 0, 0.52), inset 0 1px rgba(255, 255, 255, 0.08)',
};

const LIGHTROOM_MESSAGE_STYLE = {
  color: '#c9cdd3',
};

const LIGHTROOM_ACTION_STYLE = {
  minWidth: 134,
  padding: '7px 14px',
  borderRadius: 6,
  background: '#1473e6',
  color: '#ffffff',
  boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
};

const ERROR_DIALOGS = {
  vscode: {
    title: 'Unsaved Changes Detected',
    message: 'This file has been modified 63 times without improving. Neither have we.',
    action: 'Keep Pretending',
  },
  figma: {
    title: 'Version History Unavailable',
    message: 'We found 89 versions named “final.” We no longer understand what final means.',
    action: 'Restore final_final_7',
  },
  lightroom: {
    title: 'Original File Missing',
    message: 'Lightroom remembers every adjustment you made. It has simply forgotten where the actual photo is.',
    action: 'Locate It Again',
    icon: '/assets/icons/lightroom.png',
    iconAlt: 'Adobe Lightroom',
  },
  affinity: {
    title: 'Studio Mismatch',
    message: 'This tool exists, but not in the Studio you are currently using. Affinity will not tell you which one contains it.',
    action: 'Try Another Studio',
    icon: '/assets/icons/affinity.png',
    iconAlt: 'Affinity',
  },
};

export default function AppErrorDialog({ appId, onDismiss }) {
  const actionRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();
  const prefersReducedMotion = useReducedMotion();
  const dialog = appId ? ERROR_DIALOGS[appId] : null;

  useEffect(() => {
    if (!dialog) return undefined;

    actionRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onDismiss();
      }

      if (event.key === 'Tab') {
        event.preventDefault();
        actionRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dialog, onDismiss]);

  return (
    <AnimatePresence>
      {dialog && (
        <motion.div
          className="app-error-overlay"
          style={{
            backdropFilter: 'blur(5px) saturate(85%)',
            WebkitBackdropFilter: 'blur(5px) saturate(85%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
        >
          <motion.section
            className={`app-error-dialog app-error-dialog--${appId}`}
            data-variant={appId}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            style={appId === 'lightroom' ? LIGHTROOM_DIALOG_STYLE : undefined}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 3 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.16,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            {dialog.icon && (
              <div className="app-error-icon">
                <Image
                  src={dialog.icon}
                  alt={dialog.iconAlt}
                  width={64}
                  height={64}
                  draggable={false}
                />
              </div>
            )}

            <div className="app-error-copy">
              <h2 id={titleId}>{dialog.title}</h2>
              <p
                id={descriptionId}
                style={appId === 'lightroom' ? LIGHTROOM_MESSAGE_STYLE : undefined}
              >
                {dialog.message}
              </p>
              <div className="app-error-actions">
                <button
                  ref={actionRef}
                  type="button"
                  onClick={onDismiss}
                  style={appId === 'lightroom' ? LIGHTROOM_ACTION_STYLE : undefined}
                >
                  {dialog.action}
                </button>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
