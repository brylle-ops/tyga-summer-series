"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** The card shows a cropped photo; the full picture lives next to it as "<name>-full.webp" (falls back to the same file). */
const fullOf = (src: string) => src.replace(/\.webp$/, "-full.webp");

/**
 * Reward photo with a "view full photo" action.
 * PC: hover zooms the photo and shows a hint. Phone: tap opens the whole picture. Tap/click anywhere or press Esc to close.
 */
export function RewardImage({ src, alt, extras = [] }: { src: string; alt: string; extras?: string[] }) {
  const [open, setOpen] = useState(false);
  const all = [src, ...extras];
  const [idx, setIdx] = useState(0);
  const [fullFailed, setFullFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const full = fullFailed ? all[idx] : fullOf(all[idx]);

  // With more than one photo, hovering (PC) plays them like a slideshow; moving away goes back to the first.
  useEffect(() => {
    if (!playing || all.length < 2 || open) return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % all.length), 900);
    return () => window.clearInterval(t);
  }, [playing, open, all.length]);
  const stop = () => { setPlaying(false); if (!open) setIdx(0); };
  const go = (n: number) => { setFullFailed(false); setIdx((i) => (i + n + all.length) % all.length); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setIdx(0); } };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      <button type="button" className="photo-btn" onClick={() => setOpen(true)} aria-label={`View full photo: ${alt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="reward-img" src={src} alt={alt} loading="lazy" />
        <span className="photo-hint" aria-hidden="true">View full photo</span>
      </button>
      {open && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => { setOpen(false); setIdx(0); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={full} alt={alt} onError={() => setFullFailed(true)} />
          {all.length > 1 && (
            <>
              <button type="button" className="lightbox-nav prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo">‹</button>
              <button type="button" className="lightbox-nav next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo">›</button>
            </>
          )}
          <button type="button" className="lightbox-x" onClick={() => { setOpen(false); setIdx(0); }} aria-label="Close photo">×</button>
        </div>,
        document.body,
      )}
    </>
  );
}
