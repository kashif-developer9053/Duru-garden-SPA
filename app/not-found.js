import Link from "next/link";
import Botanical from "@/components/ui/Botanical";

export default function NotFound() {
  return (
    <section className="paper relative flex min-h-[90svh] flex-col justify-center overflow-hidden px-5 pt-28 md:px-16">
      <Botanical variant="fern" className="pointer-events-none absolute right-[8%] top-[12%] h-[70%] text-moss/50" />
      <p className="label text-bronze">404 · Kayıp patika</p>
      <h1 className="display mt-6 text-[clamp(4rem,14vw,14rem)]">
        Bu yol
        <br />
        <em className="pl-[10vw] text-bronze">bahçeye çıkmıyor.</em>
      </h1>
      <Link href="/" className="label link-draw mt-12 self-start">
        ← Girişe dön
      </Link>
    </section>
  );
}
