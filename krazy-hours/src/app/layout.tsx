import type { Metadata, Viewport } from "next";
import { Anton, JetBrains_Mono, Rubik_Dirt, Space_Grotesk, Special_Elite } from "next/font/google";
import "./globals.css";

const graffiti = Rubik_Dirt({ weight: "400", subsets: ["latin"], variable: "--font-graffiti", display: "swap" });
const typewriter = Special_Elite({ weight: "400", subsets: ["latin"], variable: "--font-type", display: "swap" });
const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "VIBE OUT PARTY — Wed Dec 16 · 10PM Till Dawn · Isheri Road",
  description:
    "TribeWave Records presents VIBE OUT PARTY at De'Heavens Hotel Suit Club, Home Foundation B/Stop, Isheri Road. Wednesday December 16, 10PM till dawn. Early Bird ₦3K · Regular ₦4K · VIP ₦8K. Register now, pay later.",
  openGraph: {
    title: "VIBE OUT PARTY — 10PM Till Dawn",
    description: "Wed Dec 16 · De'Heavens Hotel Suit Club, Isheri Road · Early Bird ₦3K · Regular ₦4K · VIP ₦8K",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "VIBE OUT PARTY flyer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${graffiti.variable} ${typewriter.variable} ${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans">
        {children}
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
