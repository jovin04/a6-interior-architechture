"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const FIRST_LOAD = 2200; // counter time on a refresh or first visit (milliseconds)
const NAVIGATION = 800; // counter time when moving between pages (milliseconds)
const SKIP_IF_REDUCED_MOTION = true; // set to false to show it even when the device asks for less motion
const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const SPLIT = `transform 900ms ${EASE} 450ms`;

export default function Preloader() {
  const pathname = usePathname();
  const isFirst = useRef(true);
  const duration = isFirst.current ? FIRST_LOAD : NAVIGATION;

  useEffect(() => {
    isFirst.current = false;
  }, [pathname]);

  // A new key restarts the animation every time the page changes
  return <Curtain key={pathname} duration={duration} />;
}

function Curtain({ duration }) {
  const [phase, setPhase] = useState("loading"); // loading, exit, done
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);

  // Count from 0 to 100
  useEffect(() => {
    if (SKIP_IF_REDUCED_MOTION && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    document.body.style.overflow = "hidden"; // no scrolling while loading
    const fadeIn = setTimeout(() => setReady(true), 60);
    const start = performance.now();
    let raf, next;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100)); // fast start, slow finish
      if (t < 1) raf = requestAnimationFrame(tick);
      else next = setTimeout(() => setPhase("exit"), 350);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      clearTimeout(fadeIn);
      clearTimeout(next);
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [duration]);

  // Open the curtains, then remove the preloader
  useEffect(() => {
    if (phase !== "exit") return;
    document.body.style.overflow = "";
    const t = setTimeout(() => setPhase("done"), 1400);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "done") return null;
  const exit = phase === "exit";

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[100]" style={{ pointerEvents: exit ? "none" : "auto" }}>
      {/* Two black halves that slide apart */}
      <div className="absolute inset-x-0 top-0 h-1/2 bg-ink" style={{ transform: exit ? "translateY(-100%)" : "none", transition: SPLIT }} />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-ink" style={{ transform: exit ? "translateY(100%)" : "none", transition: SPLIT }} />

      {/* Content fades out first */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6" style={{ opacity: exit ? 0 : 1, transition: "opacity 450ms ease" }}>
        <p
          className="font-heading text-5xl text-gold md:text-7xl"
          style={{
            letterSpacing: ready ? "0.12em" : "0.3em",
            opacity: ready ? 1 : 0,
            transform: ready ? "none" : "translateY(12px)",
            transition: "all 1400ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          A6 Interior & Architecture
        </p>
        <div className="mt-8 h-px w-64 bg-gold/25 md:w-96">
          <div className="h-full origin-left bg-gold" style={{ transform: `scaleX(${count / 100})` }} />
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.4em] text-white/60" style={{ opacity: ready ? 1 : 0, transition: "opacity 1400ms ease 400ms" }}>
          Interiors &amp; Architecture
        </p>
        <p className="absolute bottom-8 right-6 font-heading text-5xl tabular-nums text-gold/80 md:bottom-12 md:right-12 md:text-7xl">
          {String(count).padStart(3, "0")}
        </p>
      </div>
    </div>
  );
}
