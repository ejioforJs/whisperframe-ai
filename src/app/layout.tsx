import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { getSiteUrl } from "@/lib/site-url";

import "./globals.css";

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#081319",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Whisperframe AI",
    template: "%s | Whisperframe AI",
  },
  applicationName: "Whisperframe AI",
  description:
    "An AI launch rehearsal studio that simulates the hidden reactions your next product announcement could trigger.",
  keywords: [
    "AI launch rehearsal",
    "launch planning",
    "product marketing",
    "go-to-market simulation",
    "startup landing page",
  ],
  authors: [{ name: "Whisperframe AI" }],
  creator: "Whisperframe AI",
  publisher: "Whisperframe AI",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/whisperframe-mark.svg", type: "image/svg+xml" }],
    shortcut: ["/whisperframe-mark.svg"],
    apple: [{ url: "/whisperframe-mark.svg" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Whisperframe AI",
    description:
      "Rehearse product launches before they go live with scenario presets, pressure scoring, and a generated launch brief.",
    url: "/",
    siteName: "Whisperframe AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Whisperframe AI launch rehearsal studio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Whisperframe AI",
    description:
      "Pressure-test a launch before people do with presets, forecast signals, and a copyable rehearsal brief.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="ambient ambientOne" />
        <div className="ambient ambientTwo" />
        <div className="shell">
          <header className="siteHeader">
            <Link href="/" className="brand">
              <Image
                src="/whisperframe-mark.svg"
                alt="Whisperframe logo"
                width={52}
                height={52}
                priority
              />
              <span className="brandWord">
                Whisperframe AI
                <small>Launch rehearsal for AI-native teams</small>
              </span>
            </Link>

            <nav className="siteNav" aria-label="Primary navigation">
              <Link href="/#capabilities">Capabilities</Link>
              <Link href="/#tracks">Launch tracks</Link>
              <Link href="/studio">Studio</Link>
            </nav>

            <Link href="/studio" className="solidButton">
              Open Studio
            </Link>
          </header>

          {children}

          <footer className="siteFooter">
            <p>Whisperframe helps startups hear the launch-day conversations before the internet does.</p>
            <div>
              <Link href="/">Home</Link>
              <Link href="/studio">Studio</Link>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
