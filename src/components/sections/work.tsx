"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animated-section";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    client: "Aura Finance",
    title: "Reimagining the future of personal finance",
    tags: ["Brand Identity", "Web Design", "Development"],
    stat: "+142%",
    statLabel: "increase in sign-ups",
    gradient: "spotlight-violet",
  },
  {
    client: "Linear Cloud",
    title: "A marketing site as fast as the product",
    tags: ["Web Design", "Motion", "Development"],
    stat: "-34%",
    statLabel: "bounce rate reduction",
    gradient: "spotlight-magenta",
  },
  {
    client: "Compass HR",
    title: "HR software that finally feels human",
    tags: ["UX Design", "Development", "Design System"],
    stat: "2.4x",
    statLabel: "demo bookings",
    gradient: "spotlight-orange",
  },
  {
    client: "Vantage AI",
    title: "Enterprise AI with consumer-grade polish",
    tags: ["Brand Strategy", "Product Design", "Development"],
    stat: "+89%",
    statLabel: "user engagement",
    gradient: "spotlight-coral",
  },
];

export function Work() {
  return (
    <section id="work" className="py-24 md:py-32 bg-[#090909]">
      <div className="container-custom">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <p className="text-[#0099ff] text-sm font-medium tracking-tight mb-4 uppercase">
            Selected Work
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-5">
            Projects that perform
          </h2>
          <p className="text-[#999999] text-lg leading-relaxed">
            A few of our favorite partnerships and the results that came with
            them.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-5" stagger={0.1}>
          {projects.map((project) => (
            <StaggerItem key={project.client}>
              <article className={`card-base ${project.gradient} group cursor-pointer relative overflow-hidden min-h-[360px] flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-medium text-[#999999]">
                      {project.client}
                    </span>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#262626] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-white max-w-md mb-4">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[#1c1c1c] text-[#999999] border border-[#262626]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-10">
                  <div className="font-display text-4xl md:text-5xl font-medium tracking-tight text-white">
                    {project.stat}
                  </div>
                  <p className="text-[#999999] text-sm mt-1">
                    {project.statLabel}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
