import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { AccentProvider } from "@/components/AccentProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";
import { site } from "@/content/site";

// display + body: variable, with optical size so 12px labels and 160px
// headlines are drawn from the same family without looking like the same cut
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

// one italic word, in the hero and nowhere else
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
  display: "swap",
});

// for the apps on show and the CCTV overlay
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
  preload: false, // only inside the demos
});

// used only inside the Nurture app preview, to match that product's type
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
  preload: false, // not on the first screen
});

const url = "https://www.sakshethbuilds.com";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  alternates: { canonical: "./" },
  title: {
    default: `${site.name} | I like building things`,
    template: `%s | ${site.name}`,
  },
  description:
    "I'm Saksheth. I ran a streetwear marketplace in college, spent four years at KPMG, and now I'm building QuantumSight and a few apps you can try here.",
  keywords: ["Saksheth Rao", "QuantumSight", "founder", "product", "AI", "computer vision", "portfolio"],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title: `${site.name} | I like building things`,
    description: "QuantumSight, TwoCents, Nurture and a few other things I've built. You can try most of them on the page.",
    url,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | I like building things`,
    description: "QuantumSight, TwoCents, Nurture and a few other things I've built. You can try most of them on the page.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0d11",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable} ${jakarta.variable}`}>
      <body>
        <AccentProvider>
          <SmoothScroll>
            <a href="#main" className="skip">
              Skip to content
            </a>
            <main id="main">{children}</main>
            <Footer />
            <Dock />
          </SmoothScroll>
        </AccentProvider>
        <Analytics />
      </body>
    </html>
  );
}
