"use client";

import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";

type NetworkType = "TRC20" | "BEP20";
type OrderStatus =
  | "Awaiting Payment"
  | "Pending Verification"
  | "Verified & Credited"
  | "Failed";

interface BuyOffer {
  offerId: string;
  network: NetworkType;
  amountUsdt: string;
  minUsdt: string;
  maxUsdt: string;
  generatedBy: string;
}

interface BuyOrderItem {
  orderId: string;
  offerId: string;
  network: NetworkType;
  amountUsdt: string;
  uniqueDepositAddress: string;
  txHash?: string;
  paymentNote?: string;
  screenshotName?: string;
  status: OrderStatus;
  createdAt: string;
}

function generateUniqueAddress(network: NetworkType, orderCode: string): string {
  const cleanCode = orderCode.replace(/[^A-Za-z0-9]/g, "").slice(-8);
  if (network === "TRC20") {
    return `T${cleanCode}USDT9x7kP2mN4vR8qL3wZ6yB1`;
  }
  return `0x${cleanCode}Usdt5a8cE2f9B4d7G1h6J0k3L9`;
}

export default function BuyPage() {
  const [networkFilter, setNetworkFilter] = useState<"ALL" | NetworkType>("ALL");
  const [offers, setOffers] = useState<BuyOffer[]>([]);
  const [orders, setOrders] = useState<BuyOrderItem[]>([]);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

  // Proof submission fields for the selected/assigned order
  const [txHash, setTxHash] = useState("");
  const [paymentNote, setPaymentNote] = useState("");
  const [screenshotName, setScreenshotName] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedAddr, setCopiedAddr] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch("/api/buy")
      .then((res) => res.json())
      .then((data) => {
        if (!mounted) return;
        setOffers(Array.isArray(data.offers) ? data.offers : []);
        setOrders(Array.isArray(data.orders) ? data.orders : []);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const visibleOffers = offers.filter((item) =>
    networkFilter === "ALL" ? true : item.network === networkFilter
  );

  const selectedOrder =
    orders.find((o) => o.orderId === activeOrderId) || null;

  function handleSelectOffer(offer: BuyOffer) {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const orderId = `BUY-${randomNum}`;
    const uniqueDepositAddress = generateUniqueAddress(offer.network, orderId);

    const newOrder: BuyOrderItem = {
      orderId,
      offerId: offer.offerId,
      network: offer.network,
      amountUsdt: offer.amountUsdt,
      uniqueDepositAddress,
      status: "Awaiting Payment",
      createdAt: new Date().toISOString().slice(0, 16).replace("T", " "),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(orderId);
    setTxHash("");
    setPaymentNote("");
    setScreenshotName("");
    setFeedback(
      `Order ${orderId} assigned with a unique ${offer.network} deposit address. Send ${offer.amountUsdt} USDT and submit proof for blockchain verification.`
    );
  }

  function handleScreenshotChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setScreenshotName(file ? file.name : "");
  }

  function handleSubmitProof(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedOrder) return;

    if (!txHash.trim()) {
      setFeedback("Please enter the blockchain Transaction Hash (TxHash).");
      return;
    }

    if (!screenshotName) {
      setFeedback("Please attach a payment screenshot before submitting.");
      return;
    }

    setOrders((prev) =>
      prev.map((ord) =>
        ord.orderId === selectedOrder.orderId
          ? {
              ...ord,
              txHash: txHash.trim(),
              paymentNote: paymentNote.trim(),
              screenshotName,
              status: "Pending Verification",
            }
          : ord
      )
    );

    setFeedback(
      `Proof submitted for ${selectedOrder.orderId}. Blockchain payment will be verified before crediting your internal USDT balance.`
    );
  }

  function handleCopyAddress(addr: string) {
    navigator.clipboard?.writeText(addr);
    setCopiedAddr(true);
    setTimeout(() => setCopiedAddr(false), 1600);
  }

  function statusBadgeClass(status: OrderStatus) {
    switch (status) {
      case "Verified & Credited":
        return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
      case "Failed":
        return "bg-rose-500/15 text-rose-300 border-rose-500/30";
      case "Pending Verification":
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
            <h1 className="text-lg font-bold text-[#f5f2eb]">BUY — P2P Buy Orders</h1>
            <p className="text-xs text-[#9d98aa]">
              Company-generated USDT Buy Offers on TRC20 & BEP20
            </p>
          </div>
          <span className="rounded-xl border border-[#e5b24c]/40 bg-[#e5b24c]/10 px-2.5 py-1 text-xs font-semibold text-[#e5b24c]">
            USDT Only
          </span>
        </header>

        {/* Network Filter Bar */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {(["ALL", "TRC20", "BEP20"] as const).map((net) => (
              <button
                key={net}
                type="button"
                onClick={() => setNetworkFilter(net)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  networkFilter === net
                    ? "bg-[#e5b24c] text-[#141216]"
                    : "bg-[#211f26] text-[#9d98aa] hover:text-[#f5f2eb]"
                }`}
              >
                {net === "ALL" ? "All Offers" : net}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-[#9d98aa]">
            Company Offers
          </span>
        </section>

        {feedback && (
          <div className="rounded-2xl border border-[#e5b24c]/40 bg-[#18171c] px-4 py-3 text-xs text-[#e5b24c]">
            {feedback}
          </div>
        )}

        {/* Active Assigned Buy Order: Unique Deposit Address + TxHash + Screenshot Proof */}
        {selectedOrder && (
          <section className="rounded-2xl border border-[#e5b24c] bg-[#18171c] p-4 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded bg-[#e5b24c]/15 px-2 py-0.5 text-[10px] font-bold uppercase text-[#e5b24c]">
                  Assigned Order • {selectedOrder.network}
                </span>
                <h2 className="mt-1 text-base font-bold text-[#f5f2eb]">
                  {selectedOrder.orderId} — Send {selectedOrder.amountUsdt} USDT
                </h2>
              </div>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadgeClass(
                  selectedOrder.status
                )}`}
              >
                {selectedOrder.status}
              </span>
            </div>

            {/* Unique Deposit Address */}
            <div className="rounded-xl border border-[#2c2a35] bg-[#111014] p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#9d98aa]">
                <span>Unique Deposit Address (For This Order Only)</span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyAddress(selectedOrder.uniqueDepositAddress)
                  }
                  className="font-bold text-[#e5b24c] hover:underline"
                >
                  {copiedAddr ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="font-mono text-xs text-[#f5f2eb] break-all">
                {selectedOrder.uniqueDepositAddress}
              </p>
            </div>

            {/* Submit Transaction Details & Payment Screenshot */}
            <form onSubmit={handleSubmitProof} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#f5f2eb] mb-1">
                  Transaction Hash (TxHash)
                </label>
                <input
                  type="text"
                  value={txHash}
                  onChange={(e) => setTxHash(e.target.value)}
                  placeholder={`Enter ${selectedOrder.network} TxHash`}
                  className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] px-3 py-2 text-xs text-[#f5f2eb] placeholder-[#9d98aa]/60 focus:border-[#e5b24c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#f5f2eb] mb-1">
                  Transaction Details / Sender Reference
                </label>
                <input
                  type="text"
                  value={paymentNote}
                  onChange={(e) => setPaymentNote(e.target.value)}
                  placeholder="Optional sender wallet or transfer note"
                  className="w-full rounded-xl border border-[#2c2a35] bg-[#211f26] px-3 py-2 text-xs text-[#f5f2eb] placeholder-[#9d98aa]/60 focus:border-[#e5b24c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#f5f2eb] mb-1">
                  Payment Screenshot
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleScreenshotChange}
                  className="block w-full text-xs text-[#9d98aa] file:mr-3 file:rounded-xl file:border-0 file:bg-[#211f26] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#e5b24c] hover:file:bg-[#2c2a35]"
                />
                {screenshotName && (
                  <p className="mt-1 text-[11px] text-[#e5b24c]">
                    Selected file: {screenshotName}
                  </p>
                )}
              </div>

              <p className="text-[11px] text-[#9d98aa]">
                Blockchain payment is verified before crediting your internal USDT balance.
              </p>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#e5b24c] py-3 text-xs font-bold text-[#141216] hover:bg-[#f0c265] transition"
              >
                Submit Payment Proof for Verification
              </button>
            </form>
          </section>
        )}

        {/* Available Company-Generated USDT Buy Offers */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#f5f2eb]">
              Available Company Buy Offers
            </h2>
            <span className="text-[11px] text-[#9d98aa]">
              Auto-Generated Offers
            </span>
          </div>

          <div className="space-y-3">
            {visibleOffers.map((offer) => (
              <div
                key={offer.offerId}
                className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#f5f2eb]">
                      {offer.offerId}
                    </span>
                    <span className="rounded bg-[#e5b24c]/15 px-2 py-0.5 text-[10px] font-bold text-[#e5b24c]">
                      {offer.network}
                    </span>
                    <span className="text-[10px] text-[#9d98aa]">
                      Company Offer
                    </span>
                  </div>

                  <p className="mt-1 text-base font-extrabold text-[#f5f2eb]">
                    {offer.amountUsdt}{" "}
                    <span className="text-xs font-bold text-[#e5b24c]">
                      USDT
                    </span>
                  </p>

                  <p className="text-[11px] text-[#9d98aa]">
                    Limit: {offer.minUsdt} – {offer.maxUsdt} USDT • Unique deposit address assigned on select
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectOffer(offer)}
                  className="rounded-xl bg-[#e5b24c] px-4 py-2.5 text-xs font-bold text-[#141216] hover:bg-[#f0c265] transition shrink-0"
                >
                  Select Buy Order
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Complete Buy Order History & Statuses */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
          <h2 className="text-sm font-bold text-[#f5f2eb]">Buy Order History</h2>

          {orders.length === 0 ? (
            <p className="py-5 text-center text-xs text-[#9d98aa]">
              No Buy orders created yet. Select an offer above to generate a unique deposit address.
            </p>
          ) : (
            <div className="divide-y divide-[#2c2a35]">
              {orders.map((ord) => (
                <div
                  key={ord.orderId}
                  onClick={() => setActiveOrderId(ord.orderId)}
                  className="py-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#211f26]/50 px-2 rounded-xl transition"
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
                      Addr: {ord.uniqueDepositAddress}
                    </p>
                    <p className="text-[10px] text-[#9d98aa]">
                      {ord.createdAt}
                      {ord.txHash ? ` • Tx: ${ord.txHash}` : ""}
                    </p>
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