"use client";

import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Services } from "@/components/sections/services";
import { Work } from "@/components/sections/work";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { About } from "@/components/sections/about";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";
import { ScrollProgress } from "@/components/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <main className="relative overflow-hidden">
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Process />
        <Testimonials />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
