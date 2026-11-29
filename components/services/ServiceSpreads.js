"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services, categories, formatPrice, formatDuration } from "@/lib/data";
import Frame from "@/components/ui/Frame";
import { FadeIn, Hairline, EASE } from "@/components/ui/Reveal";
import { useBooking } from "@/components/booking/BookingProvider";

// Rotating set of compositions: image size, mask, side and reveal differ per spread.
const COMPOSITIONS = [
  { img: "md:col-span-6", text: "md:col-span-5 md:col-start-8", aspect: "aspect-[4/5]", mask: "mask-arch", reveal: "rise", flip: false },
  { img: "md:col-span-4 md:col-start-8", text: "md:col-span-5 md:col-start-2", aspect: "aspect-[3/4]", mask: "", reveal: "sweep", flip: true },
  { img: "md:col-span-7", text: "md:col-span-4 md:col-start-9", aspect: "aspect-[16/11]", mask: "mask-portal", reveal: "split", flip: false },
  { img: "md:col-span-5 md:col-start-7", text: "md:col-span-4 md:col-start-2", aspect: "aspect-square", mask: "mask-leaf", reveal: "bloom", flip: true },
];

export default function ServiceSpreads() {
  const [filter, setFilter] = useState("all");
  const { openBooking } = useBooking();
  const list = filter === "all" ? services : services.filter((s) => s.category === filter);

  return (
    <section className="px-5 pb-32 md:px-10 lg:px-16" aria-label="Ritüel listesi">
      <div className="sticky top-20 z-20 -mx-5 mb-16 flex gap-6 overflow-x-auto bg-parchment/95 px-5 py-4 backdrop-blur-md no-scrollbar md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none" role="group" aria-label="Kategori filtresi">
        {[["all", "Tümü"], ...Object.entries(categories)].map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k)}
            aria-pressed={filter === k}
            className={`relative shrink-0 pb-1 font-serif text-xl transition-colors md:text-2xl ${filter === k ? "italic text-forest" : "text-forest/45 hover:text-forest"}`}
          >
            {v}
            {filter === k && <motion.span layoutId="svc-filter" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}
          </button>
        ))}
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        {list.map((s, i) => {
          const c = COMPOSITIONS[i % COMPOSITIONS.length];
          return (
            <motion.article
              key={s.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative mb-28 md:mb-44"
              aria-labelledby={`svc-t-${s.id}`}
            >
              <div className="grid items-end gap-10 md:grid-cols-12">
                <div className={`${c.img} ${c.flip ? "md:order-2" : ""}`}>
                  <Frame src={s.image} alt={s.title} className={`w-full ${c.aspect}`} mask={c.mask} reveal={c.reveal} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
                <div className={`${c.text} ${c.flip ? "md:order-1" : ""}`}>
                  <span aria-hidden="true" className="display text-outline-gold block text-[clamp(5rem,10vw,9rem)]">
                    {s.no}
                  </span>
                  <p className="label mt-4 text-bronze">{categories[s.category]}</p>
                  <h2 id={`svc-t-${s.id}`} className="display mt-3 text-[clamp(2.8rem,5vw,5rem)] leading-[0.92]">
                    {s.title}
                  </h2>
                  <FadeIn>
                    <p className="mt-6 text-[0.95rem] leading-relaxed text-forest/75">{s.description}</p>
                    <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-forest/70">
                      {s.includes.map((x) => (
                        <li key={x} className="before:mr-2 before:text-gold before:content-['—']">
                          {x}
                        </li>
                      ))}
                    </ul>
                  </FadeIn>
                  <Hairline className="mt-8" />
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-serif text-2xl">
                      {formatDuration(s.duration)} <span className="text-gold">·</span> {formatPrice(s.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() => openBooking(s.id)}
                      className="group inline-flex items-center gap-3 rounded-full bg-forest py-2.5 pl-6 pr-2.5 text-parchment transition-colors hover:bg-botanical"
                    >
                      <span className="label">Ayırt</span>
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-parchment/10 transition-all duration-500 group-hover:-rotate-45 group-hover:bg-gold group-hover:text-forest">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </AnimatePresence>
    </section>
  );
}
