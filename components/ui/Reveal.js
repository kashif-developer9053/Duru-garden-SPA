"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Word-by-word masked reveal. Each word rises from beneath an invisible line.
 * Screen readers get the plain sentence.
 */
export function SplitText({
  text,
  as: Tag = "span",
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.06,
  duration = 1.1,
  once = true,
  animate,
  id,
}) {
  const words = text.split(" ");
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word = {
    hidden: { y: "110%", rotate: 4 },
    show: { y: "0%", rotate: 0, transition: { duration, ease: EASE } },
  };
  const trigger = animate
    ? { initial: "hidden", animate: animate }
    : { initial: "hidden", whileInView: "show", viewport: { once, margin: "0px 0px -12% 0px" } };

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" className="inline" variants={container} {...trigger}>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <motion.span variants={word} className={`inline-block origin-bottom-left ${wordClassName}`}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Gentle rise + fade. */
export function FadeIn({ children, as = "div", delay = 0, y = 28, className = "", duration = 1, ...rest }) {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </M>
  );
}

/** Editorial hairline that draws itself from left (or right). */
export function Hairline({ className = "", delay = 0, origin = "left" }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`hairline ${className}`}
      style={{ transformOrigin: origin }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.6, delay, ease: EASE }}
    />
  );
}

export { EASE };
