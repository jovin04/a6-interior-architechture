"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveProject, deleteProject, setEnquiryStatus } from "@/app/admin/actions";

const input = "w-full border border-gold/40 bg-coal px-4 py-3 outline-none focus:border-gold";
const TYPES = {
  commercial: ["Office", "Retail", "Hospitality", "Healthcare"],
  residential: ["Villa", "Apartment", "Independent house"],
};
const EXTRA = { client: "", scope: "", status: "Completed", brief: "", challenge: "", solution: "", highlights: [], testimonial_quote: "", testimonial_name: "" };
const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function upload(file) {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Upload failed");
  return json.url;
}

export function DeleteButton({ id }) {
  return (
    <form action={deleteProject} onSubmit={(e) => { if (!confirm("Delete this project?")) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <button className="text-red-400">Delete</button>
    </form>
  );
}

export function StatusSelect({ id, status }) {
  return (
    <form action={setEnquiryStatus}>
      <input type="hidden" name="id" value={id} />
      <select name="status" defaultValue={status} onChange={(e) => e.currentTarget.form.requestSubmit()} className="border border-gold/40 bg-ink px-3 py-2 capitalize">
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="closed">Closed</option>
      </select>
    </form>
  );
}

export function ProjectForm({ initial }) {
  const router = useRouter();
  const [p, setP] = useState({ ...EXTRA, ...initial });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const set = (k, v) => setP((x) => ({ ...x, [k]: v }));
  const text = (k, placeholder, extra = "") => (
    <input placeholder={placeholder} className={`${input} ${extra}`} value={p[k] ?? ""} onChange={(e) => set(k, e.target.value)} />
  );
  const area = (k, placeholder, rows = 4) => (
    <textarea rows={rows} placeholder={placeholder} className={`${input} sm:col-span-2`} value={p[k] ?? ""} onChange={(e) => set(k, e.target.value)} />
  );

  async function addImages(files, target) {
    setBusy(true);
    setMsg("Uploading...");
    try {
      const urls = [];
      for (const f of files) urls.push(await upload(f));
      if (target === "cover") set("image", urls[0]);
      else setP((x) => ({ ...x, gallery: [...x.gallery, ...urls] }));
      setMsg("");
    } catch (e) {
      setMsg(e.message);
    }
    setBusy(false);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const res = await saveProject(p);
    if (res?.error) { setMsg(res.error); setBusy(false); return; }
    router.push("/admin/projects");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <input required placeholder="Project name" className={input} value={p.name}
        onChange={(e) => setP((x) => ({ ...x, name: e.target.value, slug: x.id ? x.slug : slugify(e.target.value) }))} />
      <input required placeholder="URL slug" className={input} value={p.slug} onChange={(e) => set("slug", slugify(e.target.value))} />
      <select className={input} value={p.category} onChange={(e) => setP((x) => ({ ...x, category: e.target.value, type: TYPES[e.target.value][0] }))}>
        <option value="commercial">Commercial</option>
        <option value="residential">Residential</option>
      </select>
      <select className={input} value={p.type || ""} onChange={(e) => set("type", e.target.value)}>
        {TYPES[p.category].map((t) => <option key={t}>{t}</option>)}
      </select>
      {text("location", "Location (city)")}
      {text("area", "Area (e.g. 2,400 sq ft)")}
      {text("client", "Client name")}
      {text("scope", "Scope (e.g. Design and execution)")}
      <input type="date" required className={input} value={p.date} onChange={(e) => set("date", e.target.value)} />
      <select className={input} value={p.status || "Completed"} onChange={(e) => set("status", e.target.value)}>
        <option>Completed</option>
        <option>Ongoing</option>
      </select>
      <label className="flex items-center gap-3 sm:col-span-2">
        <input type="checkbox" checked={p.published} onChange={(e) => set("published", e.target.checked)} className="accent-[#C9A24B]" />
        Published (untick to keep as draft)
      </label>

      {area("overview", "Short summary (used for search results and as a fallback)", 3)}
      {area("brief", "The brief")}
      {area("challenge", "The challenge")}
      {area("solution", "The design solution")}
      <textarea rows={5} placeholder="Materials and highlights, one per line" className={`${input} sm:col-span-2`}
        value={(p.highlights || []).join("\n")} onChange={(e) => set("highlights", e.target.value.split("\n"))} />
      {area("testimonial_quote", "Client feedback (leave empty to hide that section)", 3)}
      {text("testimonial_name", "Client feedback: name and role", "sm:col-span-2")}

      <div className="sm:col-span-2">
        <p className="mb-2 text-gold">Cover image (JPG, PNG or WebP, max 10 MB)</p>
        {p.image && <div className="photo mb-3 h-40 w-64" style={{ backgroundImage: `url(${p.image})` }} />}
        <input type="file" accept="image/*" onChange={(e) => e.target.files[0] && addImages([e.target.files[0]], "cover")} />
      </div>

      <div className="sm:col-span-2">
        <p className="mb-2 text-gold">Gallery images (max 10 MB each)</p>
        <div className="mb-3 flex flex-wrap gap-3">
          {p.gallery.map((url) => (
            <div key={url} className="photo relative h-24 w-32" style={{ backgroundImage: `url(${url})` }}>
              <button type="button" onClick={() => set("gallery", p.gallery.filter((u) => u !== url))} className="absolute right-1 top-1 bg-ink px-2 text-sm text-red-400">✕</button>
            </div>
          ))}
        </div>
        <input type="file" accept="image/*" multiple onChange={(e) => addImages([...e.target.files], "gallery")} />
      </div>

      <div className="sm:col-span-2">
        <button disabled={busy} className="btn btn-gold">{busy ? "Please wait..." : "Save project"}</button>
        {msg && <p className="mt-4 text-red-400">{msg}</p>}
      </div>
    </form>
  );
}
