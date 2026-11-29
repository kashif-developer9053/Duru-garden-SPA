"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import Botanical from "@/components/ui/Botanical";
import { EASE } from "@/components/ui/Reveal";

export default function Voices() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <section
      className="relative overflow-hidden bg-botanical px-5 py-28 text-parchment md:px-10 md:py-40 lg:px-16"
      aria-labelledby="misafir-baslik"
      aria-roledescription="carousel"
    >
      <Botanical variant="sprig" className="pointer-events-none absolute -bottom-10 right-[4%] h-[70%] text-moss/40" strokeWidth={0.7} duration={3.5} />

      <div className="grid items-center gap-14 md:grid-cols-12">
        {/* Arched photograph, changes with each voice */}
        <div className="relative md:col-span-4">
          <div className="relative aspect-[4/5] w-[80%] overflow-hidden mask-arch md:w-full">
            <AnimatePresence initial={false}>
              <motion.div
                key={i}
                className="absolute inset-0"
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.5 } }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: EASE }}>
                  <Image src={t.image} alt={t.detail} fill sizes="(min-width: 768px) 32vw, 80vw" placeholder="blur" className="object-cover" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="label mt-4 text-sand">Fig. — {t.detail}</p>
        </div>

        <div className="relative md:col-span-7 md:col-start-6">
          <p className="label text-gold">Bölüm 06 · Misafirlerimizden</p>
          <h2 id="misafir-baslik" className="sr-only">
            Misafir yorumları
          </h2>
          <div className="relative mt-10 min-h-[18rem] md:min-h-[22rem]">
            <span aria-hidden="true" className="display absolute -left-2 -top-14 text-[10rem] text-gold/40 md:-left-14">
              “
            </span>
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
                transition={{ duration: 0.9, ease: EASE }}
                className="relative"
              >
                <blockquote className="font-serif text-[clamp(1.9rem,3.6vw,3.4rem)] font-light leading-[1.15]">{t.quote}</blockquote>
                <figcaption className="mt-10 flex flex-wrap items-center gap-5">
                  <span className="block h-px w-14 bg-gold" />
                  <span className="font-serif text-xl">{t.name}</span>
                  <span className="label text-sand">{t.detail}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-between gap-6 border-t border-parchment/15 pt-6">
            <p className="font-serif text-4xl font-light" aria-live="polite">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span className="text-parchment/30"> / {String(testimonials.length).padStart(2, "0")}</span>
            </p>
            <div className="flex gap-3">
              {[
                [-1, "Önceki yorum", "←"],
                [1, "Sonraki yorum", "→"],
              ].map(([d, label, arrow]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => go(d)}
                  aria-label={label}
                  className="grid h-12 w-12 place-items-center rounded-full border border-parchment/25 transition-colors hover:border-gold hover:bg-gold hover:text-forest"
                >
                  {arrow}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
