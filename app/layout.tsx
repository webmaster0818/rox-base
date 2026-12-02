import type { Metadata } from "next";
import { Noto_Sans_JP, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { SiteJsonLd } from "./components/JsonLd";
import { SITE_URL, SITE_NAME, SITE_TAGLINE, DISCLOSURE, OFFICIAL_JP } from "./lib/site";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "qdhV5ezOkd4KToEYqWsTVdc_mCkUtmJTd6SuqA49G2I" },
  title: {
    default: `${SITE_NAME}｜${SITE_TAGLINE}`,
    template: `%s｜${SITE_NAME}`,
  },
  description:
    "HYROX（ハイロックス）の競技内容・8種目・部門・大会日程・エントリー方法・トレーニングできるジムを、公式サイトなどで確認した情報にもとづいてまとめている情報サイトです。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${barlow.variable} antialiased`}>
        <SiteJsonLd />
        <Header />
        <p className="bg-paper-deep border-b border-line text-center text-[11px] leading-relaxed text-muted py-1.5 px-4">
          {DISCLOSURE}公式サイトは
          <a href={OFFICIAL_JP} target="_blank" rel="noopener noreferrer" className="underline">
            こちら
          </a>
          ／本サイトはプロモーション（PR）を含みます。
        </p>
        {children}
        <Footer />
      </body>
    </html>
  );
}
