import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "AMPM Car Rentals – LAX",
  description:
    "Car rental agency services for LAX Airport – 24/7 support, 15–20 min service, AAA discount.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${oswald.variable} font-body bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}
