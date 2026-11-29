import "./fonts.css";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

// Fonts are self-hosted (app/fonts.css + public/fonts) so builds never
// depend on reaching Google Fonts.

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
    <html lang="tr">
      <head>
        <link rel="preload" href="/fonts/cormorant-normal-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope-normal-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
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
