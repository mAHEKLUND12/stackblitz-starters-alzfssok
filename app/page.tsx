"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";

interface RecentTx {
  orderId: string;
  amountUsdt: string;
  type: "Buy" | "Sell";
  date: string;
  status: "Pending" | "Successful" | "Failed";
}

interface HomeData {
  unreadNotifications: number;
  totalBalanceUsdt: string;
  todaysEarningsUsdt: string;
  totalOrders: number;
  buyOrders: number;
  sellOrders: number;
  recentTransactions: RecentTx[];
}

const PROMO_BANNERS = [
  {
    tag: "TRC20 & BEP20",
    title: "Buy & Sell USDT Directly via Company Desk",
    sub: "Unique deposit address per Buy order • Verified on-chain",
  },
  {
    tag: "Fast Settlement",
    title: "Direct USDT Payouts to Your TRC20 / BEP20 Wallet",
    sub: "Track every Buy & Sell order status in real time",
  },
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<HomeData>({
    unreadNotifications: 0,
    totalBalanceUsdt: "0.000000",
    todaysEarningsUsdt: "0.000000",
    totalOrders: 0,
    buyOrders: 0,
    sellOrders: 0,
    recentTransactions: [],
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/dashboard/home")
      .then((res) => res.json())
      .then((json: HomeData) => {
        if (active) setData(json);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentBanner = PROMO_BANNERS[slide];

  return (
    <div className="min-h-screen bg-[#111014] text-[#f5f2eb] pb-24">
      <div className="mx-auto max-w-md md:max-w-3xl px-4 pt-3 space-y-4">
        {/* 1. TOP HEADER: Company Logo + Notification Icon + Customer Support Icon */}
        <header className="flex items-center justify-between py-2">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-[#e5b24c] text-[#141216] flex items-center justify-center font-extrabold text-base shadow">
              ₮
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight text-[#f5f2eb]">
                USDT P2P
              </h1>
              <p className="text-[11px] text-[#9d98aa]">TRC20 • BEP20</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notification Icon */}
            <Link
              href="/mine?tab=notifications"
              aria-label="Notifications"
              className="relative h-9 w-9 rounded-xl border border-[#2c2a35] bg-[#18171c] flex items-center justify-center text-[#f5f2eb] hover:border-[#e5b24c]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {data.unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 h-4 min-w-4 rounded-full bg-[#e5b24c] px-1 text-[10px] font-bold text-[#141216] flex items-center justify-center">
                  {data.unreadNotifications}
                </span>
              )}
            </Link>

            {/* Customer Support Icon */}
            <Link
              href="/mine?tab=support"
              aria-label="Customer Support"
              className="h-9 w-9 rounded-xl border border-[#2c2a35] bg-[#18171c] flex items-center justify-center text-[#f5f2eb] hover:border-[#e5b24c]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M18 13v4a2 2 0 01-2 2h-3l-4 3v-3H8a2 2 0 01-2-2v-4m12 0a6 6 0 10-12 0m12 0h1a2 2 0 002-2v-1a2 2 0 00-2-2h-1M6 13H5a2 2 0 01-2-2v-1a2 2 0 012-2h1"
                />
              </svg>
            </Link>
          </div>
        </header>

        {/* 2. SMALL PROMOTIONAL SLIDER (Compact E-Commerce Height) */}
        <section className="rounded-2xl border border-[#2c2a35] bg-gradient-to-r from-[#18171c] via-[#211f26] to-[#18171c] px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-block rounded bg-[#e5b24c]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#e5b24c]">
              {currentBanner.tag}
            </span>
            <p className="mt-1 text-sm font-bold text-[#f5f2eb] truncate">
              {currentBanner.title}
            </p>
            <p className="text-[11px] text-[#9d98aa] truncate">
              {currentBanner.sub}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {PROMO_BANNERS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setSlide(i)}
                className={`h-1.5 rounded-full transition-all ${
                  slide === i ? "w-4 bg-[#e5b24c]" : "w-1.5 bg-[#9d98aa]/40"
                }`}
              />
            ))}
          </div>
        </section>

        {/* 3. MAIN BALANCE & STATISTICS (5 Items in One Clean Balanced Layout) */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#2c2a35] pb-3.5">
            <div>
              <p className="text-xs text-[#9d98aa]">Total Balance (USDT)</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#f5f2eb]">
                {loading ? "—" : data.totalBalanceUsdt}{" "}
                <span className="text-xs font-bold text-[#e5b24c]">USDT</span>
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-[#9d98aa]">Today&apos;s Earnings (USDT)</p>
              <p className="mt-1 text-lg font-bold text-[#e5b24c]">
                {loading ? "—" : `+${data.todaysEarningsUsdt}`}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-[#2c2a35] text-center">
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Total Orders</p>
              <p className="mt-1 text-base font-bold text-[#f5f2eb]">
                {loading ? "—" : data.totalOrders}
              </p>
            </div>
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Buy Orders</p>
              <p className="mt-1 text-base font-bold text-[#f5f2eb]">
                {loading ? "—" : data.buyOrders}
              </p>
            </div>
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Sell Orders</p>
              <p className="mt-1 text-base font-bold text-[#f5f2eb]">
                {loading ? "—" : data.sellOrders}
              </p>
            </div>
          </div>
        </section>

        {/* 4. QUICK ACTIONS: Buy USDT & Sell USDT */}
        <section className="grid grid-cols-2 gap-3">
          <Link
            href="/buy"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#e5b24c] py-3.5 text-sm font-bold text-[#141216] hover:bg-[#f0c265] transition shadow"
          >
            <span>↓</span>
            <span>Buy USDT</span>
          </Link>

          <Link
            href="/sell"
            className="flex items-center justify-center gap-2 rounded-2xl border border-[#e5b24c]/50 bg-[#18171c] py-3.5 text-sm font-bold text-[#e5b24c] hover:bg-[#211f26] transition"
          >
            <span>↑</span>
            <span>Sell USDT</span>
          </Link>
        </section>

        {/* 5. RECENT TRANSACTIONS */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#f5f2eb]">
              Recent Transactions
            </h2>
            <Link
              href="/mine"
              className="text-xs font-semibold text-[#e5b24c] hover:underline"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <p className="py-6 text-center text-xs text-[#9d98aa]">
              Loading user transactions...
            </p>
          ) : data.recentTransactions.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#9d98aa]">
              No Buy or Sell transactions yet.
            </p>
          ) : (
            <div className="divide-y divide-[#2c2a35]">
              {data.recentTransactions.map((tx) => {
                const statusColor =
                  tx.status === "Successful"
                    ? "text-emerald-400 bg-emerald-400/10"
                    : tx.status === "Failed"
                    ? "text-rose-400 bg-rose-400/10"
                    : "text-[#e5b24c] bg-[#e5b24c]/10";

                return (
                  <div
                    key={tx.orderId}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#f5f2eb]">
                          {tx.orderId}
                        </span>
                        <span className="rounded bg-[#211f26] px-1.5 py-0.5 text-[10px] font-semibold text-[#e5b24c]">
                          {tx.type}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#9d98aa]">
                        {tx.date}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs font-bold text-[#f5f2eb]">
                        {tx.amountUsdt} USDT
                      </p>
                      <span
                        className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusColor}`}
                      >
                        {tx.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* 6. FIXED BOTTOM NAVIGATION */}
      <BottomNav />
    </div>
  );
}