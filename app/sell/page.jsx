"use client";

import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";

export default function SellPage() {
  const [availableBalanceUsdt, setAvailableBalanceUsdt] = useState("0.000000");
  const [lockedInEscrowUsdt, setLockedInEscrowUsdt] = useState("0.000000");
  const [network, setNetwork] = useState("TRC20");
  const [payoutAddress, setPayoutAddress] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [orders, setOrders] = useState([]);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    let active = true;
    fetch("/api/sell")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch sell data");
        return res.json();
      })
      .then((data) => {
        if (!active || !data) return;
        setAvailableBalanceUsdt(data.availableBalanceUsdt ?? "0.000000");
        setLockedInEscrowUsdt(data.lockedInEscrowUsdt ?? "0.000000");
        setOrders(Array.isArray(data.orders) ? data.orders : []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function handleCreateSellOrder(e) {
    e.preventDefault();
    const numericAmount = parseFloat(amountInput);
    const availableNum = parseFloat(availableBalanceUsdt);

    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setFeedback("Please enter a valid USDT amount to sell.");
      return;
    }

    if (numericAmount > availableNum) {
      setFeedback("Insufficient available USDT balance for this sell order.");
      return;
    }

    if (!payoutAddress.trim()) {
      setFeedback(`Please enter your ${network} receiving wallet address.`);
      return;
    }

    const orderId = `SELL-${Math.floor(100000 + Math.random() * 900000)}`;
    const formattedAmount = numericAmount.toFixed(6);

    const newOrder = {
      orderId,
      network,
      amountUsdt: formattedAmount,
      payoutAddress: payoutAddress.trim(),
      status: "Locked & Pending Payout",
      createdAt: new Date().toISOString().slice(0, 16).replace("T", " "),
    };

    setAvailableBalanceUsdt((availableNum - numericAmount).toFixed(6));
    setLockedInEscrowUsdt(
      (parseFloat(lockedInEscrowUsdt) + numericAmount).toFixed(6)
    );
    setOrders((prev) => [newOrder, ...prev]);
    setAmountInput("");
    setFeedback(
      `Sell order ${orderId} created. ${formattedAmount} USDT has been locked for ${network} payout verification.`
    );
  }

  function statusBadgeClass(status) {
    switch (status) {
      case "Completed":
        return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
      case "Rejected":
        return "bg-rose-500/15 text-rose-300 border-rose-500/30";
      default:
        return "bg-[#e5b24c]/15 text-[#e5b24c] border-[#e5b24c]/40";
    }
  }

  return (
    <div className="min-h-screen bg-[#111014] text-[#f5f2eb] pb-24">
      <div className="mx-auto max-w-md md:max-w-3xl px-4 pt-3 space-y-4">
        <header className="flex items-center justify-between py-2">
          <div>
            <h1 className="text-lg font-bold text-[#f5f2eb]">SELL — P2P Sell Orders</h1>
            <p className="text-xs text-[#9d98aa]">
              Withdraw &amp; Sell Internal USDT Balance via TRC20 or BEP20
            </p>
          </div>
          <span className="rounded-xl border border-[#e5b24c]/40 bg-[#e5b24c]/10 px-2.5 py-1 text-xs font-semibold text-[#e5b24c]">
            USDT Only
          </span>
        </header>

        {/* Balance Summary Card */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
            <p className="text-[11px] text-[#9d98aa]">Available USDT Balance</p>
            <p className="mt-1 text-base font-extrabold text-[#e5b24c]">
              {availableBalanceUsdt} <span className="text-xs">USDT</span>
            </p>
          </div>
          <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
            <p className="text-[11px] text-[#9d98aa]">Locked in Sell Orders</p>
            <p className="mt-1 text-base font-extrabold text-[#f5f2eb]">
              {lockedInEscrowUsdt} <span className="text-xs text-[#9d98aa]">USDT</span>
            </p>
          </div>
        </section>

        {feedback && (
          <div className="rounded-2xl border border-[#e5b24c]/40 bg-[#18171c] px-4 py-3 text-xs text-[#e5b24c]">
            {feedback}
          </div>
        )}

        {/* Create Sell Order Form */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-4">
          <h2 className="text-sm font-bold text-[#f5f2eb]">Create USDT Sell Order</h2>

          <form onSubmit={handleCreateSellOrder} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#f5f2eb] mb-1.5">
                Select Payout Network
              </label>
              <div className="grid grid-cols-2 gap-2">
                {["TRC20", "BEP20"].map((net) => (
                  <button
                    key={net}
                    type="button"
                    onClick={() => setNetwork(net)}
                    className={`rounded-xl py-2.5 text-xs font-bold border transition ${
                      network === net
                        ? "border-[#e5b24c] bg-[#e5b24c] text-[#141216]"
                        : "border-[#2c2a35] bg-[#211f26] text-[#9d98aa] hover:text-[#f5f2eb]"
                    }`}
                  >
                    USDT ({net})
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-[#f5f2eb]">
                  Sell Amount (USDT)
                </label>
                <button
                  type="button"
                  onClick={() => setAmountInput(availableBalanceUsdt)}
                  className="text-[11px] font-bold text-[#e5b24c] hover:underline"
                >
                  Max: {availableBalanceUsdt}
                </button>
              </div>
              <input
                type="number"
                step="0.000001"
                min="0"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder="0.000000"
                className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] px-3 py-2.5 text-xs text-[#f5f2eb] placeholder-[#9d98aa]/60 focus:border-[#e5b24c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#f5f2eb] mb-1">
                Your {network} Receiving Wallet Address
              </label>
              <input
                type="text"
                value={payoutAddress}
                onChange={(e) => setPayoutAddress(e.target.value)}
                placeholder={
                  network === "TRC20"
                    ? "Enter TRON (TRC20) address starting with T..."
                    : "Enter BSC (BEP20) address starting with 0x..."
                }
                className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] px-3 py-2.5 font-mono text-xs text-[#f5f2eb] placeholder-[#9d98aa]/60 focus:border-[#e5b24c] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#e5b24c] py-3 text-xs font-bold text-[#141216] hover:bg-[#f0c265] transition"
            >
              Submit Sell Order
            </button>
          </form>
        </section>

        {/* Sell Order History */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
          <h2 className="text-sm font-bold text-[#f5f2eb]">Sell Order History</h2>

          {orders.length === 0 ? (
            <p className="py-5 text-center text-xs text-[#9d98aa]">
              No Sell orders placed yet.
            </p>
          ) : (
            <div className="divide-y divide-[#2c2a35]">
              {orders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="py-3 flex items-center justify-between gap-3"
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
                      To: {ord.payoutAddress}
                    </p>
                    <p className="text-[10px] text-[#9d98aa]">{ord.createdAt}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-[#f5f2eb]">
                      {ord.amountUsdt} USDT
                    </p>
                    <span
                      className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusBadgeClass(
                        ord.status
                      )}`}
                    >
                      {ord.status}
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