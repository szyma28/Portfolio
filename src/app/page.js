'use client';

import React, { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Window from '@/components/Window';
import Dock from '@/components/Dock';
import AppErrorDialog from '@/components/AppErrorDialog';
import DesktopGrid from '@/components/DesktopGrid';

const NotesApp = dynamic(() => import('@/components/apps/NotesApp'), { loading: AppLoading });
const PhotosApp = dynamic(() => import('@/components/apps/PhotosApp'), { loading: AppLoading });
const MiribethCaseStudy = dynamic(() => import('@/components/apps/MiribethCaseStudy'), { loading: AppLoading });
const SerceSyncCaseStudy = dynamic(() => import('@/components/apps/sercesync/SerceSyncCaseStudy'), { loading: AppLoading });
const ContactExperimentBrowser = dynamic(() => import('@/components/apps/ContactExperimentBrowser'), { loading: AppLoading });
const SnakeGame = dynamic(() => import('@/components/apps/SnakeGame'), { loading: AppLoading });

function AppLoading() {
  return (
    <div className="grid h-full min-h-40 place-items-center bg-black/10">
      <div
        className="size-5 animate-spin rounded-full border-2 border-white/25 border-t-white/80"
        role="status"
        aria-label="Loading application"
      />
    </div>
  );
}

const APP_TITLES = {
  notes: 'Notes',
  photos: 'Photos',
  miribeth: 'Miribeth - Case Study',
  sercesync: 'SerceSync - Case Study',
  'contact-experiment': 'Contact Page',
  snake: 'Snake',
};

const DESKTOP_PROJECTS = [
  { id: 'miribeth', title: 'Miribeth', icon: '/assets/icons/miribeth.png', position: { left: '38%', top: '28%' } },
  { id: 'sercesync', title: 'SerceSync', icon: '/assets/projects/sercesync/logo.png', position: { left: '50%', top: '36%' } },
  { id: 'contact-experiment', title: 'Contact Page', icon: '/assets/icons/contact-page-preview.png', iconStyle: 'thumbnail', position: { left: '42%', top: '48%' } },
  { id: 'snake', title: 'Snake', icon: '/assets/icons/snake-macos.png', position: { left: '57%', top: '50%' } },
];

const DEFAULT_SETTINGS = {
  enableRefraction: true,
  scale: 12,
  refractWidth: 24,
  curvature: 1.1,
  chroma: 0.08,
  rimWidth: 0.4,
  rimStrength: 0.85,
  edgeHighlight: 0.55,
  glow: 0.5,
  specularAngle: 45,
  blur: 14,
  saturate: 180,
};

export default function Home() {
  const [openApps, setOpenApps] = useState([]);
  const [minimizedApps, setMinimizedApps] = useState([]);
  const [maximizedApps, setMaximizedApps] = useState([]);
  const [activeAppId, setActiveAppId] = useState(null);
  const [activeErrorApp, setActiveErrorApp] = useState(null);
  const errorTriggerRef = useRef(null);

  const handleOpenApp = (id) => {
    if (!openApps.includes(id)) {
      setOpenApps((prev) => [...prev, id]);
    }
    // Restore if minimized
    if (minimizedApps.includes(id)) {
      setMinimizedApps((prev) => prev.filter((appId) => appId !== id));
    }
    setActiveAppId(id);
  };

  const handleCloseApp = (id) => {
    setOpenApps((prev) => prev.filter((appId) => appId !== id));
    setMinimizedApps((prev) => prev.filter((appId) => appId !== id));
    setMaximizedApps((prev) => prev.filter((appId) => appId !== id));
    if (activeAppId === id) {
      // Set the last opened app as active
      const remaining = openApps.filter((appId) => appId !== id);
      setActiveAppId(remaining.length > 0 ? remaining[remaining.length - 1] : null);
    }
  };

  const handleMinimizeApp = (id) => {
    setMinimizedApps((prev) => [...prev, id]);
    if (activeAppId === id) {
      const remaining = openApps.filter((appId) => appId !== id && !minimizedApps.includes(appId));
      setActiveAppId(remaining.length > 0 ? remaining[remaining.length - 1] : null);
    }
  };

  const handleMaximizeApp = (id) => {
    if (maximizedApps.includes(id)) {
      setMaximizedApps((prev) => prev.filter((appId) => appId !== id));
    } else {
      setMaximizedApps((prev) => [...prev, id]);
    }
  };

  const handleFocusApp = (id) => {
    setActiveAppId(id);
  };

  const handleShowError = (id, triggerElement) => {
    errorTriggerRef.current = triggerElement;
    setActiveErrorApp(id);
  };

  const handleDismissError = () => {
    setActiveErrorApp(null);
    requestAnimationFrame(() => errorTriggerRef.current?.focus());
  };

  const renderAppContent = (id) => {
    switch (id) {
      case 'notes':
        return <NotesApp />;
      case 'photos':
        return <PhotosApp />;
      case 'miribeth':
        return <MiribethCaseStudy />;
      case 'sercesync':
        return <SerceSyncCaseStudy />;
      case 'contact-experiment':
        return <ContactExperimentBrowser />;
      case 'snake':
        return <SnakeGame />;
      default:
        return <div className="p-5 text-white/50">Content Not Found.</div>;
    }
  };

  return (
    <div className="desktop-compositor relative w-screen h-screen overflow-hidden bg-black select-none">
      {/* Background wallpaper layer */}
      <div className="wallpaper-container absolute inset-0 z-0">
        <div
          className="wallpaper w-full h-full bg-no-repeat bg-cover"
          style={{ backgroundImage: 'url("/assets/wallpaper.png")' }}
        />
        {/* Subtle animated ambient spotlight highlights */}
        <div className="ambient-light light-1" />
        <div className="ambient-light light-2" />
      </div>

      <DesktopGrid apps={DESKTOP_PROJECTS} onOpenApp={handleOpenApp} />

      {/* Container for active draggable windows */}
      <div className="windows-container absolute inset-0 z-20 pointer-events-none">
        {openApps.map((id, index) => {
          const isActive = activeAppId === id;
          const isMinimized = minimizedApps.includes(id);
          const isMaximized = maximizedApps.includes(id);

          return (
            <Window
              key={id}
              id={id}
              title={APP_TITLES[id] ?? 'Application'}
              isActive={isActive}
              isMinimized={isMinimized}
              isMaximized={isMaximized}
              onClose={() => handleCloseApp(id)}
              onMinimize={() => handleMinimizeApp(id)}
              onMaximize={() => handleMaximizeApp(id)}
              onFocus={() => handleFocusApp(id)}
              defaultLeft={100 + index * 30}
              defaultTop={80 + index * 25}
              defaultWidth={id === 'miribeth' || id === 'sercesync' || id === 'contact-experiment' ? 1080 : id === 'photos' ? 820 : id === 'snake' ? 600 : id === 'notes' ? 760 : 640}
              defaultHeight={id === 'miribeth' || id === 'sercesync' || id === 'contact-experiment' ? 720 : id === 'photos' ? 640 : id === 'snake' ? 620 : id === 'notes' ? 520 : 460}
              fitViewport={id === 'miribeth' || id === 'sercesync' || id === 'contact-experiment' || id === 'snake' || id === 'photos'}
              centerOnMount={id === 'miribeth' || id === 'sercesync' || id === 'contact-experiment' || id === 'snake' || id === 'photos'}
              settings={DEFAULT_SETTINGS}
            >
              {renderAppContent(id)}
            </Window>
          );
        })}
      </div>

      {/* Spring animated macOS Dock */}
      <Dock
        settings={DEFAULT_SETTINGS}
        onOpenApp={handleOpenApp}
        onShowError={handleShowError}
      />

      <AppErrorDialog
        appId={activeErrorApp}
        onDismiss={handleDismissError}
      />
    </div>
  );
}
