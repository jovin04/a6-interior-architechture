import { login } from "../actions";

export const metadata = { title: "Admin login", robots: "noindex" };

export default async function LoginPage({ searchParams }) {
  const { error } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink p-6">
      <form action={login} className="w-full max-w-sm space-y-6 border border-gold/40 bg-coal p-8">
        <h1 className="text-3xl text-gold">Admin login</h1>
        <input name="email" type="email" required placeholder="Email" className="w-full border-b border-gold/60 bg-transparent py-3 outline-none" />
        <input name="password" type="password" required placeholder="Password" className="w-full border-b border-gold/60 bg-transparent py-3 outline-none" />
        {error === "1" && <p className="text-red-400">Wrong email or password.</p>}
        {error === "2" && <p className="text-red-400">Too many attempts. Please wait 15 minutes.</p>}
        <button className="btn btn-gold w-full">Sign in</button>
      </form>
    </div>
  );
}
