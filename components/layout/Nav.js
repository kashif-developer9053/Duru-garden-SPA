"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, brand } from "@/lib/data";
import { useBooking } from "@/components/booking/BookingProvider";
import { useDialogFocus, useScrollLock } from "@/lib/hooks";
import { EASE } from "@/components/ui/Reveal";

export function Logo({ light = false }) {
  return (
    <span className={`flex items-baseline gap-2 ${light ? "text-parchment" : "text-forest"}`}>
      <svg viewBox="0 0 20 28" className="h-6 w-4 self-center text-gold" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M10 27V6" />
        <path d="M10 6c0-3 2-5 4-5 0 3-2 5-4 5zM10 13c-1-3-4-4-6-4 0 3 3 5 6 4zM10 13c1-3 4-4 6-4 0 3-3 5-6 4zM10 20c-1-3-4-4-6-4 0 3 3 5 6 4zM10 20c1-3 4-4 6-4 0 3-3 5-6 4z" />
      </svg>
      <span className="font-serif text-[1.7rem] leading-none italic tracking-tight">Duru</span>
      <span className="label !text-[0.6rem] !tracking-[0.35em]">Garden</span>
    </span>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 160 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });

  useEffect(() => setOpen(false), [pathname]);

  const light = open;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[86]"
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div
          className={`mx-3 mt-3 flex items-center justify-between rounded-full px-4 py-2.5 transition-[background-color,box-shadow,backdrop-filter] duration-700 md:mx-6 md:px-6 ${
            scrolled && !open ? "bg-parchment/80 shadow-[0_1px_0_rgb(23_37_31/0.06)] backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <Link href="/" aria-label={`${brand.name} — ana sayfa`} className="relative z-10">
            <Logo light={light} />
          </Link>

          <p
            className={`label hidden transition-colors duration-500 lg:block ${light ? "text-sand" : "text-forest/55"}`}
            aria-hidden="true"
          >
            {brand.tagline} — Kuzguncuk
          </p>

          <div className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openBooking();
              }}
              className={`group relative hidden overflow-hidden rounded-full border px-5 py-2.5 transition-colors duration-500 sm:block ${
                light ? "border-parchment/30 text-parchment" : "border-forest/25 text-forest"
              }`}
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 rounded-full bg-gold transition-transform duration-500 ease-[var(--ease-silk)] group-hover:scale-y-100" />
              <span className="label relative group-hover:text-forest">Randevu</span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className={`group flex items-center gap-3 rounded-full px-4 py-2.5 transition-colors duration-500 ${
                light ? "bg-parchment text-forest" : "bg-forest text-parchment"
              }`}
            >
              <span className="label w-11 text-left">{open ? "Kapat" : "Menü"}</span>
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0.5"}`}
                />
                <span
                  className={`absolute left-0 h-px bg-current transition-all duration-500 ${
                    open ? "top-1.5 w-full -rotate-45" : "top-2.5 w-3/5 group-hover:w-full"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MenuOverlay pathname={pathname} onClose={() => setOpen(false)} onBook={() => { setOpen(false); openBooking(); }} />}</AnimatePresence>
    </>
  );
}

function MenuOverlay({ pathname, onClose, onBook }) {
  const ref = useRef(null);
  const [active, setActive] = useState(() => Math.max(0, navLinks.findIndex((l) => l.href === pathname)));
  useScrollLock(true);
  useDialogFocus(ref, true, onClose);

  return (
    <motion.div
      ref={ref}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menüsü"
      className="fixed inset-0 z-[85] overflow-y-auto bg-forest text-parchment"
      initial={{ clipPath: "circle(0% at 92% 4%)" }}
      animate={{ clipPath: "circle(150% at 92% 4%)" }}
      exit={{ clipPath: "circle(0% at 92% 4%)" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <button
        type="button"
        onClick={onClose}
        className="label sr-only z-10 rounded-full bg-parchment px-4 py-2 text-forest focus:not-sr-only focus:fixed focus:right-6 focus:top-20"
      >
        Menüyü kapat
      </button>
      <div className="grid min-h-full grid-cols-1 gap-10 px-5 pb-10 pt-28 md:px-10 lg:grid-cols-12 lg:px-16 lg:pt-32">
        <nav className="lg:col-span-7" aria-label="Ana menü">
          <ul>
            {navLinks.map((l, i) => {
              const current = pathname === l.href;
              return (
                <li key={l.href} className="overflow-hidden border-b border-parchment/10">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%", transition: { duration: 0.4 } }}
                    transition={{ duration: 0.9, delay: 0.35 + i * 0.07, ease: EASE }}
                  >
                    <Link
                      href={l.href}
                      onClick={onClose}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-current={current ? "page" : undefined}
                      className="group flex items-baseline gap-5 py-3 md:gap-8 md:py-4"
                    >
                      <span className="w-8 font-serif text-base italic text-gold">0{i + 1}</span>
                      <span
                        className={`display text-[clamp(2.9rem,8vw,6.5rem)] transition-all duration-700 ease-[var(--ease-silk)] group-hover:translate-x-4 group-hover:italic group-focus-visible:italic ${
                          active === i ? "text-parchment" : "text-parchment/45"
                        }`}
                      >
                        {l.label}
                      </span>
                      {current && <span className="mb-auto mt-4 h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />}
                      <span className="label ml-auto hidden text-sand opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block">
                        {l.note}
                      </span>
                    </Link>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="relative aspect-[3/4] w-full overflow-hidden mask-arch">
            <AnimatePresence>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                <Image src={navLinks[active].image} alt="" fill sizes="30vw" className="object-cover" placeholder="blur" />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="label mt-4 text-sand">Fig. 0{active + 1} — {navLinks[active].note}</p>
        </div>

        <motion.div
          className="grid gap-8 border-t border-parchment/10 pt-8 text-sm text-parchment/70 sm:grid-cols-3 lg:col-span-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.8, duration: 0.8 } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <div>
            <p className="label mb-3 text-gold">Ziyaret</p>
            {brand.address.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
          <div>
            <p className="label mb-3 text-gold">Saatler</p>
            {brand.hours.map((h) => (
              <p key={h.day}>
                {h.day} · {h.time}
              </p>
            ))}
          </div>
          <div className="flex flex-col items-start gap-1">
            <p className="label mb-2 text-gold">İletişim</p>
            <a href={brand.phoneHref} className="link-draw">{brand.phone}</a>
            <a href={`mailto:${brand.email}`} className="link-draw">{brand.email}</a>
            <button type="button" onClick={onBook} className="mt-4 rounded-full bg-gold px-6 py-3 text-forest sm:hidden">
              <span className="label">Randevu al</span>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
