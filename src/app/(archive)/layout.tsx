import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Analytics from "@/components/Analytics";

// Hosted here (subset to Latin and Vietnamese): fetching them from Google made builds fail at random.
const bebas = localFont({
  src: "./fonts/bebas-neue-400.woff2",
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/playfair-display-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "300 600",
  variable: "--font-inter",
  display: "swap",
});

const ibmPlex = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-400.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lê Quang Thịnh — Front End Developer",
  description:
    "Front End Developer specializing in OTT and Smart TV platforms. 6+ years building high-performance streaming experiences across LG WebOS, Samsung Tizen, VIZIO and Chromecast.",
  keywords: [
    "Lê Quang Thịnh",
    "Front End Developer",
    "OTT Developer",
    "Smart TV Engineer",
    "Streaming Platform",
    "LG WebOS",
    "Samsung Tizen",
    "Chromecast",
    "React",
    "Next.js",
  ],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  authors: [{ name: "Lê Quang Thịnh" }],
  openGraph: {
    title: "Lê Quang Thịnh — Front End Developer",
    description:
      "OTT & Smart TV Specialist · Streaming Platform Engineer. Crafting smooth, reliable streaming experiences for millions.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${bebas.variable} ${playfair.variable} ${inter.variable} ${ibmPlex.variable}`}
    >
      <body className="antialiased">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
