"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const links = [["Home", "/"], ["About", "/about"], ["Commercial", "/projects/commercial"], ["Residential", "/projects/residential"], ["Contact", "/contact"]];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${solid || open ? "bg-ink" : ""}`}>
      <div className="wrap flex h-20 items-center justify-between">
        <Link href="/" className="font-heading text-2xl text-gold">A6 Interior & Architecture</Link>
        <button className="xl:hidden" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-20 flex-col gap-6 bg-ink p-6 xl:static xl:flex xl:flex-row xl:items-center xl:bg-transparent xl:p-0`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="hover:text-gold">{label}</Link>
          ))}
          <Link href="/contact" className="btn">Book a consultation</Link>
        </nav>
      </div>
    </header>
  );
}
