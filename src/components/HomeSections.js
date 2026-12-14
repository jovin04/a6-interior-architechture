import Link from "next/link";
import { categories, services, projects, stats, steps } from "@/data/home";

const bg = (url) => ({ backgroundImage: `url(${url})` });

export function Intro() {
  return (
    <section className="section bg-ivory text-ink">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="title">Design and build, thought through together</h2>
          <p className="mb-8 text-lg">We plan, design and deliver homes and commercial spaces that look good and work every day.</p>
          <Link href="/about" className="btn">About us</Link>
        </div>
        <div className="photo h-[460px] border border-gold" style={bg("/images/intro.jpg")} />
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className="grid md:grid-cols-2">
      {categories.map((c) => (
        <Link key={c.name} href={c.href} className="photo flex h-[520px] items-end" style={bg(c.image)}>
          <span className="w-full bg-gradient-to-t from-ink p-10 font-heading text-4xl hover:text-gold">{c.name}</span>
        </Link>
      ))}
    </section>
  );
}

export function Services() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="title">What we do</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([name, text]) => (
            <div key={name} className="border-t border-gold pt-6">
              <h3 className="mb-3 text-2xl">{name}</h3>
              <p className="text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LatestProjects() {
  return (
    <section className="section bg-coal">
      <div className="wrap">
        <h2 className="title">Featured projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.name}>
              <div className="photo h-96" style={bg(p.image)} />
              <h3 className="mt-4 text-2xl">{p.name}</h3>
              <p className="text-gold">{p.type}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="border-y border-gold/40 py-16">
      <div className="wrap grid grid-cols-2 gap-8 text-center md:grid-cols-4">
        {stats.map(([n, label]) => (
          <div key={label}><p className="font-heading text-6xl text-gold">{n}</p><p>{label}</p></div>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section bg-ivory text-ink">
      <div className="wrap">
        <h2 className="title">Our process</h2>
        <ol className="grid gap-8 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s} className="border-t border-golddark pt-5">
              <span className="text-3xl text-golddark">{i + 1}</span>
              <h3 className="text-2xl">{s}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function EnquiryBanner() {
  return (
    <section className="photo" style={bg("/images/cta.jpg")}>
      <div className="section bg-ink/70 px-6 text-center">
        <h2 className="title">Tell us about your space</h2>
        <Link href="/contact" className="btn btn-gold">Book a consultation</Link>
      </div>
    </section>
  );
}
