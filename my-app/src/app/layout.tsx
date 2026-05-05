import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Wanderlust - Discover Extraordinary Experiences",
  description:
    "Explore curated travel experiences around the world. From adventure to culture, find your next unforgettable journey.",
  keywords: ["travel", "experiences", "adventure", "culture", "food", "wellness", "nature"],
  authors: [{ name: "Wanderlust" }],
  openGraph: {
    title: "Wanderlust - Discover Extraordinary Experiences",
    description:
      "Explore curated travel experiences around the world. From adventure to culture, find your next unforgettable journey.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a7a5e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-background font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
