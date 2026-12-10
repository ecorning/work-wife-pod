import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Bowlby_One_SC, Hanken_Grotesk } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bowlby = Bowlby_One_SC({
  weight: "400",
  variable: "--font-bowlby",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Work Wife | Coming Soon",
  description:
    "If you have 99 problems, work is probably one. Sign up for early access to Work Wife.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bowlby.variable} ${hanken.variable} antialiased`}
      >
        <main>{children}</main>
      </body>
    </html>
  );
}
