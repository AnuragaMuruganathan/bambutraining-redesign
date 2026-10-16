import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Programs } from "@/components/Programs";
import { SuccessStory } from "@/components/SuccessStory";
import { Team } from "@/components/Team";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="btn btn-light fixed left-4 top-4 z-[60] -translate-y-24 focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <Programs />
        <SuccessStory />
        <Team />
        <Pricing />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
