import { Cormorant, Manrope } from "next/font/google";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

const serif = Cormorant({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Duru Garden — Botanik Sığınak · Kuzguncuk",
    template: "%s · Duru Garden",
  },
  description:
    "Şehrin ortasında gizli bir bahçe. Taş, su ve bitkinin sessizliğinde masaj, yüz bakımı ve hamam ritüelleri. Kuzguncuk, İstanbul.",
  openGraph: {
    title: "Duru Garden — Botanik Sığınak",
    description: "Sükûnete dijital bir yolculuk.",
    locale: "tr_TR",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#17251F",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen">
        <a
          href="#icerik"
          className="label sr-only z-[200] rounded-full bg-forest px-5 py-3 text-parchment focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          İçeriğe geç
        </a>
        <Providers>
          <Nav />
          <main id="icerik">{children}</main>
          <Footer />
        </Providers>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
