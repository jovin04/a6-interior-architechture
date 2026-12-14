import nodemailer from "nodemailer";
import { pool } from "@/lib/db";

// Saves each enquiry to the database, then emails it to MAIL_TO.
export async function POST(request) {
  const data = await request.json();

  if (data.website) return Response.json({ ok: true }); // spam trap filled
  if (!data.name || !data.phone || !data.email || !data.message) {
    return Response.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }

  const clean = (v, n = 200) => String(v || "").replace(/[\r\n]+/g, " ").slice(0, n);
  const row = {
    name: clean(data.name), phone: clean(data.phone, 60), email: clean(data.email),
    location: clean(data.location), project_type: clean(data.projectType, 80),
    budget: clean(data.budget, 80), message: String(data.message).slice(0, 5000),
  };

  try {
    await pool.query("INSERT INTO enquiries SET ?", [row]);
  } catch (err) {
    console.error("Save error:", err);
    return Response.json({ ok: false, error: "Could not save" }, { status: 500 });
  }

  // The enquiry is already saved, so an email problem never loses it
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", port: 465, secure: true,
      auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
    });
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: process.env.MAIL_TO,
      replyTo: row.email,
      subject: `New website enquiry from ${row.name}`,
      text: [`Name: ${row.name}`, `Phone: ${row.phone}`, `Email: ${row.email}`, `Location: ${row.location}`,
        `Project type: ${row.project_type}`, `Budget: ${row.budget}`, "", row.message].join("\n"),
    });
  } catch (err) {
    console.error("Mail error:", err);
  }
  return Response.json({ ok: true });
}
