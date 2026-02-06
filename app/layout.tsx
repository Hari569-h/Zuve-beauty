import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/global/LenisProvider";
import GrainOverlay from "@/components/global/GrainOverlay";
import Preloader from "@/components/global/Preloader";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ZUVĒ BEAUTY — Femininity in Every Shade",
  description: "A spectrum of moods. One day she is the Soft Muse. The next she is the Dark Siren.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} font-inter antialiased`}
      >
        <LenisProvider>
          <Preloader />
          <GrainOverlay />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
