"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { services, categories, formatPrice, formatDuration } from "@/lib/data";
import { useBooking } from "@/components/booking/BookingProvider";
import { useMediaQuery } from "@/lib/hooks";
import { EASE, Hairline } from "@/components/ui/Reveal";

/**
 * Editorial service index — oversized numbers, alternating composition,
 * a cursor-following image preview on desktop, and expandable details.
 */
export default function ServiceIndex({ items = services }) {
  const { openBooking } = useBooking();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [hovered, setHovered] = useState(null);
  const [openId, setOpenId] = useState(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 140, damping: 22, mass: 0.6 });
  const y = useSpring(my, { stiffness: 140, damping: 22, mass: 0.6 });

  const hoveredService = items.find((s) => s.id === hovered);

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      onPointerLeave={() => setHovered(null)}
    >
      <ul>
        {items.map((s, i) => {
          const odd = i % 2 === 1;
          const isOpen = openId === s.id;
          return (
            <li key={s.id} onPointerEnter={() => setHovered(s.id)} className="relative">
              <Hairline className="text-parchment" delay={0.05 * i} origin={odd ? "right" : "left"} />
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : s.id)}
                aria-expanded={isOpen}
                aria-controls={`svc-${s.id}`}
                className="group grid w-full grid-cols-12 items-center gap-x-4 gap-y-3 py-7 text-left md:py-10"
              >
                {/* Mobile thumbnail — sizes alternate for rhythm */}
                <span
                  className={`relative col-span-3 overflow-hidden md:hidden ${odd ? "aspect-square mask-pebble" : "aspect-[3/4] mask-arch"}`}
                  aria-hidden="true"
                >
                  <Image src={s.image} alt="" fill sizes="25vw" placeholder="blur" className="object-cover" />
                </span>

                <span
                  className={`items-center gap-4 max-md:hidden md:flex ${odd ? "order-3 col-span-2 flex-row-reverse" : "col-span-2"}`}
                  aria-hidden="true"
                >
                  <span className="display text-outline-gold text-[clamp(2.4rem,4.4vw,5rem)]">{s.no}</span>
                  <span
                    className={`relative block w-[4.8vw] shrink-0 overflow-hidden transition-[width] duration-700 ease-[var(--ease-silk)] group-hover:w-[7vw] ${
                      odd ? "aspect-square mask-pebble" : "aspect-[3/4] mask-arch"
                    }`}
                  >
                    <Image src={s.image} alt="" fill sizes="7vw" placeholder="blur" className="object-cover" />
                  </span>
                </span>

                <span className={`col-span-9 md:col-span-7 ${odd ? "md:order-2 md:col-start-4" : ""}`}>
                  <span className="label mb-2 block text-gold">
                    <span className="md:hidden">{s.no} · </span>
                    {categories[s.category]}
                  </span>
                  <span className="display block text-[clamp(2.1rem,5.6vw,5.8rem)] leading-[0.9] transition-[transform,font-style] duration-700 ease-[var(--ease-silk)] group-hover:translate-x-3 group-hover:italic group-focus-visible:italic">
                    {s.title}
                  </span>
                </span>

                <span
                  className={`col-span-12 flex items-baseline justify-between gap-4 text-sm text-sand md:col-span-3 md:flex-col md:items-start md:gap-1 ${
                    odd ? "md:order-1 md:col-start-1" : "md:items-end md:text-right"
                  }`}
                >
                  <span>
                    {formatDuration(s.duration)} <span className="mx-1.5 text-gold">·</span> {formatPrice(s.price)}
                  </span>
                  <span className="label flex items-center gap-2 text-parchment/70 transition-colors group-hover:text-gold">
                    {isOpen ? "Kapat" : "Detaylar"}
                    <span className={`inline-block transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`svc-${s.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className={`grid gap-8 pb-12 md:grid-cols-12 ${odd ? "" : ""}`}>
                      <div className="relative aspect-[16/10] overflow-hidden md:col-span-4 md:col-start-3 md:aspect-[4/5] md:mask-arch">
                        <Image src={s.image} alt={s.title} fill sizes="(min-width: 768px) 30vw, 100vw" placeholder="blur" className="object-cover" />
                      </div>
                      <div className="md:col-span-5 md:col-start-8 md:self-end">
                        <p className="font-serif text-2xl leading-snug text-parchment/90">{s.description}</p>
                        <ul className="mt-6 space-y-2 border-l border-gold/40 pl-5 text-sm text-sand">
                          {s.includes.map((inc) => (
                            <li key={inc}>{inc}</li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => openBooking(s.id)}
                          className="group/cta mt-8 inline-flex items-center gap-4 rounded-full bg-parchment py-3 pl-6 pr-3 text-forest transition-colors hover:bg-gold"
                        >
                          <span className="label">Bu ritüeli ayırt</span>
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-parchment transition-transform duration-500 group-hover/cta:rotate-[-45deg]">
                            →
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
      <Hairline className="text-parchment" />

      {/* Cursor-following preview (desktop, fine pointers only) */}
      {finePointer && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 aspect-[3/4] w-[clamp(220px,19vw,320px)]"
          style={{ x, y, translateX: "-50%", translateY: "-55%" }}
        >
          <AnimatePresence>
            {hoveredService && !openId && (
              <motion.div
                key={hoveredService.id}
                className="absolute inset-0 overflow-hidden mask-arch"
                initial={{ clipPath: "inset(100% 0% 0% 0%)", rotate: -4 }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)", rotate: 0 }}
                exit={{ clipPath: "inset(0% 0% 100% 0%)", rotate: 4 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <motion.div className="absolute inset-0" initial={{ scale: 1.3 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease: EASE }}>
                  <Image src={hoveredService.image} alt="" fill sizes="20vw" className="object-cover" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
