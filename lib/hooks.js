"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

let locks = 0;
/** Reference-counted scroll lock so menu + booking overlays can stack. */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return;
    locks += 1;
    const root = document.documentElement;
    const sbw = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    root.style.paddingRight = `${sbw}px`;
    return () => {
      locks -= 1;
      if (locks === 0) {
        root.style.overflow = "";
        root.style.paddingRight = "";
      }
    };
  }, [active]);
}

/** Keeps keyboard focus inside a dialog and closes on Escape. */
export function useDialogFocus(ref, active, onClose) {
  useEffect(() => {
    if (!active || !ref.current) return;
    const previous = document.activeElement;
    const node = ref.current;
    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const first = () => node.querySelector("[data-autofocus]") || node.querySelector(selector);
    const t = setTimeout(() => first()?.focus({ preventScroll: true }), 60);

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...node.querySelectorAll(selector)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const a = items[0];
      const z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    node.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      node.removeEventListener("keydown", onKey);
      if (previous && previous.focus) previous.focus({ preventScroll: true });
    };
  }, [ref, active, onClose]);
}

/**
 * Reduced-motion preference that is hydration-safe: false on the server and
 * first client render, then the real preference after mount.
 */
export function useReduced() {
  const prefers = useReducedMotion();
  const mounted = useMounted();
  return mounted && !!prefers;
}
