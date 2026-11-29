"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services, brand, formatPrice, formatDuration } from "@/lib/data";
import {
  TIME_SLOTS,
  getUpcomingDays,
  isClosed,
  slotStatus,
  availableCount,
  toKey,
  fromKey,
  fmt,
  validateDetails,
  saveBooking,
  loadBookings,
  clearBookings,
  makeReference,
  simulateSubmit,
  downloadICS,
} from "@/lib/booking";
import Botanical from "@/components/ui/Botanical";
import { EASE } from "@/components/ui/Reveal";

const STEPS = ["Ritüel", "Zaman", "Bilgiler"];

const stepMotion = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  exit: { opacity: 0, y: -18, transition: { duration: 0.35, ease: EASE } },
};

export default function BookingFlow({ initialServiceId = null, variant = "page", onClose }) {
  const [step, setStep] = useState(initialServiceId ? 1 : 0);
  const [serviceId, setServiceId] = useState(initialServiceId);
  const [dateKey, setDateKey] = useState(null);
  const [time, setTime] = useState(null);
  const [details, setDetails] = useState({ name: "", phone: "", email: "", note: "", consent: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [booking, setBooking] = useState(null);
  const [now, setNow] = useState(null);
  const [saved, setSaved] = useState([]);

  // Dates depend on the visitor's clock — compute after mount to avoid hydration mismatch.
  useEffect(() => {
    setNow(new Date());
    setSaved(loadBookings());
  }, []);

  const days = useMemo(() => (now ? getUpcomingDays(now) : []), [now]);
  const service = services.find((s) => s.id === serviceId) || null;
  const date = dateKey ? fromKey(dateKey) : null;

  // First available day is pre-selected when entering the time step.
  useEffect(() => {
    if (step === 1 && !dateKey && days.length) {
      const first = days.find((d) => !isClosed(d) && availableCount(d, now) > 0);
      if (first) setDateKey(toKey(first));
    }
  }, [step, dateKey, days, now]);

  const canContinue = (step === 0 && service) || (step === 1 && dateKey && time) || step === 2;

  async function next() {
    if (step < 2) {
      if (canContinue) setStep(step + 1);
      return;
    }
    const errs = validateDetails(details);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const firstKey = Object.keys(errs)[0];
      document.getElementById(`bk-${firstKey}`)?.focus();
      return;
    }
    setStatus("submitting");
    await simulateSubmit();
    const record = {
      reference: makeReference(),
      serviceId,
      date: dateKey,
      time,
      name: details.name.trim(),
      phone: details.phone.trim(),
      email: details.email.trim(),
      note: details.note.trim(),
      createdAt: new Date().toISOString(),
      demo: true,
    };
    saveBooking(record);
    setSaved(loadBookings());
    setBooking(record);
    setStatus("done");
    setStep(3);
  }

  function restart() {
    setStep(0);
    setServiceId(null);
    setDateKey(null);
    setTime(null);
    setDetails({ name: "", phone: "", email: "", note: "", consent: false });
    setErrors({});
    setStatus("idle");
    setBooking(null);
    setNow(new Date());
  }

  const isOverlay = variant === "overlay";

  return (
    <div className={`relative grid min-h-full lg:grid-cols-12 ${isOverlay ? "h-full" : "min-h-[100svh]"}`}>
      {/* ───────── Summary panel (left): large editorial date typography ───────── */}
      <Summary service={service} date={date} time={time} step={step} />

      {/* ───────── Main column ───────── */}
      <div className={`relative flex flex-col lg:col-span-7 ${isOverlay ? "lg:h-full lg:overflow-y-auto" : ""}`}>
        <header
          className={`z-10 flex items-center justify-between gap-4 px-5 md:px-10 lg:px-14 ${
            isOverlay ? "sticky top-0 bg-parchment/90 py-5 backdrop-blur-md" : "pb-5 pt-8 lg:pt-32"
          }`}
        >
          {step < 3 ? (
            <ol className="flex items-center gap-4 md:gap-8" aria-label="Rezervasyon adımları">
              {STEPS.map((s, i) => (
                <li key={s}>
                  <button
                    type="button"
                    disabled={i > step}
                    onClick={() => i < step && setStep(i)}
                    aria-current={i === step ? "step" : undefined}
                    className={`label flex items-center gap-2 transition-colors ${
                      i === step ? "text-forest" : i < step ? "text-bronze hover:text-forest" : "text-forest/35"
                    }`}
                  >
                    <span className="font-serif text-base normal-case tracking-normal italic">0{i + 1}</span>
                    <span className="hidden sm:inline">{s}</span>
                    {i === step && <motion.span layoutId="step-dot" className="h-1 w-1 rounded-full bg-gold" />}
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <span className="label text-bronze">Onay</span>
          )}
          <div className="flex items-center gap-4">
            <span
              className="label rounded-full border border-bronze/50 px-3 py-1 text-bronze"
              title="Bu bir tanıtım sitesidir. Gerçek randevu oluşturulmaz."
            >
              Demo
            </span>
            {isOverlay && (
              <button type="button" onClick={onClose} className="label group flex items-center gap-3" aria-label="Rezervasyonu kapat">
                <span className="hidden sm:inline">Kapat</span>
                <span className="relative block h-8 w-8 rounded-full border border-forest/25 transition-colors group-hover:bg-forest">
                  <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-forest group-hover:bg-parchment" />
                  <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-forest group-hover:bg-parchment" />
                </span>
              </button>
            )}
          </div>
        </header>

        <div className="flex-1 px-5 pb-10 md:px-10 lg:px-14">
          {step < 3 && (
            <p className="mb-8 max-w-xl border-l border-gold pl-4 text-sm leading-relaxed text-forest/70">
              <strong className="font-semibold text-forest">Demo rezervasyon.</strong> Bu bir tanıtım deneyimidir; gerçek
              randevu oluşturulmaz ve bilgileriniz hiçbir sunucuya gönderilmez — yalnızca bu tarayıcıda saklanır.
            </p>
          )}

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.section key="s0" {...stepMotion} aria-labelledby="bk-h0">
                <StepTitle id="bk-h0" kicker="Adım bir" title="Hangi ritüel sizi çağırıyor?" />
                <ServicePicker value={serviceId} onChange={setServiceId} />
                {saved.length > 0 && (
                  <p className="mt-8 text-sm text-forest/60">
                    Bu tarayıcıda {saved.length} demo randevu kayıtlı ·{" "}
                    <button
                      type="button"
                      className="link-draw text-forest"
                      onClick={() => {
                        clearBookings();
                        setSaved([]);
                      }}
                    >
                      Temizle
                    </button>
                  </p>
                )}
              </motion.section>
            )}

            {step === 1 && (
              <motion.section key="s1" {...stepMotion} aria-labelledby="bk-h1">
                <StepTitle id="bk-h1" kicker="Adım iki" title="Zamanınızı seçin." />
                <DayPicker days={days} now={now} value={dateKey} onChange={(k) => { setDateKey(k); setTime(null); }} />
                {date && <TimePicker date={date} now={now} value={time} onChange={setTime} />}
              </motion.section>
            )}

            {step === 2 && (
              <motion.section key="s2" {...stepMotion} aria-labelledby="bk-h2">
                <StepTitle id="bk-h2" kicker="Adım üç" title="Sizi nasıl karşılayalım?" />
                <DetailsForm
                  values={details}
                  errors={errors}
                  onChange={(k, v) => {
                    setDetails((d) => ({ ...d, [k]: v }));
                    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
                  }}
                  onSubmit={next}
                />
              </motion.section>
            )}

            {step === 3 && booking && (
              <motion.section key="s3" {...stepMotion} aria-live="polite">
                <Confirmation booking={booking} service={service} onRestart={restart} onClose={onClose} isOverlay={isOverlay} />
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        {step < 3 && (
          <footer className="sticky bottom-0 z-10 flex items-center justify-between gap-4 border-t border-forest/10 bg-parchment/95 px-5 py-4 backdrop-blur-md md:px-10 lg:px-14">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className={`label link-draw py-2 ${step === 0 ? "invisible" : ""}`}
            >
              ← Geri
            </button>
            <button
              type="button"
              onClick={next}
              disabled={!canContinue || status === "submitting"}
              className="group relative flex items-center gap-4 overflow-hidden rounded-full bg-forest py-3.5 pl-7 pr-3.5 text-parchment transition-opacity disabled:opacity-35"
            >
              <span className="label">
                {status === "submitting" ? "Hazırlanıyor…" : step === 2 ? "Randevuyu onayla" : "Devam et"}
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-parchment/10 transition-colors group-enabled:group-hover:bg-gold group-enabled:group-hover:text-forest">
                {status === "submitting" ? (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border border-parchment/30 border-t-parchment" />
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                )}
              </span>
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════ Pieces ═══════════════════════════ */

function StepTitle({ id, kicker, title }) {
  return (
    <div className="mb-10">
      <p className="label mb-3 text-bronze">{kicker}</p>
      <h2 id={id} className="display text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.95]">
        {title}
      </h2>
    </div>
  );
}

function Summary({ service, date, time, step }) {
  return (
    <aside className="relative overflow-hidden bg-forest text-parchment lg:col-span-5 lg:h-full lg:min-h-0" aria-label="Rezervasyon özeti">
      <AnimatePresence>
        {service && (
          <motion.div
            key={service.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.45, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" placeholder="blur" />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/70 to-forest/30" />

      {/* Mobile: compact summary bar */}
      <div className="relative flex items-end justify-between gap-4 px-5 pb-5 pt-24 md:px-10 lg:hidden">
        <div className="min-w-0">
          <p className="label text-sand">Rezervasyonunuz</p>
          <p className="mt-1 truncate font-serif text-2xl">{service ? service.title : "Ritüel seçilmedi"}</p>
        </div>
        <div className="shrink-0 text-right font-serif">
          <p className="text-4xl leading-none">{date ? date.getDate() : "—"}</p>
          <p className="text-sm text-sand">{date ? `${fmt.monthShort(date)} · ${time || "--:--"}` : "tarih"}</p>
        </div>
      </div>

      {/* Desktop: large editorial composition */}
      <div className="relative hidden h-full min-h-[100svh] flex-col justify-between p-12 pt-32 lg:flex xl:p-16 xl:pt-36">
        <div>
          <p className="label text-sand">Rezervasyonunuz</p>
          <p className="mt-4 max-w-xs font-serif text-3xl italic leading-tight text-parchment/90">
            {service ? service.title : "Bir ritüel seçerek başlayın."}
          </p>
          {service && (
            <p className="label mt-3 text-sand">
              {formatDuration(service.duration)} · {formatPrice(service.price)}
            </p>
          )}
        </div>

        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={date ? toKey(date) : "none"}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex items-end gap-6"
            >
              <span className="display text-[clamp(8rem,14vw,13rem)] text-parchment">
                {date ? String(date.getDate()).padStart(2, "0") : "—"}
              </span>
              <span className="mb-4 font-serif text-2xl leading-tight">
                {date ? (
                  <>
                    <span className="capitalize">{fmt.month(date)}</span>
                    <br />
                    <span className="capitalize italic text-sand">{fmt.weekday(date)}</span>
                  </>
                ) : (
                  <span className="text-sand">tarih</span>
                )}
              </span>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex items-center gap-6 border-t border-parchment/15 pt-6">
            <span className="label text-sand">Saat</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={time || "none"}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="font-serif text-5xl"
              >
                {time || "--:--"}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="label mt-10 text-parchment/50">
            {step < 3 ? `Adım ${Math.min(step + 1, 3)} / 3` : "Tamamlandı"} · {brand.name}
          </p>
        </div>
      </div>
    </aside>
  );
}

function ServicePicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className="sr-only">Ritüel seçin</legend>
      <ul className="border-t border-forest/15">
        {services.map((s) => {
          const selected = value === s.id;
          return (
            <li key={s.id} className="border-b border-forest/15">
              <label className="group flex cursor-pointer items-baseline gap-4 py-5 md:gap-8">
                <input
                  type="radio"
                  name="service"
                  value={s.id}
                  checked={selected}
                  onChange={() => onChange(s.id)}
                  className="peer sr-only"
                />
                <span className="w-8 shrink-0 font-serif text-lg italic text-bronze">{s.no}</span>
                <span className="min-w-0 flex-1 peer-focus-visible:underline">
                  <span
                    className={`block font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-tight transition-all duration-500 ${
                      selected ? "translate-x-2 italic" : "group-hover:translate-x-2"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="mt-1 block max-w-md text-sm text-forest/60">{s.short}</span>
                </span>
                <span className="hidden shrink-0 text-right text-sm sm:block">
                  {formatDuration(s.duration)}
                  <br />
                  <span className="text-forest/60">{formatPrice(s.price)}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`relative h-4 w-4 shrink-0 self-center rounded-full border transition-colors ${
                    selected ? "border-forest bg-forest" : "border-forest/30"
                  }`}
                >
                  {selected && <span className="absolute inset-1 rounded-full bg-gold" />}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

function DayPicker({ days, now, value, onChange }) {
  if (!days.length) return <div className="h-36" aria-hidden="true" />;
  const monthLabel = (() => {
    const first = days[0];
    const last = days[days.length - 1];
    return first.getMonth() === last.getMonth()
      ? `${fmt.month(first)} ${first.getFullYear()}`
      : `${fmt.month(first)} — ${fmt.month(last)} ${last.getFullYear()}`;
  })();

  return (
    <fieldset className="mb-12">
      <legend className="label mb-4 flex w-full items-center justify-between text-forest/60">
        <span className="capitalize">{monthLabel}</span>
        <span className="normal-case tracking-normal">Pazartesi bahçe dinlenir</span>
      </legend>
      <div className="no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 md:-mx-10 md:px-10 lg:-mx-14 lg:px-14">
        {days.map((d) => {
          const key = toKey(d);
          const closed = isClosed(d);
          const free = closed ? 0 : availableCount(d, now);
          const disabled = closed || free === 0;
          const selected = value === key;
          return (
            <button
              key={key}
              type="button"
              disabled={disabled}
              onClick={() => onChange(key)}
              aria-pressed={selected}
              aria-label={`${fmt.long(d)}${closed ? ", kapalı" : free === 0 ? ", dolu" : `, ${free} boş saat`}`}
              className={`relative flex w-[76px] shrink-0 snap-start flex-col items-center gap-1 rounded-t-full pb-4 pt-5 transition-colors duration-500 ${
                selected
                  ? "bg-forest text-parchment"
                  : disabled
                    ? "text-forest/25"
                    : "bg-sand/25 hover:bg-sand/50"
              }`}
            >
              <span className="label !text-[0.625rem] capitalize">{fmt.weekdayShort(d)}</span>
              <span className={`font-serif text-4xl leading-none ${disabled && !selected ? "line-through decoration-1" : ""}`}>
                {d.getDate()}
              </span>
              <span className="text-[0.7rem] capitalize opacity-70">{closed ? "kapalı" : free === 0 ? "dolu" : fmt.monthShort(d)}</span>
              {selected && <motion.span layoutId="day-mark" className="absolute bottom-1.5 h-1 w-1 rounded-full bg-gold" />}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function TimePicker({ date, now, value, onChange }) {
  const groups = TIME_SLOTS.reduce((acc, s) => {
    (acc[s.period] = acc[s.period] || []).push(s);
    return acc;
  }, {});

  return (
    <fieldset>
      <legend className="label mb-6 text-forest/60">
        <span className="capitalize">{fmt.long(date)}</span>
      </legend>
      <div className="space-y-8">
        {Object.entries(groups).map(([period, slots]) => (
          <div key={period} className="grid gap-4 md:grid-cols-[9rem_1fr] md:items-baseline">
            <p className="font-serif text-lg italic text-bronze">{period}</p>
            <div className="flex flex-wrap gap-x-2 gap-y-3">
              {slots.map((s) => {
                const st = slotStatus(date, s.time, now);
                const open = st === "open";
                const selected = value === s.time;
                return (
                  <button
                    key={s.time}
                    type="button"
                    disabled={!open}
                    onClick={() => onChange(s.time)}
                    aria-pressed={selected}
                    aria-label={`${s.time}${open ? "" : st === "past" ? ", geçmiş" : ", dolu"}`}
                    className={`relative rounded-full px-5 py-2 font-serif text-[1.9rem] leading-none transition-all duration-500 ${
                      selected
                        ? "bg-forest text-parchment"
                        : open
                          ? "hover:bg-sand/40"
                          : "text-forest/25 line-through decoration-1"
                    }`}
                  >
                    {s.time}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

function DetailsForm({ values, errors, onChange, onSubmit }) {
  const field = (key, label, props = {}) => (
    <div className={props.wide ? "md:col-span-2" : ""}>
      <label htmlFor={`bk-${key}`} className="label text-forest/60">
        {label}
      </label>
      {props.textarea ? (
        <textarea
          id={`bk-${key}`}
          rows={2}
          className="field resize-none"
          value={values[key]}
          placeholder={props.placeholder}
          onChange={(e) => onChange(key, e.target.value)}
        />
      ) : (
        <input
          id={`bk-${key}`}
          className="field"
          value={values[key]}
          placeholder={props.placeholder}
          type={props.type || "text"}
          inputMode={props.inputMode}
          autoComplete={props.autoComplete}
          aria-invalid={errors[key] ? "true" : undefined}
          aria-describedby={errors[key] ? `bk-${key}-err` : undefined}
          onChange={(e) => onChange(key, e.target.value)}
        />
      )}
      {errors[key] && (
        <p id={`bk-${key}-err`} className="mt-2 text-sm text-[#8a3f30]">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="grid gap-x-10 gap-y-8 md:grid-cols-2"
    >
      {field("name", "Ad soyad *", { autoComplete: "name", placeholder: "Adınız" })}
      {field("phone", "Telefon *", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "05__ ___ __ __" })}
      {field("email", "E-posta (isteğe bağlı)", { type: "email", autoComplete: "email", placeholder: "ornek@eposta.com", wide: true })}
      {field("note", "Terapistinize not", { textarea: true, wide: true, placeholder: "Hassasiyetler, tercih edilen baskı, özel durumlar…" })}
      <div className="md:col-span-2">
        <label className="flex cursor-pointer items-start gap-4 text-sm leading-relaxed text-forest/75">
          <input
            id="bk-consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => onChange("consent", e.target.checked)}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? "bk-consent-err" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-full border border-forest/40 transition-colors checked:border-forest checked:bg-forest checked:shadow-[inset_0_0_0_4px_var(--color-forest),inset_0_0_0_10px_var(--color-gold)]"
          />
          <span>
            Bilgilerimin yalnızca bu demo rezervasyonu göstermek amacıyla tarayıcımda saklanacağını anlıyorum. (KVKK aydınlatma
            metni gerçek sistemde burada yer alır.)
          </span>
        </label>
        {errors.consent && (
          <p id="bk-consent-err" className="mt-2 text-sm text-[#8a3f30]">
            {errors.consent}
          </p>
        )}
      </div>
      <button type="submit" className="sr-only">
        Randevuyu onayla
      </button>
    </form>
  );
}

function Confirmation({ booking, service, onRestart, onClose, isOverlay }) {
  const d = fromKey(booking.date);
  const firstName = booking.name.split(" ")[0];
  const rows = [
    ["Ritüel", service.title],
    ["Tarih", fmt.long(d)],
    ["Saat", booking.time],
    ["Süre", formatDuration(service.duration)],
    ["Ücret", `${formatPrice(service.price)} · ödeme mekânda`],
    ["Adres", brand.address.join(", ")],
  ];

  return (
    <div className="relative pt-4">
      <Botanical variant="fern" className="pointer-events-none absolute -right-4 -top-6 hidden h-80 text-gold/70 md:block" duration={3} />
      <p className="label text-bronze">Demo rezervasyon oluşturuldu</p>
      <h2 className="display mt-4 text-[clamp(3.2rem,7vw,6.5rem)]">
        Teşekkürler,
        <br />
        <em className="text-bronze">{firstName}.</em>
      </h2>
      <p className="mt-6 max-w-md text-forest/70">
        Bahçe sizi bekliyor. Ritüelinizden yirmi dakika önce gelmenizi öneririz; karşılama çayınız hazır olacak.
      </p>

      <div className="mt-10 flex items-baseline gap-4">
        <span className="label text-forest/60">Referans</span>
        <span className="font-serif text-3xl tracking-wider">{booking.reference}</span>
      </div>

      <dl className="mt-8 border-t border-forest/15">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-forest/15 py-3.5 text-sm md:grid-cols-[9rem_1fr]">
            <dt className="label pt-0.5 text-forest/55">{k}</dt>
            <dd className="capitalize-first">{v}</dd>
          </div>
        ))}
      </dl>

      <div role="note" className="mt-8 bg-sand/30 p-5 text-sm leading-relaxed">
        <strong className="font-semibold">Bu bir demo rezervasyondur.</strong> Gerçek bir randevu oluşturulmadı, ödeme alınmadı ve
        hiçbir veri sunucuya gönderilmedi. Kayıt yalnızca bu tarayıcının yerel depolamasında tutulur.
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="button"
          onClick={() => downloadICS({ reference: booking.reference, service, date: booking.date, time: booking.time, address: brand.address })}
          className="rounded-full bg-forest px-7 py-3.5 text-parchment transition-colors hover:bg-botanical"
        >
          <span className="label">Takvime ekle (.ics)</span>
        </button>
        <button type="button" onClick={onRestart} className="label link-draw py-2">
          Yeni bir randevu
        </button>
        {isOverlay ? (
          <button type="button" onClick={onClose} className="label link-draw py-2">
            Kapat
          </button>
        ) : (
          <Link href="/" className="label link-draw py-2">
            Ana sayfaya dön
          </Link>
        )}
      </div>
    </div>
  );
}
