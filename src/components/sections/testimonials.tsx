"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section";

const testimonials = [
  {
    quote:
      "BrandLink didn't just redesign our site—they redefined how our customers experience our product. Conversion is up 140%.",
    author: "Sarah Chen",
    role: "CMO, Aura Finance",
  },
  {
    quote:
      "The attention to detail is unmatched. Every animation, every transition, every word feels intentional.",
    author: "Marcus Reid",
    role: "Founder, Linear Cloud",
  },
  {
    quote:
      "Finally, a team that understands both brand and performance. Our demo bookings have more than doubled.",
    author: "Elena Voss",
    role: "VP Marketing, Compass HR",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-[#090909]">
      <div className="container-custom">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <p className="text-[#0099ff] text-sm font-medium tracking-tight mb-4 uppercase">
            Testimonials
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white">
            Loved by leaders
          </h2>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-3 gap-5" stagger={0.12}>
          {testimonials.map((t) => (
            <StaggerItem key={t.author}>
              <div className="card-base h-full flex flex-col">
                <p className="text-white/90 text-base md:text-lg leading-relaxed mb-8 flex-1">
                  “{t.quote}”
                </p>
                <div>
                  <div className="font-medium text-white text-sm">{t.author}</div>
                  <div className="text-[#999999] text-sm">{t.role}</div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
