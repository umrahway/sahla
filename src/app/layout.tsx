import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sahlaway - Your Sacred Journey Begins Here | Umrah Booking Platform",
  description: "Sahlaway - Book Smart. Travel Easy. Worship Peacefully. Premium Umrah booking platform offering comprehensive packages with licensed operators, 24/7 support, and experienced guides for your blessed journey.",
  keywords: ["Umrah", "Hajj", "Pilgrimage", "Makkah", "Madinah", "Islamic Travel", "Sahlaway", "Saudi Arabia", "Holy Journey", "Religious Tourism"],
  authors: [{ name: "Sahlaway Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Sahlaway - Your Sacred Journey Begins Here",
    description: "Book Smart. Travel Easy. Worship Peacefully. Premium Umrah booking platform.",
    url: "https://sahlaway.com",
    siteName: "Sahlaway",
    type: "website",
    images: [
      {
        url: "/images/hero-bg-new.png",
        width: 1344,
        height: 768,
        alt: "Sahlaway - Premium Umrah Booking Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahlaway - Your Sacred Journey Begins Here",
    description: "Book Smart. Travel Easy. Worship Peacefully.",
    images: ["/images/hero-bg-new.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
