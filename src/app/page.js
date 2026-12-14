import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import { Intro, Categories, Services, Stats, Process, EnquiryBanner } from "@/components/HomeSections";
import LatestProjects from "@/components/LatestProjects";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Categories />
      <Services />
      <LatestProjects />
      <Stats />
      <Process />
      <Testimonials />
      <EnquiryBanner />
    </>
  );
}
