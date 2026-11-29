"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReduced } from "@/lib/hooks";
import { EASE } from "./Reveal";

const REVEALS = {
  // Curtain rising from the bottom
  rise: { hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } },
  // Opening from the centre outwards
  split: { hidden: { clipPath: "inset(0% 50% 0% 50%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } },
  // Sweeping from the left edge
  sweep: { hidden: { clipPath: "inset(0% 100% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } },
  // Organic: a growing ellipse, like light through leaves
  bloom: { hidden: { clipPath: "ellipse(0% 0% at 50% 60%)" }, show: { clipPath: "ellipse(90% 90% at 50% 50%)" } },
};

/**
 * Architectural image frame with:
 *  – a clip-path reveal on entering the viewport
 *  – subtle internal parallax (image drifts inside its frame)
 *  – optional organic mask (arch / leaf / pebble / portal)
 */
export default function Frame({
  src,
  alt,
  className = "",
  mask = "",
  reveal = "rise",
  parallax = 12,
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
  delay = 0,
  imgClassName = "",
  children,
}) {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);
  const v = REVEALS[reveal] || REVEALS.rise;

  // The outer wrapper is never clipped, so visibility detection stays reliable
  // even when the page jumps straight to this frame (anchors, restored scroll).
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className);
  return (
    <motion.div
      ref={ref}
      className={`${positioned ? "" : "relative"} overflow-hidden ${mask} ${className}`}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      <motion.div className="absolute inset-0 overflow-hidden bg-botanical/30" variants={v} transition={{ duration: 1.6, delay, ease: EASE }}>
        <motion.div
          className="absolute inset-0"
          style={reduce || !parallax ? undefined : { y, scale: 1 + (parallax * 2.4) / 100 }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            placeholder="blur"
            className={`object-cover ${imgClassName}`}
          />
        </motion.div>
      </motion.div>
      {children}
    </motion.div>
  );
}
