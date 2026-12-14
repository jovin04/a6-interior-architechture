import { notFound } from "next/navigation";
import { pool } from "@/lib/db";
import { ProjectForm } from "@/components/AdminControls";

const list = (v) => {
  try { const a = JSON.parse(v || "[]"); return Array.isArray(a) ? a : []; } catch { return []; }
};

export default async function EditProject({ params }) {
  const { id } = await params;
  let project = {
    name: "", slug: "", category: "commercial", type: "Office", location: "", area: "",
    overview: "", date: new Date().toISOString().slice(0, 10), image: "", gallery: [], published: true,
  };

  if (id !== "new") {
    if (!/^\d+$/.test(id)) notFound();
    const [rows] = await pool.query("SELECT *, project_date AS date FROM projects WHERE id = ?", [Number(id)]);
    if (!rows[0]) notFound();
    project = { ...rows[0], gallery: list(rows[0].gallery), highlights: list(rows[0].highlights), published: !!rows[0].published };
  }

  return (
    <>
      <h1 className="mb-8 text-4xl">{id === "new" ? "Add project" : "Edit project"}</h1>
      <ProjectForm initial={project} />
    </>
  );
}
