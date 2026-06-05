"use client";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand-logos";

const brands = [
  { name: "Stripe", logo: "stripe" },
  { name: "Vercel", logo: "vercel" },
  { name: "Linear", logo: "linear" },
  { name: "Notion", logo: "notion" },
  { name: "Figma", logo: "figma" },
  { name: "Raycast", logo: "raycast" },
];

export function Marquee() {
  const lastScrollY = useRef(0);
  const velocityRef = useRef(0);
  const [skew, setSkew] = useState(0);

  useEffect(() => {
    let rafId: number;
    const onScroll = () => {
      const current = window.scrollY;
      velocityRef.current = (current - lastScrollY.current) * 0.05;
      lastScrollY.current = current;
    };
    const decay = () => {
      velocityRef.current *= 0.95;
      setSkew(velocityRef.current);
      rafId = requestAnimationFrame(decay);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(decay);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const items = Array(4).fill(brands).flat();

  return (
    <section className="py-16 md:py-20 bg-[#090909] overflow-hidden border-y border-[#1a1a1a]">
      <div className="relative">
        <div
          className="flex animate-marquee"
          style={{ transform: `skewX(${skew}deg)` }}
        >
          {items.map((b, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-8 md:px-12 shrink-0 text-[#999999] hover:text-white transition-colors"
            >
              <BrandLogo name={b.logo} className="h-5 w-auto" />
              <span className="text-sm font-medium tracking-tight whitespace-nowrap">
                {b.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
