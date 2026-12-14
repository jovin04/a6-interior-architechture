import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { logout } from "@/app/admin/actions";

export const metadata = { title: "Admin | Your Studio", robots: "noindex" };

export default async function PanelLayout({ children }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <div className="min-h-screen bg-ink md:flex">
      <aside className="flex flex-wrap gap-6 border-b border-gold/40 bg-coal p-6 md:w-60 md:flex-col md:border-b-0 md:border-r">
        <p className="font-heading text-2xl text-gold">Admin</p>
        <Link href="/admin" className="hover:text-gold">Dashboard</Link>
        <Link href="/admin/projects" className="hover:text-gold">Projects</Link>
        <Link href="/admin/enquiries" className="hover:text-gold">Enquiries</Link>
        <Link href="/" target="_blank" className="hover:text-gold">View website</Link>
        <form action={logout}><button className="text-white/60 hover:text-gold">Log out</button></form>
      </aside>
      <div className="min-w-0 flex-1 p-6 md:p-10">{children}</div>
    </div>
  );
}
