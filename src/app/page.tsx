import { Hero } from "@/components/sections/Hero";
import {
  AddOns,
  ClosingCta,
  Destinations,
  Fleet,
  HowItWorks,
  Packages,
  Reviews,
  TrustStrip,
  WhySamudra,
} from "@/components/sections/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Fleet />
      <WhySamudra />
      <Packages />
      <AddOns />
      <Destinations />
      <HowItWorks />
      <Reviews />
      <ClosingCta />
    </>
  );
}
