"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center bg-[#090909] overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32"
    >
      <div className="ambient-mesh" />

      <div className="container-custom relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#0099ff] text-sm font-medium tracking-tight mb-6 uppercase"
            >
              Premium Digital Agency
            </motion.p>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-[0.95] mb-6">
              {["Digital", "experiences", "that convert."].map((line, i) => (
                <motion.span
                  key={i}
                  className="block"
                  initial={{ opacity: 0, y: 40 }}
                  animate={mounted ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.1 + i * 0.08,
                  }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#999999] text-lg md:text-xl leading-relaxed max-w-xl mb-10"
            >
              We craft websites, brands, and products that drive growth and
              leave lasting impressions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-white text-[#090909] font-medium text-sm transition-transform hover:scale-[1.02]"
              >
                View Our Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-[#262626] text-white font-medium text-sm hover:bg-[#141414] transition-colors"
              >
                Start a Project
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={mounted ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="card-base spotlight-violet relative overflow-hidden aspect-[4/3] flex flex-col justify-end">
              <div className="absolute top-6 left-6">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#1c1c1c] text-[#999999] border border-[#262626]">
                  Featured Project
                </span>
              </div>
              <div className="relative z-10">
                <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-white mb-2">
                  Aura Finance
                </h3>
                <p className="text-[#999999] text-sm md:text-base max-w-xs">
                  Brand identity and website redesign for a next-gen fintech
                  platform.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
