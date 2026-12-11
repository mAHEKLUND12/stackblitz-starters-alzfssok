"use client";

import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";

type HistoryCategory = "Buy" | "Sell" | "Deposit" | "Withdrawal" | "Commission";
type HistoryStatus = "Pending" | "Successful" | "Failed";

interface HistoryRecord {
  id: string;
  category: HistoryCategory;
  network?: "TRC20" | "BEP20";
  amountUsdt: string;
  reference: string;
  date: string;
  status: HistoryStatus;
}

interface MinePayload {
  profile: {
    userId: string;
    displayName: string;
    email: string;
    accountStatus: string;
    verificationStatus: string;
  };
  balances: {
    totalBalanceUsdt: string;
    availableBalanceUsdt: string;
    lockedBalanceUsdt: string;
    totalEarningsUsdt: string;
  };
  wallets: {
    trc20Address: string;
    bep20Address: string;
  };
  histories: HistoryRecord[];
}

const HISTORY_TABS: HistoryCategory[] = [
  "Buy",
  "Sell",
  "Deposit",
  "Withdrawal",
  "Commission",
];

export default function MinePage() {
  const [loading, setLoading] = useState(true);
  const [activeHistory, setActiveHistory] = useState<HistoryCategory>("Buy");
  const [trc20Address, setTrc20Address] = useState("");
  const [bep20Address, setBep20Address] = useState("");
  const [defaultNetwork, setDefaultNetwork] = useState<"TRC20" | "BEP20">("TRC20");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const [data, setData] = useState<MinePayload>({
    profile: {
      userId: "",
      displayName: "",
      email: "",
      accountStatus: "Active",
      verificationStatus: "Standard",
    },
    balances: {
      totalBalanceUsdt: "0.000000",
      availableBalanceUsdt: "0.000000",
      lockedBalanceUsdt: "0.000000",
      totalEarningsUsdt: "0.000000",
    },
    wallets: {
      trc20Address: "",
      bep20Address: "",
    },
    histories: [],
  });

  useEffect(() => {
    let active = true;
    fetch("/api/mine")
      .then((res) => res.json())
      .then((json: MinePayload) => {
        if (!active) return;
        setData(json);
        setTrc20Address(json.wallets?.trc20Address || "");
        setBep20Address(json.wallets?.bep20Address || "");
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleSaveWallets(e: React.FormEvent) {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      wallets: {
        trc20Address: trc20Address.trim(),
        bep20Address: bep20Address.trim(),
      },
    }));
    setSavedNotice("TRC20 and BEP20 wallet preferences updated.");
    setTimeout(() => setSavedNotice(null), 2500);
  }

  function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavedNotice(
      `Account preferences saved (Default network: ${defaultNetwork}).`
    );
    setTimeout(() => setSavedNotice(null), 2500);
  }

  const visibleHistory = data.histories.filter(
    (item) => item.category === activeHistory
  );

  function statusClass(status: HistoryStatus) {
    if (status === "Successful") return "bg-emerald-500/15 text-emerald-300";
    if (status === "Failed") return "bg-rose-500/15 text-rose-300";
    return "bg-[#e5b24c]/15 text-[#e5b24c]";
  }

  return (
    <div className="min-h-screen bg-[#111014] text-[#f5f2eb] pb-24">
      <div className="mx-auto max-w-md md:max-w-3xl px-4 pt-3 space-y-4">
        {/* Top Header */}
        <header className="flex items-center justify-between py-2">
          <div>
            <h1 className="text-lg font-bold text-[#f5f2eb]">MINE</h1>
            <p className="text-xs text-[#9d98aa]">
              Profile, USDT Balances, Wallets, Histories & Settings
            </p>
          </div>
          <span className="rounded-xl border border-[#e5b24c]/40 bg-[#e5b24c]/10 px-2.5 py-1 text-xs font-semibold text-[#e5b24c]">
            {loading ? "—" : data.profile.accountStatus || "Active"}
          </span>
        </header>

        {savedNotice && (
          <div className="rounded-2xl border border-[#e5b24c]/40 bg-[#18171c] px-4 py-3 text-xs text-[#e5b24c]">
            {savedNotice}
          </div>
        )}

        {/* 1. USER PROFILE & ACCOUNT DETAILS */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-12 w-12 rounded-full bg-[#e5b24c] text-[#141216] font-extrabold text-base flex items-center justify-center shrink-0">
              {(data.profile.displayName || "M").slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#f5f2eb] truncate">
                {loading ? "Loading..." : data.profile.displayName || "Account"}
              </p>
              <p className="text-xs text-[#9d98aa] truncate">
                ID: {loading ? "—" : data.profile.userId}
                {data.profile.email ? ` • ${data.profile.email}` : ""}
              </p>
            </div>
          </div>

          <span className="rounded-lg bg-[#211f26] px-2.5 py-1 text-[11px] font-semibold text-[#e5b24c] shrink-0">
            {data.profile.verificationStatus}
          </span>
        </section>

        {/* 2. BALANCES BREAKDOWN */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
            <p className="text-[11px] text-[#9d98aa]">Total Balance (USDT)</p>
            <p className="mt-1 text-base font-extrabold text-[#f5f2eb]">
              {loading ? "—" : data.balances.totalBalanceUsdt}
            </p>
          </div>
          <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
            <p className="text-[11px] text-[#9d98aa]">Available Balance</p>
            <p className="mt-1 text-base font-bold text-[#e5b24c]">
              {loading ? "—" : data.balances.availableBalanceUsdt}
            </p>
          </div>
          <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
            <p className="text-[11px] text-[#9d98aa]">Locked in Orders</p>
            <p className="mt-1 text-sm font-bold text-[#f5f2eb]">
              {loading ? "—" : data.balances.lockedBalanceUsdt}
            </p>
          </div>
          <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
            <p className="text-[11px] text-[#9d98aa]">Total Earnings</p>
            <p className="mt-1 text-sm font-bold text-emerald-400">
              {loading ? "—" : `+${data.balances.totalEarningsUsdt}`}
            </p>
          </div>
        </section>

        {/* 3. ALL 5 HISTORIES: BUY, SELL, DEPOSIT, WITHDRAWAL, COMMISSION */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
          <h2 className="text-sm font-bold text-[#f5f2eb]">
            Account Histories
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {HISTORY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveHistory(tab)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  activeHistory === tab
                    ? "bg-[#e5b24c] text-[#141216]"
                    : "bg-[#211f26] text-[#9d98aa] hover:text-[#f5f2eb]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="py-6 text-center text-xs text-[#9d98aa]">
              Loading {activeHistory.toLowerCase()} history...
            </p>
          ) : visibleHistory.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#9d98aa]">
              No {activeHistory} records available yet.
            </p>
          ) : (
            <div className="divide-y divide-[#2c2a35]">
              {visibleHistory.map((row) => (
                <div
                  key={row.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#f5f2eb]">
                        {row.id}
                      </span>
                      {row.network && (
                        <span className="rounded bg-[#211f26] px-1.5 py-0.5 text-[10px] font-semibold text-[#e5b24c]">
                          {row.network}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#9d98aa] truncate">
                      {row.reference} • {row.date}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-[#f5f2eb]">
                      {row.amountUsdt} USDT
                    </p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusClass(
                        row.status
                      )}`}
                    >
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 4. SAVED TRC20 & BEP20 WALLETS */}
        <form
          onSubmit={handleSaveWallets}
          className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3"
        >
          <h2 className="text-sm font-bold text-[#f5f2eb]">
            Saved Receiving Wallets (USDT Only)
          </h2>

          <div>
            <label className="block text-xs font-semibold text-[#f5f2eb] mb-1">
              TRC20 Wallet Address
            </label>
            <input
              type="text"
              value={trc20Address}
              onChange={(e) => setTrc20Address(e.target.value)}
              placeholder="Enter saved TRC20 address (T...)"
              className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] px-3 py-2 text-xs text-[#f5f2eb] placeholder-[#9d98aa]/60 focus:border-[#e5b24c] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#f5f2eb] mb-1">
              BEP20 Wallet Address
            </label>
            <input
              type="text"
              value={bep20Address}
              onChange={(e) => setBep20Address(e.target.value)}
              placeholder="Enter saved BEP20 address (0x...)"
              className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] px-3 py-2 text-xs text-[#f5f2eb] placeholder-[#9d98aa]/60 focus:border-[#e5b24c] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#e5b24c] py-2.5 text-xs font-bold text-[#141216] hover:bg-[#f0c265] transition"
          >
            Save Wallets
          </button>
        </form>

        {/* 5. ACCOUNT SETTINGS */}
        <form
          onSubmit={handleSaveSettings}
          className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3"
        >
          <h2 className="text-sm font-bold text-[#f5f2eb]">Account Settings</h2>

          <div className="flex items-center justify-between py-1">
            <div>
              <p className="text-xs font-semibold text-[#f5f2eb]">
                Default Network
              </p>
              <p className="text-[11px] text-[#9d98aa]">
                Preferred USDT network for Buy & Sell flows
              </p>
            </div>
            <div className="flex gap-1.5">
              {(["TRC20", "BEP20"] as const).map((net) => (
                <button
                  key={net}
                  type="button"
                  onClick={() => setDefaultNetwork(net)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                    defaultNetwork === net
                      ? "bg-[#e5b24c] text-[#141216]"
                      : "bg-[#211f26] text-[#9d98aa]"
                  }`}
                >
                  {net}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between py-1 text-xs cursor-pointer">
            <span className="text-[#f5f2eb]">Order & Payout Status Alerts</span>
            <input
              type="checkbox"
              checked={orderAlerts}
              onChange={(e) => setOrderAlerts(e.target.checked)}
              className="h-4 w-4 accent-[#e5b24c]"
            />
          </label>

          <label className="flex items-center justify-between py-1 text-xs cursor-pointer">
            <span className="text-[#f5f2eb]">Email Notifications</span>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="h-4 w-4 accent-[#e5b24c]"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] py-2.5 text-xs font-bold text-[#e5b24c] hover:border-[#e5b24c] transition"
          >
            Save Settings
          </button>
        </form>
      </div>

      <BottomNav />
    </div>
  );
}