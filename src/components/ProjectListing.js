"use client";
import { useState } from "react";
import Link from "next/link";

const STEP = 6;

export default function ProjectListing({ projects, types }) {
  const [type, setType] = useState("All");
  const [location, setLocation] = useState("All");
  const [shown, setShown] = useState(STEP);

  const locations = [...new Set(projects.map((p) => p.location))];
  const filtered = projects
    .filter((p) => type === "All" || p.type === type)
    .filter((p) => location === "All" || p.location === location)
    .sort((a, b) => b.date.localeCompare(a.date));

  const pick = (setter) => (value) => { setter(value); setShown(STEP); };

  return (
    <>
      {/* 2. Filter bar */}
      <section className="border-b border-gold/40 py-6">
        <div className="wrap flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {["All", ...types].map((t) => (
              <button key={t} onClick={() => pick(setType)(t)} className={`btn ${type === t ? "btn-gold" : ""}`}>{t}</button>
            ))}
          </div>
          <select value={location} onChange={(e) => pick(setLocation)(e.target.value)} className="border border-gold bg-ink px-4 py-3">
            <option value="All">All locations</option>
            {locations.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
      </section>

      {/* 3. Project grid */}
      <section className="section">
        <div className="wrap">
          {filtered.length === 0 ? (
            <p className="py-20 text-center text-xl text-white/70">No projects match these filters yet.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.slice(0, shown).map((p) => (
                <Link key={p.slug} href={`/projects/${p.category}/${p.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <div className="photo h-80 transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${p.image})` }} />
                  </div>
                  <h3 className="mt-4 text-2xl group-hover:text-gold">{p.name}</h3>
                  <p className="text-gold">{p.type} · {p.location}</p>
                </Link>
              ))}
            </div>
          )}
          {shown < filtered.length && (
            <div className="mt-14 text-center">
              <button onClick={() => setShown(shown + STEP)} className="btn">Load more</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
