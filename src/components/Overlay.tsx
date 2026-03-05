"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionProps {
  children: React.ReactNode;
  align?: "center" | "left" | "right";
  scrollStart: number;
  scrollEnd: number;
}

function OverlaySection({ children, align = "center", scrollStart, scrollEnd }: SectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
  });

  const fadeIn = scrollStart;
  const peakStart = scrollStart + (scrollEnd - scrollStart) * 0.25;
  const peakEnd = scrollEnd - (scrollEnd - scrollStart) * 0.25;
  const fadeOut = scrollEnd;

  const opacity = useTransform(
    scrollYProgress,
    [fadeIn, peakStart, peakEnd, fadeOut],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [fadeIn, peakStart, peakEnd, fadeOut],
    [60, 0, 0, -60]
  );

  const alignClass =
    align === "left"
      ? "items-start text-left pl-[8%]"
      : align === "right"
      ? "items-end text-right pr-[8%]"
      : "items-center text-center";

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className={`fixed inset-0 z-10 flex flex-col justify-center pointer-events-none ${alignClass}`}
    >
      {children}
    </motion.div>
  );
}

export default function Overlay() {
  return (
    <div className="pointer-events-none" style={{ height: "500vh", position: "absolute", top: 0, left: 0, right: 0 }}>
      {/* Section 1: Hero intro - 0% to 25% */}
      <OverlaySection scrollStart={0} scrollEnd={0.25} align="center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
          <span className="block bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            Krunal Patel
          </span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-white/50 tracking-[0.2em] uppercase font-light">
          Creative Developer
        </p>
      </OverlaySection>

      {/* Section 2: 30% to 50% */}
      <OverlaySection scrollStart={0.28} scrollEnd={0.52} align="left">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
          <span className="block text-white/90">I build</span>
          <span className="block bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
            digital experiences.
          </span>
        </h2>
      </OverlaySection>

      {/* Section 3: 58% to 80% */}
      <OverlaySection scrollStart={0.56} scrollEnd={0.82} align="right">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
          <span className="block text-white/90">Bridging</span>
          <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            design & engineering.
          </span>
        </h2>
      </OverlaySection>

      {/* Scroll indicator at top */}
      <motion.div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">
          Scroll
        </span>
        <svg
          width="16"
          height="24"
          viewBox="0 0 16 24"
          fill="none"
          className="text-white/30"
        >
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5" />
          <motion.circle
            cx="8"
            cy="8"
            r="2"
            fill="currentColor"
            animate={{ cy: [8, 16, 8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
