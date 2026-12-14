import Link from "next/link";

export const metadata = { title: "Page not found | Your Studio" };

// Shown for any address that does not exist
export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 pb-16 pt-32 text-center">
      <div>
        <p className="font-heading text-[120px] leading-none text-gold md:text-[220px]">404</p>
        <div className="mx-auto my-8 h-px w-24 bg-gold" />
        <h1 className="text-3xl md:text-5xl">This page could not be found</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/70">
          The page may have moved or the address may be wrong. Let us take you somewhere useful.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-gold">Back to home</Link>
          <Link href="/projects/residential" className="btn">View projects</Link>
        </div>
      </div>
    </section>
  );
}
