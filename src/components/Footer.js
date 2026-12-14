import Link from "next/link";

const links = [["About", "/about"], ["Commercial projects", "/projects/commercial"], ["Residential projects", "/projects/residential"], ["Contact", "/contact"], ["Terms and conditions", "/terms"], ["Privacy policy", "/privacy-policy"]];

export default function Footer() {
  return (
    <footer className="border-t border-gold/40 py-16">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-heading text-3xl text-gold">A6 Interior & Architecture</p>
          <p className="mt-3 text-white/70">Interiors and architecture for homes and businesses.</p>
        </div>
        <div className="flex flex-col gap-2">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
        <div><p>Office address</p><p>Phone number</p><p>Email address</p></div>
      </div>
      <p className="wrap mt-12 text-sm text-white/50">© {new Date().getFullYear()} A6 Interior & Architecture. All rights reserved.</p>
      {/* Replace with the real WhatsApp number */}
      <a href="https://wa.me/910000000000" className="btn btn-gold fixed bottom-5 right-5 z-40">WhatsApp</a>
    </footer>
  );
}
