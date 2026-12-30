import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./site.css";
import Analytics from "@/components/Analytics";
import { profile, site } from "@/data/portfolio";

// Both faces are subset to Latin, Vietnamese and the katakana in profile.nameInJapanese.
const display = localFont({
  src: "./fonts/dela-gothic-one-400.woff2",
  variable: "--font-display",
  display: "swap",
});

const text = localFont({
  src: [
    { path: "./fonts/mplus-rounded-1c-500.woff2", weight: "500" },
    { path: "./fonts/mplus-rounded-1c-700.woff2", weight: "700" },
    { path: "./fonts/mplus-rounded-1c-800.woff2", weight: "800" },
  ],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    url: "/",
    title: site.title,
    description: site.description,
    images: [{ url: "/share.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a1330" };

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
