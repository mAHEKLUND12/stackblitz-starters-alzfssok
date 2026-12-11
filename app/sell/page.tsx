"use client";

import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";

type NetworkType = "TRC20" | "BEP20";
type PayoutStatus = "Pending Review" | "Processing Payout" | "Paid" | "Failed";

interface SellOrderRecord {
  orderId: string;
  network: NetworkType;
  receivingAddress: string;
  amountUsdt: string;
  txHash?: string;
  payoutStatus: PayoutStatus;
  createdAt: string;
}

interface WithdrawalHistoryRecord {
  withdrawalId: string;
  sellOrderId: string;
  network: NetworkType;
  receivingAddress: string;
  amountUsdt: string;
  txHash?: string;
  status: "Pending" | "Successful" | "Failed";
  date: string;
}

function isValidWallet(network: NetworkType, address: string): boolean {
  const trimmed = address.trim();
  if (network === "TRC20") {
    return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(trimmed);
  }
  return /^0x[a-fA-F0-9]{40}$/.test(trimmed);
}

function isValidAmount(amount: string): boolean {
  const cleaned = amount.trim();
  if (!/^\d+(\.\d{1,6})?$/.test(cleaned)) return false;
  return Number(cleaned) > 0;
}

export default function SellPage() {
  const [loading, setLoading] = useState(true);
  const [availableBalanceUsdt, setAvailableBalanceUsdt] = useState("0.000000");
  const [lockedSellBalanceUsdt, setLockedSellBalanceUsdt] = useState("0.000000");

  const [network, setNetwork] = useState<NetworkType>("TRC20");
  const [receivingAddress, setReceivingAddress] = useState("");
  const [amountUsdt, setAmountUsdt] = useState("");
  const [historyTab, setHistoryTab] = useState<"SELL" | "WITHDRAWAL">("SELL");
  const [feedback, setFeedback] = useState<string | null>(null);

  const [sellOrders, setSellOrders] = useState<SellOrderRecord[]>([]);
  const [withdrawals, setWithdrawals] = useState<WithdrawalHistoryRecord[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/sell")
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setAvailableBalanceUsdt(data.availableBalanceUsdt || "0.000000");
        setLockedSellBalanceUsdt(data.lockedSellBalanceUsdt || "0.000000");
        setSellOrders(Array.isArray(data.sellOrders) ? data.sellOrders : []);
        setWithdrawals(Array.isArray(data.withdrawals) ? data.withdrawals : []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleCreateSellOrder(e: React.FormEvent) {
    e.preventDefault();

    const cleanAddr = receivingAddress.trim();
    const cleanAmt = amountUsdt.trim();

    if (!isValidWallet(network, cleanAddr)) {
      setFeedback(
        network === "TRC20"
          ? "Enter a valid TRC20 USDT wallet address (starts with T, 34 characters)."
          : "Enter a valid BEP20 USDT wallet address (starts with 0x, 42 hex characters)."
      );
      return;
    }

    if (!isValidAmount(cleanAmt)) {
      setFeedback("Enter a valid USDT sell amount (up to 6 decimal places, greater than 0).");
      return;
    }

    const availNum = Number(availableBalanceUsdt);
    const reqNum = Number(cleanAmt);
    if (reqNum > availNum) {
      setFeedback(
        `Insufficient available USDT balance (${availableBalanceUsdt} USDT).`
      );
      return;
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const orderId = `SELL-${randomCode}`;
    const withdrawalId = `WDR-${randomCode}`;
    const formattedAmount = reqNum.toFixed(6);
    const nowText = new Date().toISOString().slice(0, 16).replace("T", " ");

    const newSellOrder: SellOrderRecord = {
      orderId,
      network,
      receivingAddress: cleanAddr,
      amountUsdt: formattedAmount,
      payoutStatus: "Pending Review",
      createdAt: nowText,
    };

    const newWithdrawal: WithdrawalHistoryRecord = {
      withdrawalId,
      sellOrderId: orderId,
      network,
      receivingAddress: cleanAddr,
      amountUsdt: formattedAmount,
      status: "Pending",
      date: nowText,
    };

    setAvailableBalanceUsdt((availNum - reqNum).toFixed(6));
    setLockedSellBalanceUsdt(
      (Number(lockedSellBalanceUsdt) + reqNum).toFixed(6)
    );
    setSellOrders((prev) => [newSellOrder, ...prev]);
    setWithdrawals((prev) => [newWithdrawal, ...prev]);
    setReceivingAddress("");
    setAmountUsdt("");
    setFeedback(
      `Sell Order ${orderId} created for ${formattedAmount} USDT on ${network}. Company will review and send USDT to your wallet.`
    );
  }

  function payoutBadgeClass(status: PayoutStatus) {
    switch (status) {
      case "Paid":
        return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
      case "Failed":
        return "bg-rose-500/15 text-rose-300 border-rose-500/30";
      case "Processing Payout":
        return "bg-[#e5b24c]/15 text-[#e5b24c] border-[#e5b24c]/40";
      default:
        return "bg-[#211f26] text-[#f5f2eb] border-[#2c2a35]";
    }
  }

  return (
    <div className="min-h-screen bg-[#111014] text-[#f5f2eb] pb-24">
      <div className="mx-auto max-w-md md:max-w-3xl px-4 pt-3 space-y-4">
        {/* Top Header */}
        <header className="flex items-center justify-between py-2">
          <div>
            <h1 className="text-lg font-bold text-[#f5f2eb]">SELL — P2P Sell Orders</h1>
            <p className="text-xs text-[#9d98aa]">
              Sell available USDT for direct payout to your TRC20 or BEP20 wallet
            </p>
          </div>
          <span className="rounded-xl border border-[#e5b24c]/40 bg-[#e5b24c]/10 px-2.5 py-1 text-xs font-semibold text-[#e5b24c]">
            Company Payout
          </span>
        </header>

        {/* Available & Locked USDT Balance Card */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 grid grid-cols-2 divide-x divide-[#2c2a35]">
          <div className="pr-3">
            <p className="text-[11px] text-[#9d98aa]">Available Balance (USDT)</p>
            <p className="mt-1 text-lg font-extrabold text-[#f5f2eb]">
              {loading ? "—" : availableBalanceUsdt}
            </p>
          </div>
          <div className="pl-3">
            <p className="text-[11px] text-[#9d98aa]">In Sell Review (USDT)</p>
            <p className="mt-1 text-lg font-bold text-[#e5b24c]">
              {loading ? "—" : lockedSellBalanceUsdt}
            </p>
          </div>
        </section>

        {feedback && (
          <div className="rounded-2xl border border-[#e5b24c]/40 bg-[#18171c] px-4 py-3 text-xs text-[#e5b24c]">
            {feedback}
          </div>
        )}

        {/* Create Sell Order Form */}
        <form
          onSubmit={handleCreateSellOrder}
          className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-4"
        >
          <h2 className="text-sm font-bold text-[#f5f2eb]">Create Sell Order</h2>

          <div>
            <label className="block text-xs font-semibold text-[#f5f2eb] mb-1.5">
              Receiving Network (USDT Only)
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {(["TRC20", "BEP20"] as const).map((net) => (
                <button
                  key={net}
                  type="button"
                  onClick={() => setNetwork(net)}
                  className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                    network === net
                      ? "border-[#e5b24c] bg-[#e5b24c] text-[#141216]"
                      : "border-[#2c2a35] bg-[#211f26] text-[#f5f2eb] hover:border-[#e5b24c]/50"
                  }`}
                >
                  {net}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#f5f2eb] mb-1">
              {network} Receiving Wallet Address
            </label>
            <input
              type="text"
              value={receivingAddress}
              onChange={(e) => setReceivingAddress(e.target.value)}
              placeholder={
                network === "TRC20"
                  ? "Enter your TRC20 USDT address (T...)"
                  : "Enter your BEP20 USDT address (0x...)"
              }
              className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] px-3.5 py-2.5 text-xs text-[#f5f2eb] placeholder-[#9d98aa]/60 focus:border-[#e5b24c] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#f5f2eb] mb-1">
              Sell Amount (USDT)
            </label>
            <input
              type="text"
              value={amountUsdt}
              onChange={(e) => setAmountUsdt(e.target.value)}
              placeholder="0.000000"
              className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] px-3.5 py-2.5 text-xs text-[#f5f2eb] placeholder-[#9d98aa]/60 focus:border-[#e5b24c] focus:outline-none"
            />
          </div>

          <p className="text-[11px] text-[#9d98aa]">
            The company reviews and processes Sell Orders and sends USDT to your receiving wallet address with a transaction hash and payout status.
          </p>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#e5b24c] py-3 text-xs font-bold text-[#141216] hover:bg-[#f0c265] transition"
          >
            Submit Sell Order
          </button>
        </form>

        {/* Complete Sell and Withdrawal History */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#f5f2eb]">
              Sell & Withdrawal History
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setHistoryTab("SELL")}
                className={`rounded-lg px-3 py-1 text-xs font-bold ${
                  historyTab === "SELL"
                    ? "bg-[#e5b24c] text-[#141216]"
                    : "bg-[#211f26] text-[#9d98aa]"
                }`}
              >
                Sell Orders ({sellOrders.length})
              </button>
              <button
                type="button"
                onClick={() => setHistoryTab("WITHDRAWAL")}
                className={`rounded-lg px-3 py-1 text-xs font-bold ${
                  historyTab === "WITHDRAWAL"
                    ? "bg-[#e5b24c] text-[#141216]"
                    : "bg-[#211f26] text-[#9d98aa]"
                }`}
              >
                Withdrawals ({withdrawals.length})
              </button>
            </div>
          </div>

          {historyTab === "SELL" ? (
            sellOrders.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#9d98aa]">
                No Sell Orders submitted yet.
              </p>
            ) : (
              <div className="divide-y divide-[#2c2a35]">
                {sellOrders.map((ord) => (
                  <div
                    key={ord.orderId}
                    className="py-3 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#f5f2eb]">
                          {ord.orderId}
                        </span>
                        <span className="rounded bg-[#211f26] px-1.5 py-0.5 text-[10px] font-semibold text-[#e5b24c]">
                          {ord.network}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] text-[#9d98aa] truncate">
                        Wallet: {ord.receivingAddress}
                      </p>
                      <p className="text-[10px] text-[#9d98aa]">
                        {ord.createdAt} • TxHash:{" "}
                        {ord.txHash ? ord.txHash : "Awaiting Company Payout"}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-[#f5f2eb]">
                        {ord.amountUsdt} USDT
                      </p>
                      <span
                        className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${payoutBadgeClass(
                          ord.payoutStatus
                        )}`}
                      >
                        {ord.payoutStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : withdrawals.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#9d98aa]">
              No Withdrawal payout records yet.
            </p>
          ) : (
            <div className="divide-y divide-[#2c2a35]">
              {withdrawals.map((wdr) => (
                <div
                  key={wdr.withdrawalId}
                  className="py-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#f5f2eb]">
                        {wdr.withdrawalId}
                      </span>
                      <span className="text-[10px] text-[#9d98aa]">
                        Order: {wdr.sellOrderId} • {wdr.network}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-[#9d98aa] truncate">
                      To: {wdr.receivingAddress}
                    </p>
                    <p className="text-[10px] text-[#9d98aa]">
                      {wdr.date} • TxHash:{" "}
                      {wdr.txHash ? wdr.txHash : "Pending Blockchain Broadcast"}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-[#f5f2eb]">
                      {wdr.amountUsdt} USDT
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-[#211f26] px-2 py-0.5 text-[10px] font-semibold text-[#e5b24c]">
                      {wdr.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <BottomNav />
    </div>
  );
}