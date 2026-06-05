"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description:
      "We learn your brand, goals, and audience. Deep market research and competitive analysis shape our foundation.",
  },
  {
    number: "02",
    title: "3D & Motion Design",
    description:
      "From wireframes to high-fidelity visuals, we craft a cohesive design language that tells your story and guides users to action.",
  },
  {
    number: "03",
    title: "Launch & Scale",
    description:
      "We build with modern frameworks, meticulous attention to performance, and pixel-perfect execution across every breakpoint.",
  },
  {
    number: "04",
    title: "Optimize & Grow",
    description:
      "Rigorous QA, analytics setup, and continuous optimization so your experience improves long after launch.",
  },
];

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrollRange = sectionHeight - viewportHeight;
      const scrolled = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, scrolled / scrollRange));

      const stepProgress = rawProgress * (steps.length - 1);
      const index = Math.min(steps.length - 1, Math.round(stepProgress));
      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const lineHeight = mounted
    ? `${(activeIndex / (steps.length - 1)) * 100}%`
    : "0%";

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative bg-[#090909]"
      style={{ height: `${steps.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen flex items-center py-24">
        <div className="container-custom w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left: Timeline */}
            <div className="lg:col-span-4 xl:col-span-3">
              <div className="relative pl-0">
                {/* Vertical line background */}
                <div
                  className="absolute left-[27px] top-[28px] bottom-[28px] w-px bg-[#1c1c1c]"
                  aria-hidden="true"
                />

                {/* Vertical line progress */}
                <div
                  className="absolute left-[27px] top-[28px] w-px bg-[#0099ff] transition-all duration-700 ease-out"
                  style={{ height: lineHeight }}
                  aria-hidden="true"
                />

                <div className="relative space-y-8">
                  {steps.map((step, index) => {
                    const isActive = index === activeIndex;
                    const isPast = index < activeIndex;

                    return (
                      <button
                        key={step.number}
                        onClick={() => {
                          if (!sectionRef.current) return;
                          const sectionHeight = sectionRef.current.offsetHeight;
                          const viewportHeight = window.innerHeight;
                          const scrollRange = sectionHeight - viewportHeight;
                          const targetScroll =
                            sectionRef.current.offsetTop +
                            (scrollRange * index) / (steps.length - 1);
                          window.scrollTo({
                            top: targetScroll,
                            behavior: "smooth",
                          });
                        }}
                        className="flex items-center gap-5 w-full text-left group"
                      >
                        <span
                          className={`relative z-10 flex items-center justify-center w-14 h-14 rounded-full text-lg font-display font-semibold transition-all duration-500 shrink-0 ${
                            isActive
                              ? "bg-[#0099ff] text-white shadow-[0_0_30px_rgba(0,153,255,0.35)]"
                              : isPast
                                ? "bg-[#0099ff]/20 text-[#0099ff]"
                                : "bg-[#141414] text-[#555555] border border-[#262626]"
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className={`font-display text-base md:text-lg font-medium transition-colors duration-300 ${
                            isActive
                              ? "text-white"
                              : "text-[#555555] group-hover:text-[#999999]"
                          }`}
                        >
                          {step.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-8 xl:col-span-9 lg:pt-6">
              <div className="max-w-2xl">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.number}
                    initial={false}
                    animate={{
                      opacity: index === activeIndex ? 1 : 0,
                      y: index === activeIndex ? 0 : 20,
                      display: index === activeIndex ? "block" : "none",
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={index === activeIndex ? "block" : "hidden"}
                  >
                    <p className="text-[#0099ff] text-sm font-semibold tracking-[0.15em] uppercase mb-5">
                      Step {step.number}
                    </p>
                    <h3 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-6">
                      {step.title}
                    </h3>
                    <p className="text-[#999999] text-lg md:text-xl leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Step indicators */}
              <div className="flex items-center gap-3 mt-16">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      index === activeIndex
                        ? "w-8 bg-[#0099ff]"
                        : index < activeIndex
                          ? "w-4 bg-[#0099ff]/40"
                          : "w-4 bg-[#262626]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
