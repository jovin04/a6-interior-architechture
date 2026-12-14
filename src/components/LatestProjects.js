import Link from "next/link";
import { getLatestProjects } from "@/lib/projects";

export default async function LatestProjects() {
  const latest = await getLatestProjects(4);
  if (latest.length === 0) return null;

  return (
    <section className="section bg-coal">
      <div className="wrap">
        <h2 className="title">Latest projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {latest.map((p) => (
            <Link key={p.slug} href={`/projects/${p.category}/${p.slug}`} className="group block">
              <div className="overflow-hidden">
                <div className="photo h-96 transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${p.image})` }} />
              </div>
              <h3 className="mt-4 text-2xl group-hover:text-gold">{p.name}</h3>
              <p className="capitalize text-gold">{p.category}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
