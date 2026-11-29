"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brand, faqs } from "@/lib/data";
import { FadeIn, Hairline, EASE } from "@/components/ui/Reveal";
import { simulateSubmit } from "@/lib/booking";
import { useBooking } from "@/components/booking/BookingProvider";

/** Abstract line map: Bosphorus shoreline, Kuzguncuk streets and a pulsing pin. */
export function MapArt() {
  const draw = (delay) => ({
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
    transition: { duration: 2.4, delay, ease: [0.65, 0, 0.35, 1] },
  });
  return (
    <figure className="relative">
      <svg viewBox="0 0 400 480" className="h-auto w-full text-forest" fill="none" stroke="currentColor" aria-labelledby="map-title" role="img">
        <title id="map-title">Kuzguncuk ve Boğaz kıyısını gösteren soyut harita</title>
        {/* Water */}
        <motion.path {...draw(0)} d="M0,40 C60,70 90,140 70,210 C50,290 90,360 60,480" strokeWidth="1" className="text-gold" />
        <motion.path {...draw(0.1)} d="M0,70 C48,98 70,150 52,214 C34,288 70,360 42,480" strokeWidth="0.5" strokeDasharray="2 5" className="text-gold" />
        {/* Streets */}
        <motion.path {...draw(0.3)} d="M72,180 C150,170 240,190 400,150" strokeWidth="0.8" opacity="0.6" />
        <motion.path {...draw(0.4)} d="M80,250 C170,260 230,240 400,268" strokeWidth="0.8" opacity="0.6" />
        <motion.path {...draw(0.5)} d="M160,0 C170,120 190,300 175,480" strokeWidth="0.8" opacity="0.6" />
        <motion.path {...draw(0.6)} d="M270,0 C260,140 300,320 290,480" strokeWidth="0.6" opacity="0.4" />
        <motion.path {...draw(0.7)} d="M175,330 C230,320 300,350 400,340" strokeWidth="0.6" opacity="0.4" />
        <motion.path {...draw(0.8)} d="M66,110 C120,100 200,90 270,60" strokeWidth="0.6" opacity="0.4" />
        {/* Garden block */}
        <motion.path {...draw(1)} d="M188,196 h56 v46 h-56 z" strokeWidth="0.8" />
        <circle cx="216" cy="219" r="4" className="fill-forest" stroke="none" />
        <motion.circle
          cx="216"
          cy="219"
          r="4"
          stroke="currentColor"
          strokeWidth="0.8"
          animate={{ r: [4, 26], opacity: [0.8, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        />
      </svg>
      <span className="label absolute left-[16%] top-[54%] -rotate-[78deg] text-bronze">İstanbul Boğazı</span>
      <span className="label absolute left-[58%] top-[39%] text-forest">Duru Garden</span>
      <span className="label absolute left-[44%] top-[33%] text-forest/50">İcadiye Cd.</span>
    </figure>
  );
}

export function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  async function submit(e) {
    e.preventDefault();
    const errs = {};
    if (v.name.trim().length < 2) errs.name = "Adınızı yazın.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errs.email = "Geçerli bir e-posta girin.";
    if (v.message.trim().length < 10) errs.message = "Mesajınız en az 10 karakter olmalı.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    await simulateSubmit(1000);
    setStatus("sent");
  }

  const set = (k) => (e) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} role="status">
          <p className="display text-[clamp(2.6rem,5vw,4.5rem)]">
            Mesajınız <em className="text-bronze">bahçeye</em> ulaştı.
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-forest/70">
            Demo modu: bu form hiçbir yere gönderilmez. Gerçek sistemde ekibimiz bir iş günü içinde dönüş yapar.
          </p>
          <button type="button" className="label link-draw mt-8" onClick={() => { setV({ name: "", email: "", message: "" }); setStatus("idle"); }}>
            Yeni mesaj yaz
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate className="grid gap-8" exit={{ opacity: 0, y: -10 }}>
          {[
            ["name", "Adınız", "text", "name"],
            ["email", "E-posta", "email", "email"],
          ].map(([k, label, type, ac]) => (
            <div key={k}>
              <label htmlFor={`c-${k}`} className="label text-forest/60">{label}</label>
              <input
                id={`c-${k}`}
                type={type}
                autoComplete={ac}
                value={v[k]}
                onChange={set(k)}
                className="field"
                aria-invalid={errors[k] ? "true" : undefined}
                aria-describedby={errors[k] ? `c-${k}-err` : undefined}
              />
              {errors[k] && <p id={`c-${k}-err`} className="mt-2 text-sm text-[#8a3f30]">{errors[k]}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="c-message" className="label text-forest/60">Mesajınız</label>
            <textarea
              id="c-message"
              rows={3}
              value={v.message}
              onChange={set("message")}
              className="field resize-none"
              aria-invalid={errors.message ? "true" : undefined}
              aria-describedby={errors.message ? "c-message-err" : undefined}
            />
            {errors.message && <p id="c-message-err" className="mt-2 text-sm text-[#8a3f30]">{errors.message}</p>}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-forest/55">Demo form — veriler gönderilmez.</p>
            <button type="submit" disabled={status === "sending"} className="rounded-full bg-forest px-8 py-3.5 text-parchment transition-colors hover:bg-botanical disabled:opacity-50">
              <span className="label">{status === "sending" ? "Gönderiliyor…" : "Gönder"}</span>
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <Hairline delay={i * 0.08} />
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                className="group flex w-full items-baseline gap-6 py-6 text-left"
              >
                <span className="font-serif text-sm italic text-bronze">0{i + 1}</span>
                <span className={`flex-1 font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight transition-all duration-500 ${isOpen ? "italic" : "group-hover:translate-x-2"}`}>
                  {f.q}
                </span>
                <span className={`text-2xl font-light transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true">+</span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-xl pb-8 pl-10 text-[0.95rem] leading-relaxed text-forest/75">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function VisitBlock() {
  const { openBooking } = useBooking();
  return (
    <FadeIn>
      <address className="not-italic">
        {brand.address.map((a, i) => (
          <span key={a} className={`display block text-[clamp(2.4rem,4.6vw,4.4rem)] ${i === 1 ? "italic text-bronze" : ""}`}>
            {a}
          </span>
        ))}
      </address>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <a
          href="https://www.google.com/maps/search/?api=1&query=Kuzguncuk%20%C3%9Csk%C3%BCdar%20%C4%B0stanbul"
          target="_blank"
          rel="noopener noreferrer"
          className="label link-draw py-1"
        >
          Yol tarifi al ↗
        </a>
        <a href={brand.phoneHref} className="label link-draw py-1">{brand.phone}</a>
        <a href={`mailto:${brand.email}`} className="label link-draw py-1">{brand.email}</a>
        <button type="button" onClick={() => openBooking()} className="label link-draw py-1 text-bronze">
          Randevu al →
        </button>
      </div>
    </FadeIn>
  );
}
