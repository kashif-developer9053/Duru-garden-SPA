"use client";

import BookingFlow from "./BookingFlow";
import { services } from "@/lib/data";

export default function BookingPage({ serviceId }) {
  const valid = services.some((s) => s.id === serviceId) ? serviceId : null;
  return (
    <section className="paper pb-[min(8vw,100px)]" aria-label="Randevu oluştur (demo)">
      <BookingFlow variant="page" initialServiceId={valid} />
    </section>
  );
}
