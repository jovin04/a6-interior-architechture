"use client";
import { useEffect, useState } from "react";

// Mixed-size grid with a full-screen viewer
export default function Gallery({ images }) {
  const [open, setOpen] = useState(null);
  const go = (d) => setOpen((i) => (i + d + images.length) % images.length);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-3">
        {images.map((src, i) => (
          <button key={src} onClick={() => setOpen(i)} aria-label={`Open image ${i + 1}`}
            className={`photo overflow-hidden transition hover:opacity-80 ${i % 5 === 0 ? "col-span-2 row-span-2 md:col-span-2" : ""}`}
            style={{ backgroundImage: `url(${src})` }} />
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4" onClick={() => setOpen(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[open]} alt="" className="max-h-[85vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button onClick={() => setOpen(null)} className="absolute right-6 top-6 text-3xl text-gold" aria-label="Close">✕</button>
          {images.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-4 text-5xl text-gold" aria-label="Previous">‹</button>
              <button onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-4 text-5xl text-gold" aria-label="Next">›</button>
            </>
          )}
        </div>
      )}
    </>
  );
}
