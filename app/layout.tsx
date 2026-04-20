import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Upswell for Restaurants — Drive More Diners Through Your Door",
  description:
    "Partner with Upswell Play to attract reward-motivated diners, boost foot traffic, and turn first-time visitors into loyal regulars. Zero ad spend required.",
  openGraph: {
    title: "Upswell for Restaurants",
    description: "Drive more diners through your door with Upswell Play.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
