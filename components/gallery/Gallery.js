"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useScroll, useTransform } from "framer-motion";
import { gallery, galleryCategories } from "@/lib/data";
import { useDialogFocus, useMediaQuery, useScrollLock, useReduced } from "@/lib/hooks";
import { EASE } from "@/components/ui/Reveal";

const ASPECTS = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[2/3]", "aspect-[5/4]", "aspect-[3/4]", "aspect-[4/3]"];
const maskFor = (i) => (i % 7 === 2 ? "mask-arch" : i % 9 === 5 ? "mask-pebble" : i % 11 === 8 ? "mask-portal" : "");

function Column({ items, speed, progress, reduce, onOpen, className = "" }) {
  const y = useTransform(progress, [0, 1], [0, speed]);
  return (
    <motion.div style={reduce ? undefined : { y }} className={`flex flex-col gap-8 md:gap-14 ${className}`}>
      {items.map(({ item, index }) => (
        <motion.figure
          key={item.id}
          layout
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <button
            type="button"
            onClick={() => onOpen(index)}
            className="group block w-full text-left"
            aria-label={`${item.title} görselini büyüt`}
          >
            <motion.div layoutId={`g-${item.id}`} className={`relative overflow-hidden ${ASPECTS[index % ASPECTS.length]} ${maskFor(index)}`}>
              <Image
                src={item.image}
                alt={`${item.title} — ${item.place}`}
                fill
                sizes="(min-width: 768px) 32vw, 48vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-silk)] group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-forest/0 transition-colors duration-700 group-hover:bg-forest/20" />
              <span className="label absolute bottom-4 left-4 translate-y-3 text-parchment opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                Büyüt +
              </span>
            </motion.div>
            <figcaption className="mt-3 flex items-baseline gap-3">
              <span className="font-serif text-sm italic text-bronze">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-serif text-xl">{item.title}</span>
              <span className="label ml-auto text-forest/50">{item.place}</span>
            </figcaption>
          </button>
        </motion.figure>
      ))}
    </motion.div>
  );
}

export default function Gallery() {
  const [cat, setCat] = useState("Tümü");
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  const reduce = useReduced();
  const desktop = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const items = useMemo(() => (cat === "Tümü" ? gallery : gallery.filter((g) => g.category === cat)), [cat]);
  const cols = desktop ? 3 : 2;
  const columns = useMemo(() => {
    const out = Array.from({ length: cols }, () => []);
    items.forEach((item, index) => out[index % cols].push({ item, index }));
    return out;
  }, [items, cols]);
  const speeds = desktop ? [-60, -220, -110] : [-30, -90];

  return (
    <LayoutGroup>
      <section ref={ref} className="px-5 pb-32 md:px-10 lg:px-16" aria-label="Galeri">
        <div className="mb-16 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-b border-forest/15 pb-5" role="group" aria-label="Galeri filtresi">
          {galleryCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`relative font-serif text-2xl transition-colors md:text-3xl ${cat === c ? "italic text-forest" : "text-forest/40 hover:text-forest"}`}
            >
              {c}
              {cat === c && <motion.span layoutId="gal-filter" className="absolute -bottom-[21px] left-0 right-0 h-px bg-gold" />}
            </button>
          ))}
          <span className="label ml-auto text-forest/55">{items.length} kare</span>
        </div>

        <div className={`grid gap-4 md:gap-10 ${desktop ? "grid-cols-3" : "grid-cols-2"}`}>
          {columns.map((col, i) => (
            <Column
              key={i}
              items={col}
              speed={speeds[i]}
              progress={scrollYProgress}
              reduce={reduce}
              onOpen={setOpen}
              className={i === 1 ? "pt-16 md:pt-40" : i === 2 ? "md:pt-16" : ""}
            />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {open !== null && items[open] && <Lightbox items={items} index={open} setIndex={setOpen} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </LayoutGroup>
  );
}

function Lightbox({ items, index, setIndex, onClose }) {
  const ref = useRef(null);
  const [origin] = useState(index);
  const [dir, setDir] = useState(0);
  useScrollLock(true);
  useDialogFocus(ref, true, onClose);
  const item = items[index];
  const ratio = item.image.width / item.image.height;

  const go = useCallback(
    (d) => {
      setDir(d);
      setIndex((i) => (i + d + items.length) % items.length);
    },
    [items.length, setIndex]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — büyük görünüm`}
      className="fixed inset-0 z-[95] flex flex-col bg-forest text-parchment"
      initial={{ backgroundColor: "rgba(23,37,31,0)" }}
      animate={{ backgroundColor: "rgba(23,37,31,1)" }}
      exit={{ backgroundColor: "rgba(23,37,31,0)", transition: { duration: 0.6, delay: 0.1 } }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="flex items-center justify-between px-5 py-5 md:px-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.4 } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        <p className="label text-sand">
          Sessizliğin arşivi · <span className="text-parchment">{String(index + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
        </p>
        <button type="button" onClick={onClose} className="label group flex items-center gap-3" data-autofocus>
          Kapat
          <span className="grid h-9 w-9 place-items-center rounded-full border border-parchment/30 transition-colors group-hover:bg-parchment group-hover:text-forest">✕</span>
        </button>
      </motion.div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-5 md:px-24">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={item.id}
            layoutId={index === origin ? `g-${item.id}` : undefined}
            custom={dir}
            initial={index === origin ? false : { opacity: 0, x: dir * 80, clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 0, x: dir * -80 }}
            transition={{ duration: 0.9, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
            className="relative cursor-grab overflow-hidden active:cursor-grabbing"
            style={{ aspectRatio: ratio, width: `min(100%, ${(66 * ratio).toFixed(2)}vh)` }}
          >
            <Image src={item.image} alt={`${item.title} — ${item.place}`} fill sizes="90vw" placeholder="blur" className="pointer-events-none object-cover" priority />
          </motion.div>
        </AnimatePresence>

        <button type="button" onClick={() => go(-1)} className="label absolute left-3 top-1/2 hidden -translate-y-1/2 py-6 text-sand hover:text-parchment md:block" aria-label="Önceki görsel">
          ← Önceki
        </button>
        <button type="button" onClick={() => go(1)} className="label absolute right-3 top-1/2 hidden -translate-y-1/2 py-6 text-sand hover:text-parchment md:block" aria-label="Sonraki görsel">
          Sonraki →
        </button>
      </div>

      <motion.div
        className="flex items-end justify-between gap-6 px-5 pb-6 pt-4 md:px-10 md:pb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.8, ease: EASE } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        <AnimatePresence mode="wait">
          <motion.div key={item.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: EASE }}>
            <p className="label text-gold">Fig. {String(index + 1).padStart(2, "0")} · {item.category}</p>
            <p className="display mt-2 text-[clamp(2.4rem,5vw,4.5rem)]">{item.title}</p>
            <p className="mt-1 font-serif text-lg italic text-sand">{item.place}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex gap-5 md:hidden">
          <button type="button" onClick={() => go(-1)} className="label py-2" aria-label="Önceki görsel">←</button>
          <button type="button" onClick={() => go(1)} className="label py-2" aria-label="Sonraki görsel">→</button>
        </div>
        <p className="label hidden text-parchment/40 md:block">← → tuşları · sürükleyin</p>
      </motion.div>
    </motion.div>
  );
}
