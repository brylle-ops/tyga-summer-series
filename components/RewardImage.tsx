"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** The card shows a cropped photo; the full picture lives next to it as "<name>-full.webp" (falls back to the same file). */
const fullOf = (src: string) => src.replace(/\.webp$/, "-full.webp");

/**
 * Reward photo with a "view full photo" action.
 * PC: hover zooms the photo and shows a hint. Phone: tap opens the whole picture. Tap/click anywhere or press Esc to close.
 */
export function RewardImage({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(fullOf(src));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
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
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={full} alt={alt} onError={() => setFull(src)} />
          <button type="button" className="lightbox-x" onClick={() => setOpen(false)} aria-label="Close photo">×</button>
        </div>,
        document.body,
      )}
    </>
  );
}
