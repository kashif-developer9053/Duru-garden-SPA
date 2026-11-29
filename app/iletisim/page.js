import PageHero from "@/components/layout/PageHero";
import { MapArt, ContactForm, Faq, VisitBlock } from "@/components/contact/Contact";
import { brand } from "@/lib/data";
import Frame from "@/components/ui/Frame";
import { img } from "@/lib/images";

export const metadata = {
  title: "İletişim",
  description: "Adres, çalışma saatleri, yol tarifi ve sıkça sorulan sorular.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="İletişim · Kuzguncuk, Üsküdar"
        title="Bahçeye"
        italic="giden yol"
        number="İ"
        botanical="branch"
        note="Kuzguncuk iskelesinden yedi dakikalık yürüyüş. Ahşap kapıdan girin, avludaki zeytin ağacının yanından geçin; sizi orada karşılayacağız."
      />

      <section className="paper px-5 pb-28 md:px-10 lg:px-16" aria-label="Adres ve harita">
        <div className="grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <VisitBlock />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <MapArt />
          </div>
        </div>
      </section>

      <section className="bg-forest px-5 py-24 text-parchment md:px-10 md:py-32 lg:px-16" aria-labelledby="saat-baslik">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label text-gold">Saatler</p>
            <h2 id="saat-baslik" className="display mt-4 text-[clamp(3rem,6vw,6rem)]">
              Açık <em className="text-sand">olduğumuz</em> saatler
            </h2>
            <Frame src={img.soapEucalyptus} alt="Ahşap sehpada zeytinyağı sabunu ve okaliptüs" className="mt-12 aspect-[4/5] w-[70%]" mask="mask-arch" reveal="rise" sizes="(min-width: 768px) 24vw, 70vw" />
            <p className="label mt-4 text-sand">Fig. — Resepsiyon, sabah</p>
          </div>
          <dl className="md:col-span-7 md:col-start-6 md:self-center">
            {brand.hours.map((h) => (
              <div key={h.day} className="flex flex-wrap items-baseline justify-between gap-4 border-b border-parchment/15 py-6">
                <dt className="font-serif text-[clamp(1.6rem,3vw,2.6rem)]">{h.day}</dt>
                <dd className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] italic text-sand">{h.time}</dd>
              </div>
            ))}
            <p className="mt-6 text-sm text-sand">Resmi tatillerde saatler değişebilir. Son ritüel kapanıştan 90 dakika önce başlar.</p>
          </dl>
        </div>
      </section>

      <section className="paper px-5 py-24 md:px-10 md:py-36 lg:px-16" aria-label="Mesaj ve sorular">
        <div className="grid gap-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label mb-6 text-bronze">Bize yazın</p>
            <ContactForm />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="label mb-6 text-bronze">Sıkça sorulanlar</p>
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
