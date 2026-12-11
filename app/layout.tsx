import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "USDT P2P Marketplace — Buy & Sell USDT",
  description:
    "Mobile-first USDT P2P Buy/Sell platform supporting TRC20 and BEP20 networks.",
};

export const viewport: Viewport = {
  themeColor: "#111014",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#111014] text-[#f5f2eb] antialiased selection:bg-[#e5b24c] selection:text-[#141216]">
        {children}
      </body>
    </html>
  );
}