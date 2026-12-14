import Link from "next/link";

// Reusable top banner for inner pages (About, listings, Contact...)
export default function PageBanner({ title, image, crumb }) {
  return (
    <section className="photo relative flex min-h-[55vh] items-end" style={{ backgroundImage: `url(${image})` }}>
      <div className="absolute inset-0 bg-ink/60" />
      <div className="wrap relative w-full pb-14 pt-32">
        <p className="mb-3 text-sm tracking-widest text-gold">
          <Link href="/">HOME</Link> / {crumb || title.toUpperCase()}
        </p>
        <h1 className="text-[42px] md:text-[56px]">{title}</h1>
      </div>
    </section>
  );
}
