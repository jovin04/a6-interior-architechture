import { pool } from "@/lib/db";
import { StatusSelect } from "@/components/AdminControls";

export default async function EnquiriesAdmin() {
  const [list] = await pool.query("SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 200");

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-4xl">Enquiries</h1>
        <a href="/api/admin/enquiries-csv" className="btn">Export CSV</a>
      </div>
      {list.length === 0 && <p className="text-white/70">No enquiries yet.</p>}
      <div className="space-y-4">
        {list.map((e) => (
          <div key={e.id} className="border border-gold/30 bg-coal p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl">{e.name}</h2>
              <StatusSelect id={e.id} status={e.status} />
            </div>
            <p className="mt-1 text-sm text-white/60">{e.created_at}</p>
            <p className="mt-2 text-gold">{e.project_type} · {e.budget} · {e.location}</p>
            <p className="mt-1 text-white/70">{e.phone} · {e.email}</p>
            <p className="mt-3 whitespace-pre-line">{e.message}</p>
          </div>
        ))}
      </div>
    </>
  );
}
