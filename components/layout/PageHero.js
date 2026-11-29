"use client";

import { motion } from "framer-motion";
import { EASE } from "@/components/ui/Reveal";
import Botanical from "@/components/ui/Botanical";

/** Shared editorial opener for inner pages: kicker, giant split title, side note. */
export default function PageHero({ kicker, title, italic, note, number, botanical = "branch", children }) {
  return (
    <section className="paper relative overflow-hidden px-5 pb-16 pt-36 md:px-10 md:pb-24 md:pt-48 lg:px-16">
      <Botanical variant={botanical} className="pointer-events-none absolute right-[6%] top-24 hidden h-[78%] text-moss/45 md:block" strokeWidth={0.6} duration={3} delay={0.6} />
      <span aria-hidden="true" className="display text-outline pointer-events-none absolute -right-4 bottom-0 text-[34vw] leading-[0.7] text-forest/10">
        {number}
      </span>

      <motion.p className="label text-bronze" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
        {kicker}
      </motion.p>
      <h1 className="display relative mt-6 text-[clamp(3.8rem,13vw,13rem)]">
        <span className="block overflow-hidden pb-[0.05em]">
          <motion.span className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.3, delay: 0.2, ease: EASE }}>
            {title}
          </motion.span>
        </span>
        {italic && (
          <span className="block overflow-hidden pb-[0.08em] pl-[12vw]">
            <motion.em className="block text-bronze" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.3, delay: 0.35, ease: EASE }}>
              {italic}
            </motion.em>
          </span>
        )}
      </h1>
      {note && (
        <motion.p
          className="relative mt-10 max-w-md text-[0.95rem] leading-relaxed text-forest/75 md:ml-[38vw]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: EASE }}
        >
          {note}
        </motion.p>
      )}
      {children}
    </section>
  );
}
