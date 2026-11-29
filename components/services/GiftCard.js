"use client";

import Frame from "@/components/ui/Frame";
import CircleBadge from "@/components/ui/CircleBadge";
import { SplitText, FadeIn } from "@/components/ui/Reveal";
import { img } from "@/lib/images";
import { brand } from "@/lib/data";

export default function GiftCard() {
  return (
    <section className="relative overflow-hidden bg-forest px-5 py-28 text-parchment md:px-10 md:py-36 lg:px-16" aria-labelledby="hediye-baslik">
      <div className="grid items-center gap-14 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Frame src={img.candle} alt="Loş ışıkta yanan mum" className="aspect-[5/4] w-full" mask="mask-pebble" reveal="bloom" sizes="(min-width: 768px) 40vw, 100vw" />
          <CircleBadge
            tone="light"
            size={118}
            href={brand.phoneHref}
            label="Hediye kartı için arayın"
            text="Hediye Kartı · Bir Saat Sessizlik · "
            className="absolute -bottom-10 -right-2 md:-right-12"
          />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <p className="label text-gold">Hediye kartı</p>
          <SplitText id="hediye-baslik" as="h2" text="Birine bir saat sessizlik hediye edin." className="display mt-6 block text-[clamp(2.8rem,6vw,6rem)]" />
          <FadeIn>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-sand">
              Tüm ritüeller için geçerli hediye kartları, el yapımı kâğıt zarfta ve kurutulmuş bir okaliptüs dalıyla hazırlanır.
              Resepsiyondan ya da telefonla temin edebilirsiniz; geçerlilik süresi bir yıldır.
            </p>
            <a href={brand.phoneHref} className="label link-draw mt-8 inline-block text-parchment">
              {brand.phone} →
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
