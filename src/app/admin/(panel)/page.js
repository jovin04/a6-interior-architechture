import Link from "next/link";
import { pool } from "@/lib/db";

export default async function Dashboard() {
  const [[p]] = await pool.query("SELECT COUNT(*) AS total, COALESCE(SUM(published = 1), 0) AS live FROM projects");
  const [[e]] = await pool.query("SELECT COUNT(*) AS total, COALESCE(SUM(status = 'new'), 0) AS fresh FROM enquiries");
  const [recent] = await pool.query("SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 5");

  const cards = [
    ["Projects", p.total, "/admin/projects"],
    ["Published", Number(p.live), "/admin/projects"],
    ["Drafts", p.total - Number(p.live), "/admin/projects"],
    ["New enquiries", Number(e.fresh), "/admin/enquiries"],
  ];

  return (
    <>
      <h1 className="mb-8 text-4xl">Dashboard</h1>
      <div className="mb-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(([label, value, href]) => (
          <Link key={label} href={href} className="border border-gold/40 bg-coal p-6 hover:border-gold">
            <p className="font-heading text-5xl text-gold">{value}</p>
            <p className="mt-2 text-white/70">{label}</p>
          </Link>
        ))}
      </div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl">Latest enquiries</h2>
        <Link href="/admin/enquiries" className="text-gold">View all</Link>
      </div>
      {recent.length === 0 && <p className="text-white/70">No enquiries yet.</p>}
      {recent.map((r) => (
        <div key={r.id} className="border-b border-gold/20 py-3">
          <p>{r.name} <span className="text-gold">· {r.project_type}</span></p>
          <p className="text-sm text-white/60">{r.phone} · {r.email}</p>
        </div>
      ))}
    </>
  );
}
