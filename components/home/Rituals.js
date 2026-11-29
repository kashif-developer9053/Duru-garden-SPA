"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ServiceIndex from "@/components/services/ServiceIndex";
import Frame from "@/components/ui/Frame";
import { SplitText, FadeIn } from "@/components/ui/Reveal";
import { img } from "@/lib/images";

export default function Rituals() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 35%"] });
  const bg = useTransform(scrollYProgress, [0, 1], ["#f1ebdd", "#17251f"]);
  const fg = useTransform(scrollYProgress, [0, 1], ["#17251f", "#f1ebdd"]);

  return (
    <motion.section
      ref={ref}
      id="rituel"
      style={{ backgroundColor: bg, color: fg }}
      className="relative scroll-mt-20 px-5 pb-32 pt-24 md:px-10 md:pt-36 lg:px-16"
      aria-labelledby="rituel-baslik"
    >
      <div className="grid items-end gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label mb-6 text-gold">Bölüm 02 · Ritüeller</p>
          <SplitText id="rituel-baslik" as="h2" text="Bedenin hatırladığı ritüeller" className="display block text-[clamp(3.2rem,9vw,9.5rem)]" stagger={0.08} />
          <FadeIn className="mt-10 max-w-md">
            <p className="text-[0.95rem] leading-relaxed opacity-75">
              Her ritüel bir danışmayla başlar ve size göre biçimlenir. Ürünlerimiz kendi seramızda yetişen bitkilerden, yağlarımız
              küçük atölyelerden gelir.
            </p>
          </FadeIn>
        </div>

        {/* Image pair: tall arch + small floating detail */}
        <div className="relative md:col-span-4 md:col-start-9">
          <Frame src={img.amberBottles} alt="Amber cam şişelerde botanik yağlar" className="aspect-[3/4] w-[78%] md:w-full" mask="mask-arch" reveal="rise" sizes="(min-width: 768px) 30vw, 75vw" />
          <Frame
            src={img.lavender}
            alt="Kurutulmuş lavanta ve bakım yağları"
            className="absolute -bottom-10 right-0 aspect-square w-[42%] md:-bottom-20 md:-left-[16%] md:right-auto md:w-[46%]"
            mask="mask-pebble"
            reveal="bloom"
            delay={0.35}
            parallax={20}
            sizes="18vw"
          />
          <p className="label mt-6 text-sand md:text-right">Fig. 03 — Koku atölyesi</p>
        </div>
      </div>

      <div className="mt-24 text-parchment">
        <ServiceIndex />
      </div>

      <FadeIn className="mt-14 flex justify-end">
        <Link href="/hizmetler" className="group flex items-baseline gap-4 text-parchment">
          <span className="font-serif text-3xl italic md:text-4xl">Tüm ritüeller ve hediye kartları</span>
          <span className="label text-gold transition-transform duration-500 group-hover:translate-x-2">→</span>
        </Link>
      </FadeIn>
    </motion.section>
  );
}
