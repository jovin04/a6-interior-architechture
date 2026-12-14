import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { getProject, getRelated, getNeighbours } from "@/lib/projects";

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const p = await getProject(category, slug);
  return p ? { title: `${p.name} | Your Studio`, description: p.overview || undefined } : { title: "Project" };
}

export default async function ProjectPage({ params }) {
  const { category, slug } = await params;
  const p = await getProject(category, slug);
  if (!p) notFound();

  const [related, { newer, older }] = await Promise.all([getRelated(p), getNeighbours(p)]);

  const facts = [
    ["Client", p.client], ["Location", p.location], ["Area", p.area],
    ["Year", p.date?.slice(0, 4)], ["Scope", p.scope], ["Status", p.status],
  ].filter(([, v]) => v);
  const story = [["The brief", p.brief], ["The challenge", p.challenge], ["The design solution", p.solution]].filter(([, v]) => v);
  const images = p.gallery?.length ? p.gallery : p.image ? [p.image] : [];
  const highlights = p.highlights || [];

  return (
    <>
      {/* 1. Hero */}
      <section className="photo relative flex h-[75vh] items-end" style={{ backgroundImage: `url(${p.image})` }}>
        <div className="absolute inset-0 bg-ink/55" />
        <div className="wrap relative w-full pb-14 pt-32">
          <p className="mb-3 text-sm uppercase tracking-widest text-gold">
            <Link href="/">Home</Link> / <Link href={`/projects/${p.category}`}>{p.category}</Link> / {p.name}
          </p>
          <h1 className="text-[42px] md:text-[64px]">{p.name}</h1>
          <p className="mt-2 capitalize text-gold">{p.category}{p.type ? ` · ${p.type}` : ""}</p>
        </div>
      </section>

      {/* 2. Project facts */}
      {facts.length > 0 && (
        <section className="bg-ivory py-12 text-ink">
          <div className="wrap grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {facts.map(([label, value]) => (
              <div key={label} className="border-t border-golddark pt-3">
                <p className="text-xs uppercase tracking-widest text-golddark">{label}</p>
                <p className="mt-1 text-lg">{value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Overview */}
      <section className="section">
        <div className="wrap max-w-4xl">
          <h2 className="title">Overview</h2>
          {story.length > 0 ? story.map(([label, text]) => (
            <div key={label} className="mb-10">
              <h3 className="mb-3 text-2xl text-gold">{label}</h3>
              <p className="whitespace-pre-line text-lg text-white/80">{text}</p>
            </div>
          )) : <p className="whitespace-pre-line text-lg text-white/80">{p.overview}</p>}
        </div>
      </section>

      {/* 4. Gallery */}
      {images.length > 0 && (
        <section className="section bg-coal">
          <div className="wrap">
            <h2 className="title">Gallery</h2>
            <Gallery images={images} />
          </div>
        </section>
      )}

      {/* 5. Highlights */}
      {highlights.length > 0 && (
        <section className="section bg-ivory text-ink">
          <div className="wrap">
            <h2 className="title">Materials and highlights</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="border-t border-golddark pt-4 text-lg">{h}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 6. Client feedback (only when it exists) */}
      {p.testimonial_quote && (
        <section className="section text-center">
          <div className="wrap max-w-3xl">
            <blockquote className="font-heading text-3xl md:text-4xl">“{p.testimonial_quote}”</blockquote>
            {p.testimonial_name && <p className="mt-6 text-gold">{p.testimonial_name}</p>}
          </div>
        </section>
      )}

      {/* 7. Related projects, previous/next and enquiry */}
      <section className="section bg-coal">
        <div className="wrap">
          {related.length > 0 && (
            <>
              <h2 className="title">More {p.category} projects</h2>
              <div className="grid gap-6 md:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/projects/${r.category}/${r.slug}`} className="group block">
                    <div className="overflow-hidden">
                      <div className="photo h-72 transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${r.image})` }} />
                    </div>
                    <h3 className="mt-4 text-2xl group-hover:text-gold">{r.name}</h3>
                    <p className="text-gold">{r.type} · {r.location}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-gold/40 pt-8">
            {newer ? <Link href={`/projects/${newer.category}/${newer.slug}`} className="btn">← {newer.name}</Link> : <span />}
            <Link href="/contact" className="btn btn-gold">Discuss a similar project</Link>
            {older ? <Link href={`/projects/${older.category}/${older.slug}`} className="btn">{older.name} →</Link> : <span />}
          </div>
        </div>
      </section>
    </>
  );
}
