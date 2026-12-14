import path from "path";
import { mkdir, writeFile } from "fs/promises";
import { isAdmin } from "@/lib/auth";
import { uploadDir } from "@/lib/uploads";

const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif" };

export async function POST(request) {
  if (!(await isAdmin())) return Response.json({ error: "Not allowed" }, { status: 401 });

  const file = (await request.formData()).get("file");
  if (!file || typeof file === "string") return Response.json({ error: "Please choose an image" }, { status: 400 });
  if (!TYPES[file.type]) return Response.json({ error: "Use a JPG, PNG, WebP or AVIF image" }, { status: 400 });
  if (file.size > 10_000_000) return Response.json({ error: "Image too large (max 10 MB)" }, { status: 400 });

  let buffer = Buffer.from(await file.arrayBuffer());
  let ext = TYPES[file.type];

  // Shrink big phone photos and convert to WebP so pages load fast
  try {
    const sharp = (await import("sharp")).default;
    buffer = await sharp(buffer).rotate().resize({ width: 2200, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    ext = "webp";
  } catch {
    // sharp not available: keep the original file
  }

  const name = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  await mkdir(uploadDir(), { recursive: true });
  await writeFile(path.join(uploadDir(), name), buffer);
  return Response.json({ url: `/uploads/${name}` });
}
