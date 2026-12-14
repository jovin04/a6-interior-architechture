import { connection } from "next/server";
import { pool } from "./db";

const list = (v) => {
  try {
    const a = JSON.parse(v || "[]");
    return Array.isArray(a) ? a : [];
  } catch {
    return [];
  }
};
const shape = (r) => ({ ...r, gallery: list(r.gallery), highlights: list(r.highlights), published: !!r.published });
const COLS = "*, project_date AS date";

// The public website reads published projects from MySQL at request time
export async function getProjects(category) {
  await connection();
  const [rows] = category
    ? await pool.query(`SELECT ${COLS} FROM projects WHERE published = 1 AND category = ? ORDER BY project_date DESC`, [category])
    : await pool.query(`SELECT ${COLS} FROM projects WHERE published = 1 ORDER BY project_date DESC`);
  return rows.map(shape);
}

export async function getLatestProjects(count = 4) {
  await connection();
  const [rows] = await pool.query(`SELECT ${COLS} FROM projects WHERE published = 1 ORDER BY project_date DESC LIMIT ?`, [count]);
  return rows.map(shape);
}

export async function getProject(category, slug) {
  await connection();
  const [rows] = await pool.query(`SELECT ${COLS} FROM projects WHERE published = 1 AND category = ? AND slug = ? LIMIT 1`, [category, slug]);
  return rows[0] ? shape(rows[0]) : null;
}

// Other projects from the same category
export async function getRelated(project, count = 3) {
  await connection();
  const [rows] = await pool.query(
    `SELECT ${COLS} FROM projects WHERE published = 1 AND category = ? AND slug <> ? ORDER BY project_date DESC LIMIT ?`,
    [project.category, project.slug, count]
  );
  return rows.map(shape);
}

// Previous (newer) and next (older) project in the same category
export async function getNeighbours(project) {
  await connection();
  const [rows] = await pool.query(
    "SELECT slug, name, category FROM projects WHERE published = 1 AND category = ? ORDER BY project_date DESC",
    [project.category]
  );
  const i = rows.findIndex((p) => p.slug === project.slug);
  return { newer: rows[i - 1] || null, older: rows[i + 1] || null };
}
