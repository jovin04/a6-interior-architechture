"use server";
import crypto from "crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSession, clearSession, isAdmin } from "@/lib/auth";
import { pool } from "@/lib/db";

const same = (a, b) => {
  const h = (s) => crypto.createHash("sha256").update(String(s ?? "")).digest();
  return crypto.timingSafeEqual(h(a), h(b));
};

// Simple brake against password guessing: 5 wrong tries per 15 minutes per visitor
const attempts = new Map();
const WINDOW = 15 * 60 * 1000;
const recent = (ip) => (attempts.get(ip) || []).filter((t) => Date.now() - t < WINDOW);

export async function login(formData) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (recent(ip).length >= 5) redirect("/admin/login?error=2");

  const ok = same(formData.get("email"), process.env.ADMIN_EMAIL) & same(formData.get("password"), process.env.ADMIN_PASSWORD);
  if (!ok) {
    attempts.set(ip, [...recent(ip), Date.now()]);
    redirect("/admin/login?error=1");
  }
  attempts.delete(ip);
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await clearSession();
  redirect("/admin/login");
}

export async function saveProject(data) {
  if (!(await isAdmin())) return { error: "Not allowed" };
  if (!data.name?.trim() || !data.slug?.trim()) return { error: "Name and slug are required" };
  if (!["commercial", "residential"].includes(data.category)) return { error: "Choose a category" };

  const text = (v, n) => (v == null || v === "" ? null : String(v).slice(0, n));
  const row = {
    name: data.name.trim().slice(0, 200), slug: data.slug.trim().slice(0, 160), category: data.category,
    type: text(data.type, 80), location: text(data.location, 120), area: text(data.area, 80),
    client: text(data.client, 160), scope: text(data.scope, 200), status: text(data.status, 40),
    project_date: data.date, image: text(data.image, 500),
    gallery: JSON.stringify((data.gallery || []).filter((u) => typeof u === "string")),
    highlights: JSON.stringify((data.highlights || []).map((h) => String(h).trim()).filter(Boolean)),
    overview: text(data.overview, 5000), brief: text(data.brief, 5000),
    challenge: text(data.challenge, 5000), solution: text(data.solution, 5000),
    testimonial_quote: text(data.testimonial_quote, 2000), testimonial_name: text(data.testimonial_name, 160),
    published: data.published ? 1 : 0,
  };

  try {
    if (data.id) await pool.query("UPDATE projects SET ? WHERE id = ?", [row, Number(data.id)]);
    else await pool.query("INSERT INTO projects SET ?", [row]);
  } catch (err) {
    return { error: err.code === "ER_DUP_ENTRY" ? "That slug is already used" : "Could not save the project" };
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteProject(formData) {
  if (!(await isAdmin())) return;
  await pool.query("DELETE FROM projects WHERE id = ?", [Number(formData.get("id"))]);
  revalidatePath("/", "layout");
}

export async function setEnquiryStatus(formData) {
  if (!(await isAdmin())) return;
  const status = ["new", "contacted", "closed"].includes(formData.get("status")) ? formData.get("status") : "new";
  await pool.query("UPDATE enquiries SET status = ? WHERE id = ?", [status, Number(formData.get("id"))]);
  revalidatePath("/admin", "layout");
}
