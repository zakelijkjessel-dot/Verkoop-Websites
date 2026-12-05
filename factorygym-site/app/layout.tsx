import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { IntroOverlay } from "@/components/layout/IntroOverlay";
import { Interactions } from "@/components/layout/Interactions";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ExerciseGymJsonLd } from "@/components/seo/JsonLd";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://factorygym.nl"),
  title: {
    default: "Factory Gym Waalwijk | 24/7 sportschool met 300+ toestellen",
    template: "%s | Factory Gym Waalwijk",
  },
  description:
    "Factory Gym is de 24/7 sportschool in het centrum van Waalwijk. 1500 m², 300+ toestellen, personal training en de enige poseerruimte in de Benelux.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Factory Gym",
    url: "https://factorygym.nl",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Factory Gym Waalwijk — Bigger. Faster. Stronger.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Factory Gym Waalwijk | 24/7 sportschool",
    description:
      "24/7 sportschool in Waalwijk. 1500 m², 300+ toestellen, personal training en de enige poseerruimte in de Benelux.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${anton.variable} ${inter.variable}`}>
      <body className="font-body bg-ink text-white antialiased">
        <ExerciseGymJsonLd />
        <SmoothScroll />
        <MotionProvider>
          <IntroOverlay />
          <Header />
          {children}
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
        <Interactions />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
