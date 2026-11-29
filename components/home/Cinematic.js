"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { img } from "@/lib/images";
import { useReduced } from "@/lib/hooks";
import { SplitText } from "@/components/ui/Reveal";

/**
 * Full-bleed cinematic chapter: a framed photograph that opens to the
 * full viewport as you scroll, with the image slowly settling inside.
 */
export default function Cinematic() {
  const ref = useRef(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const clip = useTransform(
    scrollYProgress,
    [0, 0.75],
    ["inset(14% 18% 14% 18% round 48vw 48vw 0px 0px)", "inset(0% 0% 0% 0% round 0vw 0vw 0px 0px)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1]);
  const textY = useTransform(scrollYProgress, [0.3, 1], ["30%", "0%"]);

  return (
    <section ref={ref} className="relative h-[150vh] bg-parchment" aria-labelledby="cine-baslik">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0 overflow-hidden" style={reduce ? undefined : { clipPath: clip }}>
          <motion.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
            <Image src={img.oilCandle} alt="Mum ışığında masaya dizilmiş botanik yağlar ve terapistin elleri" fill sizes="100vw" placeholder="blur" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/25 to-forest/10" />

          <motion.div style={reduce ? undefined : { y: textY }} className="absolute inset-x-0 bottom-0 grid gap-8 px-5 pb-14 text-parchment md:grid-cols-12 md:px-10 md:pb-20 lg:px-16">
            <div className="md:col-span-8">
              <p className="label mb-6 text-sand">Ritüel süiti · Hazırlık</p>
              <SplitText
                id="cine-baslik"
                as="h2"
                text="Mum ışığı, yağ ve sessizlik."
                className="display block text-[clamp(3rem,8vw,8.5rem)]"
              />
            </div>
            <p className="self-end text-sm leading-relaxed text-sand md:col-span-3 md:col-start-10">
              Terapistiniz yağınızı seansın hemen öncesinde, sizin seçtiğiniz kokularla harmanlar. Oda, yalnızca bir mumun
              ışığıyla aydınlanır.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
