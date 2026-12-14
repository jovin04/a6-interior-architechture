"use client";
import Link from "next/link";

// Shown if something breaks while a page loads, such as the database being unreachable
export default function Error({ reset }) {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 pb-16 pt-32 text-center">
      <div>
        <div className="mx-auto mb-8 h-px w-24 bg-gold" />
        <h1 className="text-3xl md:text-5xl">Something went wrong</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-white/70">
          We could not load this page. Please try again, or come back in a few minutes.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button onClick={() => reset()} className="btn btn-gold">Try again</button>
          <Link href="/" className="btn">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
