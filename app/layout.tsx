import type { Metadata } from "next";
import { Geist_Mono, Swanky_and_Moo_Moo } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/sections/Footer";
import { TopNav } from "@/components/sections/TopNav";
import { BackToTop } from "@/components/ui/BackToTop";
import "./fonts/segoe-print-fallback.css";
import "./globals.css";

const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Variable.woff2",
      weight: "300 900",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-VariableItalic.woff2",
      weight: "300 900",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
  fallback: ["Helvetica", "Arial", "sans-serif"],
  adjustFontFallback: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const swankyAndMooMoo = Swanky_and_Moo_Moo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-swanky",
  display: "swap",
  fallback: ["Segoe Print Fallback", "cursive"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aidastan.design"),
  title: {
    default: "Aida's Portfolio",
    template: "%s | Aida's Portfolio",
  },
  description:
    "Product designer with engineering roots. Designing digital experiences that are clear for users, aligned across teams, and valuable for the business. See my portfolio",
  openGraph: {
    type: "website",
    siteName: "Aida's Portfolio",
    images: [
      {
        url: "/images/aida-profile.jpg",
        width: 1279,
        height: 959,
        alt: "Aida Stan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${geistMono.variable} ${swankyAndMooMoo.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col scroll-smooth font-sans">
        <SmoothScroll />
        <TopNav />
        <div className="flex flex-1 flex-col pt-(--header-height)">{children}</div>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
