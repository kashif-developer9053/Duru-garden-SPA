"use client";

import { motion } from "framer-motion";

/**
 * Circular typography seal that slowly rotates. Used as the floating
 * appointment element. Renders as a <button> or <a> depending on props.
 */
export default function CircleBadge({
  text = "Randevu Al · Duru Garden · Botanik Sığınak · ",
  onClick,
  href,
  size = 132,
  className = "",
  tone = "dark", // dark | light
  label = "Randevu al",
  center,
}) {
  const id = `circle-${text.length}-${size}`;
  const dark = tone === "dark";
  const Tag = href ? motion.a : motion.button;

  return (
    <Tag
      href={href}
      onClick={onClick}
      aria-label={label}
      type={href ? undefined : "button"}
      className={`group relative grid place-items-center rounded-full ${
        dark ? "bg-forest text-parchment" : "bg-parchment text-forest"
      } ${className}`}
      style={{ width: size, height: size }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full animate-spin-slow group-hover:[animation-duration:9s]"
        aria-hidden="true"
      >
        <defs>
          <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current" style={{ fontSize: 7.4, letterSpacing: "0.24em", textTransform: "uppercase" }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span
        aria-hidden="true"
        className={`relative grid h-[38%] w-[38%] place-items-center rounded-full border transition-colors duration-500 ${
          dark
            ? "border-parchment/30 group-hover:bg-gold group-hover:border-gold group-hover:text-forest"
            : "border-forest/30 group-hover:bg-forest group-hover:text-parchment"
        }`}
      >
        {center || (
          <svg viewBox="0 0 24 24" className="h-1/2 w-1/2 -rotate-45 transition-transform duration-500 group-hover:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        )}
      </span>
    </Tag>
  );
}
