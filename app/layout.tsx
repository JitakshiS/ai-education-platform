import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Knack: AI fluency for your actual job",
  description:
    "Learn AI by doing, with lessons and missions built for your industry and your level. Playful, fast, and never generic.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Knack",
  },
  openGraph: {
    title: "Knack: AI fluency for your actual job",
    description:
      "Learn AI by doing, with lessons and missions built for your industry and your level.",
    siteName: "Knack",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f1efe9",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
