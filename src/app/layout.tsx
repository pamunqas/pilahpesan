import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pilah - Digital Etiquette Learning",
  description: "Learn to sort digital messages into Balas, Abaikan, and Lapor categories",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}