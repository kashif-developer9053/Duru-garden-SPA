"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReduced } from "@/lib/hooks";
import SectionMark from "@/components/ui/SectionMark";
import Frame from "@/components/ui/Frame";
import { FadeIn, Hairline } from "@/components/ui/Reveal";
import { img } from "@/lib/images";

const TEXT =
  "Duru, bir spa olmadan önce bir bahçedir. Burada zaman, yaprakların büyüme hızıyla akar. Taşın serinliği, suyun sesi ve bitkilerin nefesi; bedeninizin unuttuğu ritmi ona yeniden hatırlatır.";

const EMPHASIS = new Set(["bahçedir.", "zaman,", "ritmi"]);

function LitWord({ word, range, progress, still }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const italic = EMPHASIS.has(word);
  return (
    <motion.span style={still ? undefined : { opacity }} className={`inline-block ${italic ? "italic text-bronze" : ""}`}>
      {word}&nbsp;
    </motion.span>
  );
}

function ScrollLitParagraph() {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = TEXT.split(" ");

  return (
    <p ref={ref} className="font-serif text-[clamp(1.9rem,4.1vw,4rem)] font-light leading-[1.12] tracking-[-0.01em]">
      {words.map((w, i) => (
        <LitWord key={i} word={w} still={reduce} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

const ELEMENTS = [
  { n: "I", title: "Taş", text: "Volkanik bazalt ve Marmara mermeri. Isıyı tutar, bedeni topraklar.", image: img.stonesHand, mask: "mask-arch", alt: "Sırta yerleştirilen sıcak bazalt taşlar" },
  { n: "II", title: "Su", text: "Arınma odasından su bahçesine; her ritüel suyun sesiyle başlar.", image: img.lakeMist, mask: "mask-pebble", alt: "Sisli ormanda durgun göl" },
  { n: "III", title: "Bitki", text: "Kendi seramızda yetişen otlar, yağlarımızın ve çaylarımızın kaynağı.", image: img.eucalyptusOil, mask: "mask-leaf", alt: "Okaliptüs dalı ve yağ şişesi" },
];

export default function Manifesto() {
  return (
    <section id="felsefe" className="paper relative scroll-mt-24 px-5 pb-28 pt-24 md:px-10 md:pb-40 md:pt-48 lg:px-16" aria-labelledby="felsefe-baslik">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionMark number="01" label="Felsefe" />
          <div className="relative mt-6 hidden md:block">
            <Frame src={img.oilShadow} alt="Palmiye gölgesinde amber cam yağ şişesi" className="aspect-[3/4] w-[78%]" mask="mask-arch" reveal="rise" sizes="26vw" />
            <Frame
              src={img.pebbles}
              alt="Su bahçesinden çakıl taşları"
              className="absolute -bottom-12 right-0 aspect-square w-[44%] shadow-[0_30px_60px_-25px_rgb(23_37_31/0.55)]"
              mask="mask-pebble"
              reveal="bloom"
              delay={0.3}
              parallax={18}
              sizes="14vw"
            />
            <p className="label mt-16 text-forest/55">Fig. 02 — Gölge & yağ, koku atölyesi</p>
          </div>
        </div>

        <div className="md:col-span-8 md:pt-24">
          <h2 id="felsefe-baslik" className="label mb-8 text-bronze">
            Manifesto · Bahçenin felsefesi
          </h2>
          <ScrollLitParagraph />

          <div className="mt-24 grid gap-14 md:grid-cols-3 md:gap-10">
            {ELEMENTS.map((e, i) => (
              <FadeIn key={e.n} delay={i * 0.15} className={`relative ${i === 1 ? "md:mt-24" : i === 2 ? "md:mt-48" : ""}`}>
                <Frame src={e.image} alt={e.alt} className="mb-6 aspect-[4/5] w-[72%]" mask={e.mask} reveal="rise" delay={i * 0.12} parallax={8} sizes="(min-width: 768px) 18vw, 70vw" />
                <Hairline className="mb-6" delay={i * 0.15} />
                <span className="font-serif text-sm italic text-bronze">{e.n}</span>
                <h3 className="display mt-2 text-[clamp(3rem,5vw,4.5rem)]">{e.title}</h3>
                <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-forest/70">{e.text}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
