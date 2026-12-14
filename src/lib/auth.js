import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const key = () => new TextEncoder().encode(process.env.ADMIN_SECRET);
const NAME = "admin_session";

export async function createSession() {
  const token = await new SignJWT({ admin: true })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(key());
  (await cookies()).set(NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function isAdmin() {
  try {
    const token = (await cookies()).get(NAME)?.value;
    if (!token) return false;
    await jwtVerify(token, key());
    return true;
  } catch {
    return false;
  }
}

export async function clearSession() {
  (await cookies()).delete(NAME);
}
