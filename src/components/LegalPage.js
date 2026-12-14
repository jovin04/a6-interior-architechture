// Reusable layout for Terms, Privacy and other legal pages
export default function LegalPage({ title, intro, lastUpdated, sections }) {
  return (
    <>
      {/* 1. Title banner */}
      <section className="bg-coal pb-16 pt-40">
        <div className="wrap">
          <h1 className="text-[42px] md:text-[56px]">{title}</h1>
          <p className="mt-4 text-gold">Last updated: {lastUpdated}</p>
        </div>
      </section>

      {/* 2. Content with table of contents */}
      <section className="section bg-ivory text-ink">
        <div className="wrap grid gap-12 lg:grid-cols-[280px_1fr]">
          <nav aria-label="Table of contents" className="self-start lg:sticky lg:top-28">
            <p className="mb-4 text-sm uppercase tracking-widest text-golddark">Contents</p>
            <ol className="space-y-2">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-golddark">{i + 1}. {s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="max-w-3xl">
            {intro && <p className="mb-12 text-lg leading-relaxed">{intro}</p>}
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="mb-12 scroll-mt-28">
                <h2 className="mb-4 text-3xl">{i + 1}. {s.title}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mb-4 text-lg leading-relaxed">{p}</p>
                ))}
                {s.list && (
                  <ul className="mb-4 list-disc space-y-2 pl-6 text-lg">
                    {s.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {s.after?.map((p) => (
                  <p key={p} className="mb-4 text-lg leading-relaxed">{p}</p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
