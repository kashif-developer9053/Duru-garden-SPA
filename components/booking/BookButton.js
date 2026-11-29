"use client";

import { useBooking } from "./BookingProvider";

/** Opens the booking overlay, optionally with a service pre-selected. */
export default function BookButton({ serviceId = null, className = "", children, ...rest }) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={() => openBooking(serviceId)} className={className} {...rest}>
      {children}
    </button>
  );
}
