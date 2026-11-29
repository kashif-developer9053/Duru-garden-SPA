"use client";

import Link from "next/link";
import Frame from "@/components/ui/Frame";
import { SplitText, FadeIn } from "@/components/ui/Reveal";
import { img } from "@/lib/images";

const PIECES = [
  { src: img.candleMeditation, alt: "Mum ışığında meditasyon", cls: "col-span-7 md:col-span-4 md:col-start-1 aspect-[3/4]", mask: "mask-arch", reveal: "rise", cap: "Meditasyon odası" },
  { src: img.stonesHand, alt: "Sırta yerleştirilen sıcak bazalt taşlar", cls: "col-span-12 md:col-span-5 md:col-start-6 md:mt-[22vw] aspect-[16/11]", mask: "", reveal: "sweep", cap: "Bazalt, ritüel süiti" },
  { src: img.magnolia, alt: "Siyah zeminde beyaz manolya", cls: "col-span-6 col-start-7 -mt-[30vw] md:mt-0 md:col-span-2 md:col-start-11 aspect-[4/5]", mask: "mask-pebble", reveal: "bloom", cap: "Manolya" },
  { src: img.faceCloth, alt: "Sıcak havluyla yüz ritüeli", cls: "col-span-5 md:col-span-3 md:col-start-2 md:-mt-[8vw] aspect-[3/5]", mask: "mask-leaf", reveal: "rise", cap: "Yüz atölyesi" },
  { src: img.lakeMist, alt: "Sisli ormanda durgun göl", cls: "col-span-7 md:col-span-6 md:col-start-6 md:-mt-[4vw] aspect-[16/10]", mask: "mask-portal", reveal: "split", cap: "Belgrad Ormanı, tedarik yolculuğu" },
];

export default function GalleryPreview() {
  return (
    <section className="relative bg-sand/40 px-5 py-28 md:px-10 md:py-40 lg:px-16" aria-labelledby="arsiv-baslik">
      <div className="grid items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="label mb-6 text-bronze">Bölüm 05 · Galeri</p>
          <SplitText id="arsiv-baslik" as="h2" text="Sessizliğin arşivi" className="display block text-[clamp(3.4rem,9vw,9rem)]" />
        </div>
        <FadeIn className="md:col-span-3 md:col-start-10">
          <p className="text-sm leading-relaxed text-forest/75">
            Mevsimler boyunca bahçede ve ritüel odalarında tutulan küçük bir görsel günlük.
          </p>
          <Link href="/galeri" className="label link-draw mt-5 inline-block">
            Galeriyi aç →
          </Link>
        </FadeIn>
      </div>

      <div className="mt-20 grid grid-cols-12 gap-x-4 gap-y-10 md:gap-x-6">
        {PIECES.map((p, i) => (
          <figure key={i} className={p.cls.replace(/aspect-\S+/, "")}>
            <Frame src={p.src} alt={p.alt} className={`w-full ${p.cls.match(/aspect-\S+/)[0]}`} mask={p.mask} reveal={p.reveal} delay={i * 0.08} sizes="(min-width: 768px) 40vw, 60vw" />
            <figcaption className="label mt-3 flex gap-3 text-forest/55">
              <span className="font-serif text-sm normal-case italic tracking-normal text-bronze">0{i + 1}</span>
              {p.cap}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
