import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "Zahir Digital | Google Visibility for Sharjah Garages",
  description:
    "Zahir Digital helps garages across Sharjah get found on Google with profile optimization, review growth, citations, and visibility reporting.",
  openGraph: {
    title: "Zahir Digital",
    description: "Helping garages become easier to find on Google.",
    locale: "en_AE",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
