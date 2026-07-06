import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Evergreen Life Learning", template: "%s | Evergreen Life Learning" },
  description: "Premium Australian outdoor education, holiday camp, life skills, leadership and study tour programs for young people.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable + " " + cormorant.variable}>
      <body>{children}</body>
    </html>
  );
}
