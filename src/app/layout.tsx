import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import { FloatBar } from "@/components/layout/FloatBar";

const display = Familjen_Grotesk({ variable: "--font-d", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const body = Geist({ variable: "--font-b", subsets: ["latin"], weight: ["300", "400", "500", "600"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-m", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Shelter Group — Premium Homes in Navi Mumbai | Since 1999", template: "%s — Shelter Group" },
  description:
    "27+ years of delivering premium residences across Navi Mumbai. Shelter One (new launch, Taloja Phase 2) and Shelter Riverside (ready possession, Sector 14 Taloja).",
  icons: { icon: "/images/shelter-mark.webp" },
};

export const viewport: Viewport = { themeColor: "#efede8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <Providers>
          <Header />
          <main id="content">{children}</main>
          <Footer />
          <FloatBar />
        </Providers>
      </body>
    </html>
  );
}
