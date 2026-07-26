'use client';

import { ArrowLeft, ArrowRight, LockKeyhole, RotateCw } from 'lucide-react';
import { useState } from 'react';

export default function ContactExperimentBrowser() {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div
      className="absolute inset-0 flex min-h-0 flex-col bg-[#f3f3f5] text-[#252529]"
      aria-label="Contact Page browser"
    >
      <div className="contact-browser-toolbar flex h-12 shrink-0 items-center gap-2 border-b border-black/10 bg-[#e9e9eb] px-3 shadow-[0_1px_0_rgba(255,255,255,0.7)_inset]">
        <div className="contact-browser-history flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            disabled
            aria-label="Go back"
            className="contact-browser-control grid size-8 place-items-center rounded-lg text-black/25"
          >
            <ArrowLeft size={16} strokeWidth={2} />
          </button>
          <button
            type="button"
            disabled
            aria-label="Go forward"
            className="contact-browser-control grid size-8 place-items-center rounded-lg text-black/25"
          >
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </div>

        <div className="flex min-w-0 flex-1 justify-center">
          <div className="contact-browser-address flex h-8 w-full max-w-xl items-center justify-center gap-1.5 rounded-lg border border-black/[0.07] bg-white/75 px-10 text-[12px] font-medium text-black/65 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_1px_0_rgba(255,255,255,0.8)_inset]">
            <LockKeyhole size={11} strokeWidth={2.2} aria-hidden="true" />
            <span className="truncate">localhost/contact/</span>
          </div>
        </div>

        <button
          type="button"
          title="Reload Contact Page"
          aria-label="Reload Contact Page"
          onClick={() => setReloadKey((key) => key + 1)}
          className="contact-browser-control grid size-8 shrink-0 place-items-center rounded-lg text-black/60 transition-colors hover:bg-black/[0.07] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
        >
          <RotateCw size={15} strokeWidth={2} />
        </button>
      </div>

      <div className="min-h-0 flex-1 bg-[#f1f0ec]">
        <iframe
          key={reloadKey}
          src="/contact/index.html"
          title="Contact Page"
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin"
          className="block h-full w-full border-0"
        />
      </div>
    </div>
  );
}
