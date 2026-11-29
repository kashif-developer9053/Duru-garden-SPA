"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { journey } from "@/lib/data";
import Botanical from "@/components/ui/Botanical";
import { useMediaQuery, useReduced } from "@/lib/hooks";
import { useBooking } from "@/components/booking/BookingProvider";

/* ─────────────────────────────────────────────────────────────
   One stage of the ritual: an arched, double-framed photograph
   that "comes into focus" as it reaches the centre of the screen.
   ───────────────────────────────────────────────────────────── */
function Stage({ stage, index, x, geo, pinned, setRef }) {
  const odd = index % 2 === 1;

  // -1 … 0 … 1  → entering from the right, centred, leaving to the left
  const local = useTransform(x, (v) => (pinned && geo ? (geo.left + v + geo.w / 2 - geo.vw / 2) / geo.vw : 0));
  const scale = useTransform(local, [-1, 0, 1], [1.3, 1.04, 1.16]);
  const shade = useTransform(local, [-0.85, 0, 0.85], [0.62, 0, 0.62]);
  const detailY = useTransform(local, [-1, 1], ["55%", "-55%"]);
  const titleX = useTransform(local, [-1, 1], ["9%", "-9%"]);
  const textY = useTransform(local, [-1, 0, 1], [60, 0, -30]);
  const textO = useTransform(local, [-0.9, -0.25, 0.6, 1], [0, 1, 1, 0.25]);

  return (
    <article
      ref={setRef}
      className={`relative flex w-[84vw] shrink-0 snap-center flex-col gap-10 md:w-auto md:flex-row md:gap-[7vw] ${
        odd ? "md:translate-y-[5vh] md:items-start" : "md:-translate-y-[4vh] md:items-end"
      }`}
      aria-labelledby={`evre-${index}`}
    >
      {/* ── Image block ── */}
      <div className={`relative aspect-[3/4] w-[68vw] shrink-0 md:h-[62vh] md:w-auto ${odd ? "md:order-2" : ""}`}>
        {/* offset gold outline: architectural double frame */}
        <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 border border-gold/45 mask-arch md:translate-x-5 md:translate-y-5" />

        <div className="absolute inset-0 overflow-hidden bg-botanical mask-arch">
          <motion.div className="absolute inset-0" style={pinned ? { scale } : undefined}>
            <Image src={stage.image} alt={stage.alt} fill sizes="(min-width: 768px) 34vw, 70vw" placeholder="blur" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/5 to-transparent" />
          <motion.div aria-hidden="true" className="absolute inset-0 bg-forest" style={{ opacity: pinned ? shade : 0 }} />
        </div>

        {/* inner hairline arch */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-3 border border-parchment/25 mask-arch md:inset-4" />

        {/* roman numeral at the keystone */}
        <span aria-hidden="true" className="absolute left-1/2 top-7 -translate-x-1/2 font-serif text-lg italic text-parchment/85 md:top-9">
          {stage.no}
        </span>

        {/* floating detail roundel */}
        <motion.div
          aria-hidden="true"
          style={pinned ? { y: detailY } : undefined}
          className={`absolute aspect-square w-[38%] overflow-hidden rounded-full ring-[6px] ring-forest md:ring-[10px] ${
            odd ? "-left-[14%] top-[12%] md:-left-[22%]" : "-right-[14%] top-[22%] md:-right-[22%]"
          }`}
        >
          <Image src={stage.detail} alt="" fill sizes="14vw" className="object-cover" />
        </motion.div>

        {/* oversized title crossing the frame edge */}
        <motion.h3
          id={`evre-${index}`}
          style={pinned ? { x: titleX } : undefined}
          className="display absolute -left-[6%] bottom-[5%] whitespace-nowrap text-[clamp(3.4rem,6.6vw,7.6rem)] italic text-parchment [text-shadow:0_10px_40px_rgb(23_37_31/0.45)] md:-left-[16%]"
        >
          {stage.title}
        </motion.h3>
      </div>

      {/* ── Text column ── */}
      <motion.div
        style={pinned ? { y: textY, opacity: textO } : undefined}
        className={`relative max-w-[78vw] md:w-[16vw] md:min-w-[240px] md:max-w-[300px] ${odd ? "md:order-1 md:mt-[10vh]" : "md:mb-[8vh]"}`}
      >
        <p className="font-serif text-6xl font-light leading-none text-gold">{stage.time}</p>
        <p className="label mt-3 text-sand">Evre {stage.no} · ritüelin {index + 1}. anı</p>
        <span aria-hidden="true" className="my-6 block h-px w-16 bg-gold/60" />
        <p className="text-[0.95rem] leading-relaxed text-sand">{stage.text}</p>
        <p className="label mt-6 text-parchment/40">Fig. — {stage.caption}</p>
      </motion.div>
    </article>
  );
}

export default function Journey() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const stageEls = useRef([]);
  const reduce = useReduced();
  const desktop = useMediaQuery("(min-width: 768px)");
  const pinned = desktop && !reduce;
  const { openBooking } = useBooking();

  const [geo, setGeo] = useState({ distance: 0, vw: 1440, stages: [] });
  const [active, setActive] = useState(-1);

  const measure = useCallback(() => {
    if (!trackRef.current) return;
    const vw = window.innerWidth;
    setGeo({
      vw,
      distance: Math.max(0, trackRef.current.scrollWidth - vw),
      stages: stageEls.current.map((el) => (el ? { left: el.offsetLeft, w: el.offsetWidth, vw } : null)),
    });
  }, []);

  useEffect(() => {
    if (!pinned) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    // images settle their size after load
    const t = setTimeout(measure, 600);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [pinned, measure]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * geo.distance);
  const ghostX = useTransform(scrollYProgress, [0, 1], ["2%", "-38%"]);

  // Which stage sits closest to the centre of the screen
  useMotionValueEvent(x, "change", (v) => {
    const centre = -v + geo.vw / 2;
    let best = -1;
    let bestD = Infinity;
    geo.stages.forEach((s, i) => {
      if (!s) return;
      const d = Math.abs(s.left + s.w / 2 - centre);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    const first = geo.stages[0];
    if (first && centre < first.left - geo.vw * 0.15) best = -1;
    if (best !== active) setActive(best);
  });

  // Marker positions on the progress line: where each stage is centred
  const markers = geo.stages.map((s) => (s && geo.distance ? Math.min(1, Math.max(0, (s.left + s.w / 2 - geo.vw / 2) / geo.distance)) : 0));

  return (
    <section
      ref={sectionRef}
      className="relative bg-forest text-parchment"
      style={pinned ? { height: `calc(100vh + ${geo.distance}px)` } : undefined}
      aria-labelledby="yolculuk-baslik"
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-screen items-center overflow-hidden bg-[radial-gradient(ellipse_at_35%_45%,#263d32_0%,#17251f_62%)]"
            : "overflow-hidden bg-[radial-gradient(ellipse_at_30%_30%,#263d32_0%,#17251f_70%)] py-24"
        }
      >
        {/* Ghost word drifting slower than the track — depth */}
        {pinned && (
          <motion.p
            aria-hidden="true"
            style={{ x: ghostX }}
            className="display text-outline pointer-events-none absolute -bottom-[6vh] left-0 select-none whitespace-nowrap text-[30vw] text-parchment/[0.07]"
          >
            Yolculuk · Sükûnet · Yolculuk
          </motion.p>
        )}

        <motion.div
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={`relative flex items-center gap-20 px-6 md:w-max md:gap-[11vw] md:pl-[6vw] md:pr-[10vw] ${
            pinned ? "" : "no-scrollbar snap-x snap-mandatory scroll-px-6 overflow-x-auto pb-6"
          }`}
        >
          {/* ── Intro panel with the ritual index ── */}
          <div className="w-[84vw] shrink-0 snap-start md:w-[34vw]">
            <p className="label text-gold">Bölüm 03 · Yolculuk</p>
            <h2 id="yolculuk-baslik" className="display mt-6 text-[clamp(3.4rem,7vw,7.6rem)]">
              Dört evrede
              <br />
              <em className="text-sand">bir ritüel.</em>
            </h2>
            <p className="mt-8 max-w-sm text-[0.95rem] leading-relaxed text-sand">
              Duru’da bir ritüel, masaya uzandığınız anda değil, kapıdan girdiğiniz anda başlar. Her evre bedeni bir sonrakine
              hazırlar.
            </p>
            <ol className="mt-10 max-w-sm border-t border-parchment/15">
              {journey.map((s, i) => (
                <li
                  key={s.no}
                  className={`flex items-baseline gap-5 border-b border-parchment/15 py-3 transition-colors duration-500 ${
                    active === i ? "text-parchment" : "text-parchment/55"
                  }`}
                >
                  <span className="w-6 font-serif text-sm italic text-gold">{s.no}</span>
                  <span className="flex-1 font-serif text-2xl">{s.title}</span>
                  <span className="label text-sand">{s.time}</span>
                </li>
              ))}
            </ol>
            <p className="label mt-8 flex items-center gap-4 text-parchment/60">
              <span className="block h-px w-14 bg-gold" /> {pinned ? "Kaydırarak ilerleyin" : "Yana kaydırın"}
            </p>
          </div>

          {journey.map((s, i) => (
            <Stage
              key={s.no}
              stage={s}
              index={i}
              x={x}
              geo={geo.stages[i]}
              pinned={pinned}
              setRef={(el) => (stageEls.current[i] = el)}
            />
          ))}

          {/* ── Closing panel ── */}
          <div className="relative flex w-[80vw] shrink-0 snap-center items-center gap-8 md:w-[36vw]">
            <Botanical variant="branch" className="h-[44vh] max-h-[420px] shrink-0 text-gold/80" strokeWidth={0.8} />
            <div>
              <p className="font-serif text-[clamp(2rem,3.2vw,3.2rem)] italic leading-tight text-parchment">
                “Acele etmeyin.
                <br />
                Bahçe sizi bekler.”
              </p>
              <p className="label mt-6 text-sand">Toplam süre · yaklaşık iki saat</p>
              <button
                type="button"
                onClick={() => openBooking("imza-rituel")}
                className="group mt-8 inline-flex items-center gap-4 rounded-full bg-parchment py-3 pl-6 pr-3 text-forest transition-colors hover:bg-gold"
              >
                <span className="label">Bu yolculuğu ayırtın</span>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-parchment transition-transform duration-500 group-hover:-rotate-45">
                  →
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* ── Progress: line with stage markers + live readout ── */}
        {pinned && (
          <div className="absolute inset-x-[6vw] bottom-8 flex items-center gap-8" aria-hidden="true">
            <span className="label text-parchment/45">Yolculuk</span>
            <div className="relative h-px flex-1 bg-parchment/15">
              <motion.div className="absolute inset-0 origin-left bg-gold/70" style={{ scaleX: scrollYProgress }} />
              {journey.map((s, i) => (
                <span key={s.no} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${markers[i] * 100}%` }}>
                  <span
                    className={`block rounded-full transition-all duration-500 ${
                      active === i ? "h-2.5 w-2.5 bg-gold" : "h-1.5 w-1.5 bg-parchment/40"
                    }`}
                  />
                  <span
                    className={`label absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap transition-colors duration-500 ${
                      active === i ? "text-gold" : "text-parchment/35"
                    }`}
                  >
                    {s.no}
                  </span>
                </span>
              ))}
            </div>
            <span className="label w-36 text-right text-gold">
              {active >= 0 ? `${journey[active].time} · ${journey[active].title}` : "Başlangıç"}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
