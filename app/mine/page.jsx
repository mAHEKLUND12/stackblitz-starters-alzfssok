"use client";

import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";

export default function MinePage() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("LEDGER");
  const [copiedId, setCopiedId] = useState(false);

  const [profile, setProfile] = useState({
    accountLabel: "User Account",
    userId: "USR-0000",
    status: "Active",
    balances: {
      totalUsdt: "0.000000",
      availableUsdt: "0.000000",
      lockedUsdt: "0.000000",
      totalReferralEarningsUsdt: "0.000000",
    },
    wallets: {
      trc20Address: "",
      bep20Address: "",
    },
    ledger: [],
    orders: [],
  });

  useEffect(() => {
    let active = true;
    fetch("/api/mine")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch profile data");
        return res.json();
      })
      .then((json) => {
        if (!active || !json) return;
        setProfile({
          accountLabel: json.accountLabel || "User Account",
          userId: json.userId || "USR-0000",
          status: json.status || "Active",
          balances: {
            totalUsdt: json.balances?.totalUsdt ?? "0.000000",
            availableUsdt: json.balances?.availableUsdt ?? "0.000000",
            lockedUsdt: json.balances?.lockedUsdt ?? "0.000000",
            totalReferralEarningsUsdt:
              json.balances?.totalReferralEarningsUsdt ?? "0.000000",
          },
          wallets: {
            trc20Address: json.wallets?.trc20Address ?? "",
            bep20Address: json.wallets?.bep20Address ?? "",
          },
          ledger: Array.isArray(json.ledger) ? json.ledger : [],
          orders: Array.isArray(json.orders) ? json.orders : [],
        });
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleCopyUserId() {
    navigator.clipboard?.writeText(profile.userId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1600);
  }

  return (
    <div className="min-h-screen bg-[#111014] text-[#f5f2eb] pb-24">
      <div className="mx-auto max-w-md md:max-w-3xl px-4 pt-3 space-y-4">
        <header className="flex items-center justify-between py-2">
          <div>
            <h1 className="text-lg font-bold text-[#f5f2eb]">MINE — Account &amp; Wallet</h1>
            <p className="text-xs text-[#9d98aa]">
              Internal USDT Ledger, Saved Payout Wallets &amp; Activity
            </p>
          </div>
          <span className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
            {profile.status}
          </span>
        </header>

        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#f5f2eb]">
              {loading ? "Loading..." : profile.accountLabel}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#9d98aa]">
              UID: {profile.userId}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyUserId}
            className="rounded-xl border border-[#2c2a35] bg-[#211f26] px-3 py-1.5 text-xs font-semibold text-[#e5b24c] hover:border-[#e5b24c]"
          >
            {copiedId ? "UID Copied" : "Copy UID"}
          </button>
        </section>

        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-4">
          <div className="flex items-center justify-between border-b border-[#2c2a35] pb-3">
            <div>
              <p className="text-[11px] text-[#9d98aa]">Total Internal Balance</p>
              <p className="mt-1 text-2xl font-extrabold text-[#e5b24c]">
                {loading ? "—" : `${profile.balances.totalUsdt} USDT`}
              </p>
            </div>
            <span className="rounded-lg bg-[#211f26] px-2.5 py-1 text-[11px] font-semibold text-[#f5f2eb]">
              USDT Ledger
            </span>
          </div>

          <div className="grid grid-cols-3 divide-x divide-[#2c2a35] text-center text-xs">
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Available</p>
              <p className="mt-1 font-bold text-[#f5f2eb]">
                {loading ? "—" : profile.balances.availableUsdt}
              </p>
            </div>
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Locked</p>
              <p className="mt-1 font-bold text-[#f5f2eb]">
                {loading ? "—" : profile.balances.lockedUsdt}
              </p>
            </div>
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Team Bonus</p>
              <p className="mt-1 font-bold text-emerald-400">
                {loading ? "—" : profile.balances.totalReferralEarningsUsdt}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-2.5">
          <h2 className="text-sm font-bold text-[#f5f2eb]">Bound Payout Wallets</h2>
          <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
            <p className="text-[10px] font-semibold text-[#e5b24c]">USDT (TRC20)</p>
            <p className="mt-0.5 font-mono text-xs text-[#f5f2eb] break-all">
              {profile.wallets.trc20Address || "Not bound yet"}
            </p>
          </div>
          <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
            <p className="text-[10px] font-semibold text-[#e5b24c]">USDT (BEP20)</p>
            <p className="mt-0.5 font-mono text-xs text-[#f5f2eb] break-all">
              {profile.wallets.bep20Address || "Not bound yet"}
            </p>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-2 rounded-2xl border border-[#2c2a35] bg-[#18171c] p-1.5">
          {[
            { key: "LEDGER", label: "Balance Ledger" },
            { key: "ORDERS", label: "All P2P Orders" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-xl py-2 text-xs font-bold transition ${
                activeTab === tab.key
                  ? "bg-[#e5b24c] text-[#141216]"
                  : "text-[#9d98aa] hover:text-[#f5f2eb]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </section>

        {activeTab === "LEDGER" && (
          <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
            <h2 className="text-sm font-bold text-[#f5f2eb]">USDT Ledger History</h2>
            {profile.ledger.length === 0 ? (
              <p className="py-5 text-center text-xs text-[#9d98aa]">
                No USDT balance transactions recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-[#2c2a35]">
                {profile.ledger.map((item) => (
                  <div
                    key={item.entryId}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#f5f2eb]">{item.title}</p>
                      <p className="text-[10px] text-[#9d98aa]">{item.createdAt}</p>
                    </div>
                    <p
                      className={`text-xs font-bold ${
                        item.direction === "CREDIT"
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }`}
                    >
                      {item.direction === "CREDIT" ? "+" : "-"}
                      {item.amountUsdt} USDT
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === "ORDERS" && (
          <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
            <h2 className="text-sm font-bold text-[#f5f2eb]">Recent Buy &amp; Sell Orders</h2>
            {profile.orders.length === 0 ? (
              <p className="py-5 text-center text-xs text-[#9d98aa]">
                No Buy or Sell orders found.
              </p>
            ) : (
              <div className="divide-y divide-[#2c2a35]">
                {profile.orders.map((ord) => (
                  <div
                    key={ord.orderId}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#f5f2eb]">
                          {ord.orderId}
                        </span>
                        <span className="rounded bg-[#211f26] px-1.5 py-0.5 text-[10px] font-semibold text-[#e5b24c]">
                          {ord.type} • {ord.network}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#9d98aa] mt-0.5">
                        {ord.createdAt}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-[#f5f2eb]">
                        {ord.amountUsdt} USDT
                      </p>
                      <span className="text-[10px] text-[#9d98aa]">{ord.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      <BottomNav />
    </div>
  );
}