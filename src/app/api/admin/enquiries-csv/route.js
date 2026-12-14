import { isAdmin } from "@/lib/auth";
import { pool } from "@/lib/db";

// Downloads all enquiries as a CSV file that opens in Excel
const cell = (v) => {
  let s = String(v ?? "");
  if (/^[=+\-@]/.test(s)) s = "'" + s; // stops spreadsheet formulas from running
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  if (!(await isAdmin())) return new Response("Not allowed", { status: 401 });
  const [rows] = await pool.query("SELECT * FROM enquiries ORDER BY created_at DESC");
  const head = ["Date", "Name", "Phone", "Email", "Location", "Project type", "Budget", "Status", "Message"];
  const lines = rows.map((e) => [e.created_at, e.name, e.phone, e.email, e.location, e.project_type, e.budget, e.status, e.message].map(cell).join(","));
  return new Response("\uFEFF" + [head.map(cell).join(","), ...lines].join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="enquiries.csv"' },
  });
}
