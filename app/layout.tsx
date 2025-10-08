import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistMono = Space_Grotesk({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: " TrueKind Landing Page Reveal Animation",
  description: "TrueKind Landing Page Reveal Animation ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` ${geistMono.className} antialiased`}>{children}</body>
    </html>
  );
}
