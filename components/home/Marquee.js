"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReduced } from "@/lib/hooks";

const WORDS = ["Taş", "Su", "Bitki", "Sessizlik", "Nefes", "Işık", "Gölge", "Dokunuş"];

function Leaf() {
  return (
    <svg viewBox="0 0 24 24" className="mx-[0.35em] inline-block h-[0.32em] w-[0.32em] -translate-y-[0.08em] text-gold" fill="currentColor" aria-hidden="true">
      <path d="M12 2c5 4 6 11 0 20C6 13 7 6 12 2z" />
    </svg>
  );
}

function Row({ progress, from, to, outlineEven }) {
  const reduce = useReduced();
  const x = useTransform(progress, [0, 1], [from, to]);
  const list = [...WORDS, ...WORDS];
  return (
    <motion.p style={reduce ? undefined : { x }} className="display flex whitespace-nowrap text-[clamp(4rem,11vw,11rem)] leading-[1]">
      {list.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className={(i % 2 === 0) === outlineEven ? "text-outline text-forest/50" : "italic text-forest"}>{w}</span>
          <Leaf />
        </span>
      ))}
    </motion.p>
  );
}

/** Two oversized word bands drifting in opposite directions with scroll. */
export default function Marquee() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <section ref={ref} aria-hidden="true" className="paper relative overflow-hidden border-y border-forest/10 py-10 md:mt-[10vh] md:py-14">
      <Row progress={scrollYProgress} from="-4%" to="-38%" outlineEven />
      <Row progress={scrollYProgress} from="-40%" to="-6%" outlineEven={false} />
    </section>
  );
}
