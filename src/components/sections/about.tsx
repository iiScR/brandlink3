"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section";
import { BrandLogo } from "@/components/brand-logos";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 12, suffix: "+", label: "Years of experience" },
  { value: 140, suffix: "+", label: "Projects delivered" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
  { value: 14, suffix: "", label: "Design awards" },
];

const brands = [
  { name: "Stripe", logo: "stripe" },
  { name: "Vercel", logo: "vercel" },
  { name: "Linear", logo: "linear" },
  { name: "Notion", logo: "notion" },
  { name: "Figma", logo: "figma" },
  { name: "Raycast", logo: "raycast" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.floor(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#090909]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <AnimatedSection>
            <p className="text-[#0099ff] text-sm font-medium tracking-tight mb-4 uppercase">
              About
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-5">
              A studio built for the digital-first era
            </h2>
            <p className="text-[#999999] text-lg leading-relaxed mb-6">
              BrandLink is a tight-knit team of strategists, designers, and
              engineers who believe great work comes from deep collaboration.
            </p>
            <p className="text-[#999999] text-lg leading-relaxed">
              We partner with ambitious brands to build experiences that are as
              functional as they are beautiful.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 gap-5" stagger={0.08}>
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="card-base text-center md:text-left">
                  <div className="font-display text-4xl md:text-5xl font-medium tracking-tight text-white mb-2">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-[#999999] text-sm">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <AnimatedSection className="mb-10">
          <p className="text-center text-[#999999] text-sm uppercase tracking-wide mb-8">
            Trusted by teams at
          </p>
        </AnimatedSection>

        <div className="relative overflow-hidden">
          <div className="flex animate-marquee-slow">
            {Array(4)
              .fill(brands)
              .flat()
              .map((b, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-8 shrink-0 text-[#999999] hover:text-white transition-colors"
                >
                  <BrandLogo name={b.logo} className="h-5 w-auto" />
                  <span className="text-sm font-medium whitespace-nowrap">
                    {b.name}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
