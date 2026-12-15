import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SearchCard } from "@/components/sections/SearchCard";
import { hero } from "@/content/site-content";

export function Hero() {
  return (
    <section className="relative flex h-[760px] flex-col bg-navy-900 max-mobile:h-auto">
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-scale-x-100 object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-overlay-hero" />

      <Container className="relative flex flex-1 flex-col justify-center pb-[120px] max-mobile:py-20">
        <div className="text-caption font-semibold tracking-[0.24em] text-gold-400">{hero.eyebrow}</div>
        <h1 className="mt-[22px] max-w-[760px] text-display text-white max-mobile:text-display-mobile">
          {hero.title}
        </h1>
        <p className="mt-[22px] max-w-[580px] text-lead text-mist-100">{hero.lead}</p>
        <div className="mt-[34px] flex flex-wrap gap-4">
          <Button variant="accent" href="/#book">Book a yacht</Button>
          <Button variant="ghost" href="/#packages">Explore packages</Button>
        </div>
      </Container>

      {/* Overlaps the hero bottom by 56px; sits in normal flow below 640px */}
      <div className="absolute inset-x-0 -bottom-14 z-10 max-mobile:relative max-mobile:bottom-auto max-mobile:pb-6">
        <Container>
          <SearchCard />
        </Container>
      </div>
    </section>
  );
}
