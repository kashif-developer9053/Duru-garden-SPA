"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReduced } from "@/lib/hooks";
import { img } from "@/lib/images";
import { brand } from "@/lib/data";
import CircleBadge from "@/components/ui/CircleBadge";
import Botanical from "@/components/ui/Botanical";
import { useBooking } from "@/components/booking/BookingProvider";
import { EASE } from "@/components/ui/Reveal";

const letter = {
  hidden: { y: "105%" },
  show: (i) => ({ y: "0%", transition: { duration: 1.4, delay: 0.55 + i * 0.07, ease: EASE } }),
};

function Word({ text, offset = 0, italic = false }) {
  return (
    <span className={`inline-flex overflow-hidden pb-[0.06em] ${italic ? "italic" : ""}`}>
      {text.split("").map((ch, i) => (
        <motion.span key={i} custom={i + offset} variants={letter} className="inline-block">
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/** Both headline copies share this exact geometry. */
function Headline({ className = "", y }) {
  return (
    <motion.div style={y ? { y } : undefined} initial="hidden" animate="show" className={`absolute inset-0 ${className}`}>
      <p className="display absolute left-[5%] top-[13%] text-[30vw] md:top-[14%] md:text-[19vw]">
        <Word text="Duru" />
      </p>
      <p className="display absolute left-[9%] top-[29%] text-[30vw] md:left-[22%] md:top-[46%] md:text-[19vw]">
        <Word text="Garden" offset={4} italic />
      </p>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReduced();
  const { openBooking } = useBooking();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const floatY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const fade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="paper relative z-10 h-[100svh] min-h-[640px] md:min-h-[700px]" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">
        Duru Garden — Botanik Sığınak. Sükûnete dijital bir yolculuk.
      </h1>

      {/* Faint fern drawing behind the type */}
      <Botanical
        variant="fern"
        className="pointer-events-none absolute bottom-[4%] left-[30%] hidden h-[62%] text-moss/50 md:block"
        strokeWidth={0.6}
        duration={3.5}
        delay={1.2}
      />

      {/* Forest ink — sits beneath the image */}
      <div aria-hidden="true" className="text-forest">
        <Headline y={reduce ? undefined : textY} />
      </div>

      {/* Architectural arched frame */}
      <motion.div
        className="hero-frame z-10 overflow-hidden bg-botanical"
        initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.8, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.div
          className="absolute inset-[-6%_0_-10%_0]"
          style={reduce ? undefined : { y: imgY }}
          initial={reduce ? false : { scale: 1.3 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, delay: 0.15, ease: EASE }}
        >
          <Image
            src={img.fern}
            alt="Koyu yeşil eğrelti yaprakları"
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 44vw, 85vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest/10 via-transparent to-forest/50" />
        <p className="label absolute bottom-[14%] right-6 hidden text-parchment/80 md:block">Fig. 01 — Eğrelti, sabah ışığı</p>
      </motion.div>

      {/* Parchment ink — clipped to the frame so colour flips at the edge */}
      <div aria-hidden="true" className="hero-clip pointer-events-none absolute inset-0 z-20 text-parchment">
        <Headline y={reduce ? undefined : textY} />
      </div>

      {/* Floating secondary image, breaking the frame edge */}
      <motion.div
        className="absolute right-[1.5%] top-[56%] z-30 hidden aspect-[4/5] w-[11vw] md:block"
        style={reduce ? undefined : { y: floatY }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 1.6, ease: EASE }}
      >
        <div className="relative h-full w-full overflow-hidden mask-pebble shadow-[0_30px_60px_-20px_rgb(23_37_31/0.5)]">
          <Image src={img.magnolia} alt="" fill sizes="12vw" placeholder="blur" className="object-cover scale-125" />
        </div>
      </motion.div>

      {/* Vertical editorial labels */}
      <motion.p
        className="label vertical absolute left-[1.6%] top-1/2 z-30 hidden -translate-y-1/2 text-forest/60 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        {brand.tagline} · Est. {brand.est}
      </motion.p>
      <motion.p
        className="label vertical absolute right-[1.2%] top-[16%] z-30 hidden text-forest/60 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        {brand.coords} — Kuzguncuk
      </motion.p>

      {/* Intro copy */}
      <motion.div
        style={reduce ? undefined : { opacity: fade }}
        className="absolute bottom-[4%] left-[5%] right-[5%] z-30 md:bottom-[8%] md:right-auto md:max-w-[26vw] md:min-w-[300px]"
      >
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1.2, ease: EASE }}>
          <p className="label mb-3 text-bronze">No. 01 — Sükûnete dijital bir yolculuk</p>
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-forest/80">
            Şehrin ortasında gizli bir bahçe. Taş, su ve bitkinin sessizliğinde bedeninizi yeniden duyun.
          </p>
          <a href="#felsefe" className="label mt-5 hidden items-center gap-3 text-forest md:inline-flex">
            <span className="relative block h-10 w-px overflow-hidden bg-forest/15">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-forest"
                animate={reduce ? undefined : { y: ["-100%", "200%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            <span className="link-draw">Yolculuğa başla</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Floating circular appointment seal */}
      <motion.div
        className="absolute bottom-[17%] right-[5%] z-30 md:bottom-[11%] md:left-[calc(54%-62px)] md:right-auto"
        initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 1.9, duration: 1.2, ease: EASE }}
      >
        <CircleBadge onClick={() => openBooking()} size={124} className="hidden md:grid" />
        <CircleBadge onClick={() => openBooking()} size={100} className="md:hidden" />
      </motion.div>
    </section>
  );
}
