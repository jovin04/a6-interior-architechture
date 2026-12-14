import path from "path";
import { readFile } from "fs/promises";
import { uploadDir } from "@/lib/uploads";

const TYPES = { ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".gif": "image/gif", ".avif": "image/avif" };

// Serves the photos uploaded through the admin panel
export async function GET(_request, { params }) {
  const { path: parts } = await params;
  const name = parts[0];
  const type = TYPES[path.extname(name || "").toLowerCase()];
  if (parts.length !== 1 || !/^[\w.-]+$/.test(name) || !type) return new Response("Not found", { status: 404 });

  try {
    const file = await readFile(path.join(uploadDir(), name));
    return new Response(file, { headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
