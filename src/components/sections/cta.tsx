"use client";

import { AnimatedSection } from "@/components/animated-section";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-[#090909]">
      <div className="container-custom">
        <AnimatedSection>
          <div className="card-base spotlight-violet text-center max-w-4xl mx-auto relative overflow-hidden">
            <div className="relative z-10 py-8 md:py-12">
              <p className="text-[#0099ff] text-sm font-medium tracking-tight mb-4 uppercase">
                Start a Project
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-white mb-5">
                Ready to build something great?
              </h2>
              <p className="text-[#999999] text-lg leading-relaxed max-w-xl mx-auto mb-10">
                Tell us what you&apos;re working on. We&apos;ll reply within two
                business days with a clear plan and timeline.
              </p>
              <a
                href="mailto:hello@brandlink.studio"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-white text-[#090909] font-medium text-sm transition-transform hover:scale-[1.02]"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
