"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReduced } from "@/lib/hooks";
import { img } from "@/lib/images";
import { FadeIn } from "@/components/ui/Reveal";

function Layer({ src, alt, className, mask = "", speed, progress, reduce, sizes }) {
  const y = useTransform(progress, [0, 1], [`${speed * 60}px`, `${-speed * 60}px`]);
  return (
    <motion.figure style={reduce ? undefined : { y }} className={`absolute ${className}`}>
      <div className={`relative h-full w-full overflow-hidden ${mask}`}>
        <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
      </div>
    </motion.figure>
  );
}

export default function Sanctuary() {
  const ref = useRef(null);
  const typeRef = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const { scrollYProgress: typeP } = useScroll({ target: typeRef, offset: ["start 95%", "start 30%"] });
  const l1 = useTransform(typeP, [0, 1], ["-28%", "0%"]);
  const l2 = useTransform(typeP, [0, 1], ["34%", "0%"]);
  const l3 = useTransform(typeP, [0, 1], ["-14%", "0%"]);

  return (
    <section ref={ref} className="paper relative overflow-hidden px-5 pb-32 pt-[17vw] md:px-10 lg:px-16" aria-labelledby="mekan-baslik">
      {/* Forest drips into parchment — organic transition */}
      <svg className="absolute inset-x-0 top-0 h-[10vw] w-full text-forest" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 H100 V2 C78,11 58,10 40,7 C24,4.5 10,5 0,8 Z" fill="currentColor" />
      </svg>

      <div ref={typeRef} className="relative">
        <p className="label mb-8 text-bronze">Bölüm 04 · Mekân</p>
        <h2 id="mekan-baslik" className="display text-[clamp(3.6rem,13vw,15rem)]">
          <motion.span style={reduce ? undefined : { x: l1 }} className="block">
            Taş,
          </motion.span>
          <motion.span style={reduce ? undefined : { x: l2 }} className="block pl-[14vw] italic text-bronze">
            su
          </motion.span>
          <motion.span style={reduce ? undefined : { x: l3 }} className="block text-right">
            ve gölge.
          </motion.span>
        </h2>
      </div>

      <div className="mt-24 grid gap-16 md:grid-cols-12">
        <div className="order-2 md:order-1 md:col-span-4 md:pt-40">
          <FadeIn>
            <p className="font-serif text-[1.65rem] leading-snug">
              Kuzguncuk’ta, on dokuzuncu yüzyıldan kalma bir taş konağın avlusunda. Kalın duvarlar şehrin sesini yutar; ışık
              yalnızca yaprakların izin verdiği kadar içeri girer.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-forest/70">
              Mimar Selin Aras’ın restorasyonuyla konağın taş iskeleti korunarak altı ritüel odası, bir arınma salonu ve küçük
              bir su bahçesi yaratıldı. Malzeme paleti üç kelimeden ibaret: taş, ahşap, keten.
            </p>
          </FadeIn>
          <FadeIn delay={0.25}>
            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-6 border-t border-forest/15 pt-6">
              {[
                ["420", "m² bahçe"],
                ["6", "ritüel odası"],
                ["1874", "konağın yapımı"],
              ].map(([n, t]) => (
                <div key={t}>
                  <dt className="sr-only">{t}</dt>
                  <dd>
                    <span className="block font-serif text-5xl font-light">{n}</span>
                    <span className="label text-forest/55">{t}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>

        {/* Depth collage: three images drifting at different speeds */}
        <div className="relative order-1 h-[115vw] md:order-2 md:col-span-7 md:col-start-6 md:h-[62vw] md:max-h-[920px]">
          <Layer
            src={img.stoneBath}
            alt="Doğal taş duvarlı arınma odasında küvet"
            className="left-0 top-[8%] h-[52%] w-[78%] md:left-[4%] md:w-[70%]"
            speed={0.5}
            progress={scrollYProgress}
            reduce={reduce}
            sizes="(min-width: 768px) 45vw, 80vw"
          />
          <Layer
            src={img.darkLeaves}
            alt="Avlu duvarında gölgeli yapraklar"
            className="right-0 top-0 h-[44%] w-[34%] md:w-[28%]"
            mask="mask-arch"
            speed={1.6}
            progress={scrollYProgress}
            reduce={reduce}
            sizes="(min-width: 768px) 20vw, 35vw"
          />
          <Layer
            src={img.pottedTree}
            alt="Koyu zeminde saksıda küçük ağaç"
            className="bottom-0 right-[10%] h-[48%] w-[48%] md:right-[16%] md:w-[36%]"
            mask="mask-leaf"
            speed={2.4}
            progress={scrollYProgress}
            reduce={reduce}
            sizes="(min-width: 768px) 26vw, 50vw"
          />
          <p className="label absolute bottom-[6%] left-0 text-forest/55 md:left-[4%]">Fig. 04 — Arınma odası, öğle</p>
        </div>
      </div>
    </section>
  );
}
