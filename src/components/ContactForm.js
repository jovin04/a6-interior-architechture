"use client";
import { useState } from "react";
import { projectTypes, budgets } from "@/data/contact";
import Link from "next/link";

const field = "w-full border-b border-gold/60 bg-transparent py-3 text-white outline-none placeholder:text-white/50 focus:border-goldlight";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      e.target.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <input name="name" required placeholder="Your name" className={field} />
      <input name="phone" required placeholder="Phone number" className={field} />
      <input name="email" type="email" required placeholder="Email address" className={field} />
      <input name="location" placeholder="Project location" className={field} />
      <select name="projectType" required defaultValue="" className={field}>
        <option value="" disabled className="text-ink">Project type</option>
        {projectTypes.map((t) => <option key={t} className="text-ink">{t}</option>)}
      </select>
      <select name="budget" defaultValue="" className={field}>
        <option value="" disabled className="text-ink">Budget range</option>
        {budgets.map((b) => <option key={b} className="text-ink">{b}</option>)}
      </select>
      <textarea name="message" required rows={4} placeholder="Tell us about your project" className={`${field} sm:col-span-2`} />
      {/* Hidden spam trap: real visitors never fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      <label className="flex items-start gap-3 text-sm text-white/70 sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-1 accent-[#C9A24B]" />
        I agree to be contacted about my enquiry and accept the <Link href="/privacy-policy" className="text-gold underline">privacy policy</Link>.
      </label>
      <div className="sm:col-span-2">
        <button disabled={status === "sending"} className="btn btn-gold">
          {status === "sending" ? "Sending..." : "Send enquiry"}
        </button>
        {status === "done" && <p className="mt-4 text-gold">Thank you. We will contact you soon.</p>}
        {status === "error" && <p className="mt-4 text-red-400">Something went wrong. Please try again.</p>}
      </div>
    </form>
  );
}
