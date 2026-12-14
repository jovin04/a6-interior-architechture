"use client";
import { useState } from "react";
import { testimonials } from "@/data/home";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  return (
    <section className="section text-center">
      <div className="wrap">
        <h2 className="title">What clients say</h2>
        <blockquote className="font-heading text-3xl">“{t.quote}”</blockquote>
        <p className="mt-4 text-gold">{t.name}</p>
        <button className="btn mt-8" onClick={() => setI((i + 1) % testimonials.length)}>Next review</button>
      </div>
    </section>
  );
}
