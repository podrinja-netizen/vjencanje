import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amajla & Armin — Pozivnica",
  description: "Pozivamo Vas da zajedno proslavimo dan našeg vjenčanja — 04.07.2026.",
  metadataBase: new URL("https://amajla-armin.vercel.app"),
  openGraph: {
    title: "Amajla & Armin — Pozivnica",
    description: "Pozivamo Vas da zajedno proslavimo dan našeg vjenčanja — 04.07.2026.",
    type: "website",
    locale: "bs_BA",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Amajla & Armin — Vjenčanje 04.07.2026.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amajla & Armin — Pozivnica",
    description: "Pozivamo Vas da zajedno proslavimo dan našeg vjenčanja — 04.07.2026.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full bg-[#1a2740]">{children}</body>
    </html>
  );
}
