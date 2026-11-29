"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BookingFlow from "./BookingFlow";
import { useDialogFocus, useScrollLock } from "@/lib/hooks";

const BookingContext = createContext({ openBooking: () => {}, closeBooking: () => {} });

export const useBooking = () => useContext(BookingContext);

export default function BookingProvider({ children }) {
  const [state, setState] = useState({ open: false, serviceId: null, key: 0 });

  const openBooking = useCallback((serviceId = null) => {
    setState((s) => ({ open: true, serviceId, key: s.key + 1 }));
  }, []);
  const closeBooking = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      <AnimatePresence>
        {state.open && <BookingOverlay key={state.key} serviceId={state.serviceId} onClose={closeBooking} />}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}

function BookingOverlay({ serviceId, onClose }) {
  const ref = useRef(null);
  useScrollLock(true);
  useDialogFocus(ref, true, onClose);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Randevu oluştur (demo)"
      className="paper fixed inset-0 z-[90] overflow-y-auto overscroll-contain text-forest lg:overflow-hidden"
      initial={{ clipPath: "inset(100% 0% 0% 0% round 50vw 50vw 0 0)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0 0)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <BookingFlow variant="overlay" initialServiceId={serviceId} onClose={onClose} />
    </motion.div>
  );
}
