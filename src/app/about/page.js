import PageBanner from "@/components/PageBanner";
import { EnquiryBanner } from "@/components/HomeSections";
import { story, values, founder, team, reasons } from "@/data/about";

export const metadata = { title: "About | Your Studio" };

const bg = (url) => ({ backgroundImage: `url(${url})` });

export default function AboutPage() {
  return (
    <>
      {/* 1. Banner */}
      <PageBanner title="About us" image="/images/about-banner.jpg" />

      {/* 2. Our story */}
      <section className="section bg-ivory text-ink">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <div className="relative h-[520px]">
            <div className="photo absolute left-0 top-0 h-[400px] w-[70%] border border-gold" style={bg("/images/about-story-1.jpg")} />
            <div className="photo absolute bottom-0 right-0 h-[300px] w-[55%] border-8 border-ivory" style={bg("/images/about-story-2.jpg")} />
          </div>
          <div>
            <h2 className="title">{story.title}</h2>
            {story.paragraphs.map((p) => (
              <p key={p} className="mb-5 text-lg">{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Vision, mission, values */}
      <section className="section">
        <div className="wrap grid gap-8 md:grid-cols-3">
          {values.map(([name, text], i) => (
            <div key={name} className="border border-gold/40 p-8">
              <span className="text-3xl text-gold">0{i + 1}</span>
              <h3 className="mb-3 mt-4 text-3xl">{name}</h3>
              <p className="text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Founder's message */}
      <section className="section bg-coal">
        <div className="wrap grid items-center gap-12 md:grid-cols-[1fr_2fr]">
          <div className="photo h-[480px]" style={bg(founder.image)} />
          <div>
            <h2 className="title">Founder’s message</h2>
            <p className="mb-6 font-heading text-3xl">“{founder.message}”</p>
            <p className="text-gold">{founder.name}</p>
            <p className="text-white/70">{founder.role}</p>
          </div>
        </div>
      </section>

      {/* 5. Team */}
      <section className="section">
        <div className="wrap">
          <h2 className="title">Our team</h2>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {team.map((m, i) => (
              <div key={i}>
                <div className="photo h-80" style={bg(m.image)} />
                <h3 className="mt-4 text-2xl">{m.name}</h3>
                <p className="text-gold">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why choose us */}
      <section className="section bg-ivory text-ink">
        <div className="wrap">
          <h2 className="title">Why choose us</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(([name, text]) => (
              <div key={name} className="border-t border-golddark pt-6">
                <h3 className="mb-3 text-2xl">{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Enquiry banner */}
      <EnquiryBanner />
    </>
  );
}
