import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Inter_Tight,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { CustomCursor } from "@/components/interaction/CustomCursor";
import { SoundProvider } from "@/components/interaction/SoundProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ImageTransitionProvider } from "@/components/transition/ImageTransition";
import { site } from "@/data/site";

const display = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const grotesk = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s — YORU 夜",
  },
  description: site.description,
  applicationName: "YORU",
  keywords: [
    "YORU",
    "夜",
    "portfolio",
    "independent maker",
    "software",
    "product design",
    "branding",
  ],
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: "YORU",
    type: "website",
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${grotesk.variable} ${mono.variable}`}
    >
      <body className="bg-ink font-sans text-paper antialiased">
        <SoundProvider>
          <ImageTransitionProvider>
            <MotionProvider />
            <CustomCursor />
            <a href="#main" className="skip-link">
              Skip to content
            </a>
            <CinematicIntro />
            <SiteHeader />
            <main id="main" tabIndex={-1} className="focus:outline-none">
              {children}
            </main>
            <SiteFooter />
            <div className="noise" aria-hidden="true" />
          </ImageTransitionProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
