import type { Metadata, Viewport } from "next";
import { Fraunces, Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// Soft, ball-terminal serif — the closest free match to the real "eficto" wordmark.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-serif",
  display: "swap",
});

// Clean, modern Arabic — reads as a real product, not a decorative invitation.
const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  variable: "--font-arabic-display",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-arabic-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "افيكتو | eficto — مطعم إيطالي في بريدة",
  description:
    "افيكتو، مطعم إيطالي في بريدة يجمع بين الأقواس الخشبية والجلد الأخضر الغامق والإضاءة الدافئة. احجز طاولتك أو انضم لقائمة الانتظار اللحظية.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "eficto",
  },
};

export const viewport: Viewport = {
  themeColor: "#235C31",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const isLinksOnly = (await headers()).get("x-links-only") === "1";

  return (
    <html lang="ar" dir="rtl" className={`${fraunces.variable} ${cairo.variable} ${plexArabic.variable}`}>
      <body className="font-arabic-body bg-eficto-ivory text-eficto-green-dark antialiased">
        {!isLinksOnly && <SiteHeader />}
        <main>{children}</main>
        {!isLinksOnly && <SiteFooter />}
      </body>
    </html>
  );
}
