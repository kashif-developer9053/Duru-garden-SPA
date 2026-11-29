"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReduced } from "@/lib/hooks";

/**
 * Oversized outlined section numeral + vertical chapter label.
 * The numeral drifts slightly slower than the page for depth.
 */
export default function SectionMark({ number, label, className = "", tone = "dark" }) {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);

  return (
    <div ref={ref} className={`pointer-events-none flex items-start gap-4 select-none ${className}`} aria-hidden="true">
      <span className={`label vertical pt-3 ${tone === "dark" ? "text-bronze" : "text-gold"}`}>{label}</span>
      <motion.span
        style={reduce ? undefined : { y }}
        className={`display text-[clamp(7rem,20vw,17rem)] ${tone === "dark" ? "text-forest/25" : "text-sand/30"} text-outline`}
      >
        {number}
      </motion.span>
    </div>
  );
}
