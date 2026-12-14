"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { slides } from "@/data/home";

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((i + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden">
      {slides.map((s, n) => (
        <div key={s.image} className={`photo absolute inset-0 transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} style={{ backgroundImage: `url(${s.image})` }} />
      ))}
      <div className="absolute inset-0 bg-ink/50" />
      <div className="wrap relative w-full pb-24 pt-32">
        <h1 className="max-w-3xl text-[42px] md:text-[72px]">{slides[i].title}</h1>
        <p className="mt-4 text-lg">Architecture and interiors for commercial and residential clients.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/projects/residential" className="btn btn-gold">View projects</Link>
          <Link href="/contact" className="btn">Book a consultation</Link>
        </div>
        <div className="mt-10 flex gap-3">
          {slides.map((s, n) => (
            <button key={s.image} onClick={() => setI(n)} aria-label={`Show slide ${n + 1}`} className={`h-1 w-12 ${n === i ? "bg-gold" : "bg-white/40"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
