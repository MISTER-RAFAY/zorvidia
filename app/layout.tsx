import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Inter,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import GoogleAnalytics from "./components/GoogleAnalytics";
import CookieConsent from "./components/CookieConsent";
import JsonLd from "./components/JsonLd";
import { siteSchema } from "@/lib/schema";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zorvidia.net"),
  title: "Zorvidia | Off-Page SEO & Link Building Agency",
  description:
    "Zorvidia helps businesses build authority and rank higher on Google with guest posting, niche edits, link building, digital PR and local SEO.",
  applicationName: "Zorvidia",
  keywords: [
    "off-page SEO",
    "link building agency",
    "guest posting",
    "niche edits",
    "digital PR",
    "local SEO",
  ],
  authors: [{ name: "Zorvidia", url: "https://zorvidia.net" }],
  creator: "Zorvidia",
  publisher: "Zorvidia",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Zorvidia",
    title: "Zorvidia | Off-Page SEO & Link Building Agency",
    description:
      "Build Authority. Win Google. Guest posting, niche edits, link building, digital PR and local SEO.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Zorvidia — Build Authority. Win Google.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zorvidia | Off-Page SEO & Link Building Agency",
    description:
      "Build Authority. Win Google. Guest posting, niche edits, link building, digital PR and local SEO.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className={`${inter.variable} ${serif.variable} min-h-full flex flex-col bg-black text-white`}
      >
        <JsonLd data={siteSchema} />
        <Navbar />
        {children}
        <Footer />
        <GoogleAnalytics />
        <CookieConsent />
      </body>
    </html>
  );
}
