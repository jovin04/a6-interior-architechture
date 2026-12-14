import Link from "next/link";
import { pool } from "@/lib/db";
import { DeleteButton } from "@/components/AdminControls";

export default async function ProjectsAdmin() {
  const [projects] = await pool.query("SELECT id, name, category, type, image, published, project_date AS date FROM projects ORDER BY project_date DESC");

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-4xl">Projects</h1>
        <Link href="/admin/projects/new" className="btn btn-gold">Add project</Link>
      </div>
      {projects.length === 0 && <p className="text-white/70">No projects yet. Click “Add project”.</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-b border-gold/20">
                <td className="py-4 pr-4"><div className="photo h-14 w-20" style={{ backgroundImage: `url(${p.image})` }} /></td>
                <td className="pr-4">{p.name}</td>
                <td className="pr-4 capitalize text-gold">{p.category} · {p.type}</td>
                <td className="pr-4">{p.date}</td>
                <td className="pr-4">{p.published ? "Published" : "Draft"}</td>
                <td className="pr-4"><Link href={`/admin/projects/${p.id}`} className="text-gold">Edit</Link></td>
                <td><DeleteButton id={p.id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
