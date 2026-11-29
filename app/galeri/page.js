import PageHero from "@/components/layout/PageHero";
import Gallery from "@/components/gallery/Gallery";

export const metadata = {
  title: "Galeri",
  description: "Duru Garden’ın bahçesinden, ritüel odalarından ve mevsimlerinden kareler.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Galeri · Mevsimlik görsel günlük"
        title="Sessizliğin"
        italic="arşivi"
        number="G"
        botanical="sprig"
        note="Bahçede, sera koridorunda ve ritüel odalarında; ışığın gün boyunca değişen hâllerini kaydettiğimiz kareler."
      />
      <Gallery />
    </>
  );
}
