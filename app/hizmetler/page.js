import PageHero from "@/components/layout/PageHero";
import ServiceSpreads from "@/components/services/ServiceSpreads";
import GiftCard from "@/components/services/GiftCard";

export const metadata = {
  title: "Ritüeller",
  description: "Masaj, yüz bakımı, hamam ve özel ritüeller. Süreler, ücretler ve içerikler.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Ritüeller · Masaj, yüz & arınma"
        title="Ritüeller"
        italic="ve bakımlar"
        number="R"
        botanical="fern"
        note="Her ritüel kısa bir danışmayla başlar: nefesiniz, gerginliğiniz, o günkü ruh haliniz. Süreler bakım süresidir; karşılama ve dinlenme zamanı buna dahil değildir."
      />
      <ServiceSpreads />
      <GiftCard />
    </>
  );
}
