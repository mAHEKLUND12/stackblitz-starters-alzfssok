import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "USDT P2P Marketplace — Buy & Sell",
  description: "Mobile-first USDT P2P Buy/Sell platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#111014] text-[#f5f2eb] antialiased">
        {children}
      </body>
    </html>
  );
}