"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { social, brand } from "@/lib/data";
import { useReduced } from "@/lib/hooks";
import { FadeIn } from "@/components/ui/Reveal";

const SHAPES = [
  "h-[46vw] md:h-[24vw] mask-arch",
  "h-[34vw] md:h-[17vw] mt-[10vw] md:mt-[6vw]",
  "h-[40vw] md:h-[21vw] mask-pebble mt-[4vw]",
  "h-[50vw] md:h-[26vw]",
  "h-[36vw] md:h-[18vw] mt-[14vw] md:mt-[8vw] mask-portal",
  "h-[44vw] md:h-[22vw] mask-leaf",
  "h-[38vw] md:h-[19vw] mt-[6vw]",
  "h-[46vw] md:h-[23vw] mask-arch mt-[2vw]",
];

/** A drifting row of journal photographs that leads into the footer. */
export default function SocialStrip() {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-26%"]);

  return (
    <section ref={ref} className="paper relative overflow-hidden pb-[min(14vw,180px)] pt-24 md:pt-32" aria-labelledby="gunluk-baslik">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6 px-5 md:px-10 lg:px-16">
        <div>
          <p className="label text-bronze">Bölüm 07 · Bahçe günlüğü</p>
          <h2 id="gunluk-baslik" className="display mt-4 text-[clamp(3rem,7vw,7rem)]">
            Bahçeden <em className="text-bronze">notlar</em>
          </h2>
        </div>
        <FadeIn>
          <a href="#" onClick={(e) => e.preventDefault()} className="group flex items-center gap-4" aria-label={`${brand.instagram} (demo bağlantı)`}>
            <span className="font-serif text-3xl italic md:text-4xl">{brand.instagram}</span>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-forest/25 transition-colors group-hover:bg-forest group-hover:text-parchment">
              ↗
            </span>
          </a>
        </FadeIn>
      </div>

      <motion.ul style={reduce ? undefined : { x }} className="flex items-start gap-4 pl-5 md:gap-6 md:pl-10 lg:pl-16" role="list">
        {social.map((s, i) => (
          <li key={i} className="w-[44vw] shrink-0 md:w-[19vw]">
            <figure>
              <div className={`group relative overflow-hidden ${SHAPES[i % SHAPES.length]}`}>
                <Image
                  src={s.image}
                  alt={s.caption}
                  fill
                  sizes="(min-width: 768px) 20vw, 45vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-105"
                />
              </div>
              <figcaption className="label mt-3 flex gap-2 text-forest/55">
                <span className="font-serif text-sm normal-case italic tracking-normal text-bronze">{String(i + 1).padStart(2, "0")}</span>
                {s.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
