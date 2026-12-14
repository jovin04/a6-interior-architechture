import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import ProjectListing from "@/components/ProjectListing";
import { EnquiryBanner } from "@/components/HomeSections";
import { categoryInfo } from "@/data/projects";
import { getProjects } from "@/lib/projects";

export async function generateMetadata({ params }) {
  const { category } = await params;
  const info = categoryInfo[category];
  return { title: info ? `${info.title} | Your Studio` : "Projects" };
}

export default async function ListingPage({ params }) {
  const { category } = await params;
  const info = categoryInfo[category];
  if (!info) notFound();

  const list = await getProjects(category);

  return (
    <>
      <PageBanner title={info.title} image={info.banner} crumb="PROJECTS" />
      <section className="wrap pt-12">
        <p className="max-w-2xl text-lg text-white/70">{info.intro}</p>
      </section>
      <ProjectListing projects={list} types={info.types} />
      <EnquiryBanner />
    </>
  );
}
