"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section";
import { Palette, Globe, Code2, TrendingUp, Layers, Sparkles } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Strategic brand systems that communicate value and build recognition across every touchpoint.",
    color: "#6a4cf5",
  },
  {
    icon: Globe,
    title: "Web Design",
    description:
      "Editorial, conversion-focused websites designed to captivate visitors and guide them to action.",
    color: "#d44df0",
  },
  {
    icon: Code2,
    title: "Development",
    description:
      "Production-ready frontends with performance, accessibility, and scalability baked in.",
    color: "#ff7a3d",
  },
  {
    icon: TrendingUp,
    title: "Growth Strategy",
    description:
      "Data-informed roadmaps to increase acquisition, retention, and lifetime value.",
    color: "#ff5577",
  },
  {
    icon: Layers,
    title: "Design Systems",
    description:
      "Scalable component libraries and documentation that keep teams aligned and shipping fast.",
    color: "#0099ff",
  },
  {
    icon: Sparkles,
    title: "Motion Design",
    description:
      "Scroll-driven animations and micro-interactions that elevate the user experience.",
    color: "#6a4cf5",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#090909]">
      <div className="container-custom">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <p className="text-[#0099ff] text-sm font-medium tracking-tight mb-4 uppercase">
            Services
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-5">
            Everything you need to stand out
          </h2>
          <p className="text-[#999999] text-lg leading-relaxed">
            From first impression to final pixel, we build cohesive digital
            experiences.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.08}>
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <div className="card-base h-full group cursor-default">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <service.icon
                    className="w-5 h-5"
                    style={{ color: service.color }}
                  />
                </div>
                <h3 className="font-display text-xl font-medium tracking-tight text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-[#999999] text-[15px] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
