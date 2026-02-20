import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu Martyr",
  description: "The hardest recipes imaginable. Not for you.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-brand-black text-brand-body antialiased">{children}</body>
    </html>
  );
}
