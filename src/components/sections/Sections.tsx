import { AddOnCard } from "@/components/AddOnCard";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { DestinationCard } from "@/components/DestinationCard";
import { FeatureCard } from "@/components/FeatureCard";
import { PackageCard } from "@/components/PackageCard";
import { SectionHeader } from "@/components/SectionHeader";
import { YachtCard } from "@/components/YachtCard";
import { closingCta, reviews, steps, trustItems, why } from "@/content/site-content";
import { addOns, destinations, packages, site, yachts } from "@/lib/data";
import { whatsappLink } from "@/lib/format";

const grid4 = "grid grid-cols-4 gap-grid max-tablet:grid-cols-2 max-mobile:grid-cols-1";
const grid3 = "grid grid-cols-3 gap-grid max-tablet:grid-cols-2 max-mobile:grid-cols-1";

export function TrustStrip() {
  return (
    <section aria-label="Why book with us" className="pt-28 pb-[72px] max-mobile:pt-[72px] max-mobile:pb-14">
      <Container className={grid4}>
        {trustItems.map((item) => (
          <div key={item.title}>
            <div aria-hidden="true" className="mb-4 h-[3px] w-8 bg-gold-500" />
            <h3 className="text-h3-sm text-navy-900">{item.title}</h3>
            <p className="mt-2 text-small leading-[1.6] text-ink-600">{item.text}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

export function Fleet() {
  return (
    <section id="yachts" className="pt-[72px] pb-24">
      <Container>
        <SectionHeader
          eyebrow="Our fleet"
          title="Popular yachts on the Arabian coast"
          align="split"
          titleClassName="max-w-[640px]"
          className="mb-12"
          aside={<Button variant="outline" href="/yachts">View all yachts</Button>}
        />
        <div className={grid4}>
          {yachts.map((y) => (
            <YachtCard key={y.slug} yacht={y} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WhySamudra() {
  return (
    <section className="bg-navy-900 py-section text-white">
      <Container className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-16 max-tablet:grid-cols-1">
        <div>
          <div className="text-caption font-semibold tracking-eyebrow text-gold-400 uppercase">{why.eyebrow}</div>
          <h2 className="mt-4 text-h2 text-white">{why.title}</h2>
          <p className="mt-[22px] text-[17px] leading-[1.7] text-mist-200">{why.text}</p>
          <Button variant="accent" href="/#contact" className="mt-8">{why.cta}</Button>
        </div>
        <div className="grid grid-cols-2 gap-grid-2 max-mobile:grid-cols-1">
          {why.features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Packages() {
  return (
    <section id="packages" className="py-section">
      <Container>
        <SectionHeader
          eyebrow="Packages"
          title="Curated charters for every occasion"
          description="Fixed-price packages with everything planned, so you can focus on the sunset."
          align="center"
          className="mb-14"
        />
        <div className={`${grid3} items-stretch`}>
          {packages.map((p) => (
            <PackageCard key={p.slug} pkg={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function AddOns() {
  return (
    <section id="add-ons" className="pt-4 pb-section">
      <Container>
        <SectionHeader
          eyebrow="Add-ons"
          title="Make it yours"
          size="md"
          align="split"
          className="mb-10"
          aside={
            <p className="max-w-[440px] text-base leading-[1.6] text-ink-600">
              Add catering, decor or entertainment to any charter. Prices are per event unless noted.
            </p>
          }
        />
        <div className={grid3}>
          {addOns.map((a) => (
            <AddOnCard key={a.id} addOn={a} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Destinations() {
  return (
    <section id="destinations" className="bg-cream-100 py-24">
      <Container>
        <SectionHeader eyebrow="Destinations" title="Where we sail" className="mb-12" />
        <div className={grid3}>
          {destinations.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-section">
      <Container>
        <SectionHeader
          eyebrow="How it works"
          title="From enquiry to open sea in four steps"
          align="center"
          className="mb-14 max-w-none!"
        />
        <ol className={grid4}>
          {steps.map((s, i) => (
            <li key={s.title}>
              <div
                aria-hidden="true"
                className="flex size-14 items-center justify-center rounded-full bg-navy-900 font-display text-[22px] font-bold text-gold-400"
              >
                {i + 1}
              </div>
              <h3 className="mt-[22px] text-[21px] text-navy-900">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2.5 text-body leading-[1.6] text-ink-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="pb-section">
      <Container>
        <SectionHeader
          eyebrow="Guest reviews"
          title="Stories from the water"
          size="md"
          className="mb-11"
        />
        <div className={grid3}>
          {reviews.map((r) => (
            <figure key={r.quote} className="overflow-hidden rounded-card border border-sand-200 bg-white px-7 py-[30px]">
              <blockquote className="text-base leading-[1.7] text-ink-700">{r.quote}</blockquote>
              <figcaption className="mt-[22px] text-small font-semibold text-navy-900">{r.author}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="bg-ocean-600 py-[88px] text-white">
      <Container className="flex flex-wrap items-center justify-between gap-10">
        <div className="max-w-[640px]">
          <h2 className="text-[42px] leading-[1.1] text-white max-mobile:text-h2-sm">{closingCta.title}</h2>
          <p className="mt-[18px] text-[17px] leading-[1.6] text-ocean-50">{closingCta.text}</p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <Button variant="accent" href="/#contact">Get a custom quote</Button>
          <Button
            variant="ghost"
            href={whatsappLink(site.whatsapp, "Hi, I would like a custom quote for a charter.")}
          >
            Chat on WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}
