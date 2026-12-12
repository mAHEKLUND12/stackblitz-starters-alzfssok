import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata = {
  title: "USDT P2P Marketplace — Espresso & Champagne Gold",
  description:
    "Mobile-first USDT P2P Buy, Sell, Multi-Level Team, and Wallet Ledger Platform",
};

export const viewport = {
  themeColor: "#111014",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable} dark`}
    >
      <body className="min-h-screen bg-[#111014] font-sans text-[#f5f2eb] antialiased selection:bg-[#e5b24c]/30 selection:text-[#f5f2eb]">
        <div className="mx-auto min-h-screen max-w-md bg-[#111014] pb-20 shadow-2xl">
          {children}
        </div>
        {<BottomNav />}
      </body>
    </html>
  );
}