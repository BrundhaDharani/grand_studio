import type { Metadata } from "next";
import { Fraunces, Mulish } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout";
import { Footer } from "@/components/common";
import FloatingContact from "@/components/common/FloatingContact";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Mulish({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Ponvizha Grand Studio | Wedding Photography",
  description:
    "Wedding, candid and traditional photography by Ponvizha Grand Studio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${display.variable} ${body.variable} font-[family-name:var(--font-body)] antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}