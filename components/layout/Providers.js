"use client";

import { MotionConfig } from "framer-motion";
import BookingProvider from "@/components/booking/BookingProvider";

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>{children}</BookingProvider>
    </MotionConfig>
  );
}
