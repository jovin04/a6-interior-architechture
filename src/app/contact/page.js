import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import { details, mapSrc, faqs } from "@/data/contact";

export const metadata = { title: "Contact | Your Studio" };

export default function ContactPage() {
  return (
    <>
      {/* 1. Banner */}
      <PageBanner title="Contact us" image="/images/contact-banner.jpg" />

      {/* 2. Form and details */}
      <section className="section bg-coal">
        <div className="wrap grid gap-16 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="title">Tell us about your project</h2>
            <ContactForm />
          </div>
          <div className="space-y-8">
            {details.map(([label, value]) => (
              <div key={label} className="border-t border-gold pt-4">
                <p className="text-sm uppercase tracking-widest text-gold">{label}</p>
                <p className="mt-2 text-lg">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Map */}
      <section>
        {mapSrc ? (
          <iframe src={mapSrc} title="Office location" loading="lazy" className="h-[450px] w-full border-0" />
        ) : (
          <div className="flex h-[450px] items-center justify-center bg-coal text-white/50">
            Add the Google Maps embed link in src/data/contact.js
          </div>
        )}
      </section>

      {/* 4. FAQ */}
      <section className="section bg-ivory text-ink">
        <div className="wrap max-w-3xl">
          <h2 className="title">Frequently asked questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="border-b border-golddark/40 py-5">
              <summary className="cursor-pointer font-heading text-2xl">{q}</summary>
              <p className="mt-3">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
