"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReduced } from "@/lib/hooks";
import { brand, navLinks } from "@/lib/data";
import Botanical from "@/components/ui/Botanical";
import CircleBadge from "@/components/ui/CircleBadge";
import { useBooking } from "@/components/booking/BookingProvider";
import { SplitText } from "@/components/ui/Reveal";

export default function Footer() {
  const ref = useRef(null);
  const reduce = useReduced();
  const { openBooking } = useBooking();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const rise = useTransform(scrollYProgress, [0.35, 1], ["40%", "0%"]);
  const spread = useTransform(scrollYProgress, [0.35, 1], ["-0.08em", "-0.035em"]);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer ref={ref} className="relative z-10 bg-forest text-parchment">
      {/* Organic arch transition into the final chapter */}
      <svg
        className="pointer-events-none absolute bottom-[calc(100%-1px)] left-0 h-[min(8vw,100px)] w-full text-forest"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,10 C18,1 38,0 50,0 C62,0 82,1 100,10 Z" fill="currentColor" />
      </svg>

      <Botanical
        variant="fern"
        className="pointer-events-none absolute -left-10 top-0 h-[70%] text-gold/25 md:left-[4%]"
        strokeWidth={0.7}
        duration={4}
      />
      <Botanical
        variant="branch"
        className="pointer-events-none absolute right-[3%] top-[18%] hidden h-[40%] text-moss/40 lg:block"
        strokeWidth={0.7}
        duration={4}
        delay={0.6}
      />

      <div className="relative px-5 pt-16 md:px-10 lg:px-16 lg:pt-24">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8 md:col-start-2">
            <p className="label mb-6 text-gold">Son bölüm · Kapanış</p>
            <SplitText
              as="h2"
              text="Bahçe, sessizce sizi bekliyor."
              className="display block max-w-4xl text-[clamp(3rem,7.5vw,7.5rem)]"
            />
          </div>
          <div className="md:col-span-2 md:justify-self-end">
            <CircleBadge tone="light" size={140} onClick={() => openBooking()} text="Randevu Al · Kendinize Zaman Ayırın · " />
          </div>
        </div>

        <div className="mt-20 grid gap-12 border-t border-parchment/10 pt-12 text-sm sm:grid-cols-2 md:grid-cols-12">
          <div className="md:col-span-3 md:col-start-2">
            <p className="label mb-4 text-gold">Ziyaret</p>
            <address className="not-italic leading-relaxed text-parchment/75">
              {brand.address.map((a) => (
                <span key={a} className="block">
                  {a}
                </span>
              ))}
            </address>
            <p className="label mt-4 text-parchment/40">{brand.coords}</p>
          </div>
          <div className="md:col-span-3">
            <p className="label mb-4 text-gold">Saatler</p>
            <dl className="space-y-1.5 text-parchment/75">
              {brand.hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-4 md:block">
                  <dt className="text-parchment/45">{h.day}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <nav className="md:col-span-2" aria-label="Alt menü">
            <p className="label mb-4 text-gold">Yolculuk</p>
            <ul className="space-y-1.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-draw font-serif text-xl">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="sm:col-span-2 md:col-span-3">
            <p className="label mb-4 text-gold">Mevsim mektubu</p>
            <p className="mb-4 text-parchment/60">Her mevsim bir kez: yeni ritüeller, bahçeden notlar.</p>
            {sent ? (
              <p className="font-serif text-xl italic text-sand" role="status">
                Teşekkürler — demo sitede kayıt tutulmaz.
              </p>
            ) : (
              <form
                className="flex items-end gap-3 text-parchment"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setSent(true);
                }}
              >
                <label htmlFor="newsletter" className="sr-only">
                  E-posta adresiniz
                </label>
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e-posta adresiniz"
                  className="field !text-xl"
                />
                <button type="submit" className="label shrink-0 pb-3 text-gold hover:text-parchment">
                  Katıl →
                </button>
              </form>
            )}
            <div className="mt-6 flex flex-col gap-1">
              <a href={brand.phoneHref} className="link-draw self-start text-parchment/75">
                {brand.phone}
              </a>
              <a href={`mailto:${brand.email}`} className="link-draw self-start text-parchment/75">
                {brand.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized brand typography rising into place */}
      <div className="relative mt-16 overflow-hidden" aria-hidden="true">
        <motion.p
          style={reduce ? undefined : { y: rise, letterSpacing: spread }}
          className="display whitespace-nowrap px-3 text-center text-[19.5vw] leading-[0.78] text-parchment"
        >
          Duru <em className="text-gold">Garden</em>
        </motion.p>
      </div>

      <div className="relative flex flex-col gap-3 border-t border-parchment/10 px-5 py-6 text-xs text-parchment/45 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <p>© {new Date().getFullYear()} Duru Garden · Demo tanıtım sitesi — gerçek rezervasyon alınmaz.</p>
        <p>Fotoğraflar: Unsplash &amp; Pexels (geçici) · Kuzguncuk, İstanbul</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          className="label link-draw self-start text-parchment/70 md:self-auto"
        >
          Başa dön ↑
        </button>
      </div>
    </footer>
  );
}
