import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    accountLabel: "Trader Account #1042",
    userId: "USR-1042",
    status: "Active",
    balances: {
      totalUsdt: "1125.750000",
      availableUsdt: "640.500000",
      lockedUsdt: "300.000000",
      totalReferralEarningsUsdt: "185.250000",
    },
    wallets: {
      trc20Address: "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE",
      bep20Address: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
    },
    ledger: [
      {
        entryId: "LED-9001",
        title: "Buy Order Credited (BUY-782341)",
        direction: "CREDIT",
        amountUsdt: "500.000000",
        createdAt: "2026-03-18 16:10",
      },
      {
        entryId: "LED-9002",
        title: "Multi-Level Team Commission (Level 1)",
        direction: "CREDIT",
        amountUsdt: "185.250000",
        createdAt: "2026-03-19 11:30",
      },
      {
        entryId: "LED-9003",
        title: "Sell Order Locked (SELL-409158)",
        direction: "DEBIT",
        amountUsdt: "300.000000",
        createdAt: "2026-03-20 09:45",
      },
    ],
    orders: [
      {
        orderId: "BUY-782341",
        type: "BUY",
        network: "TRC20",
        amountUsdt: "500.000000",
        status: "Verified & Credited",
        createdAt: "2026-03-18 16:10",
      },
      {
        orderId: "SELL-409158",
        type: "SELL",
        network: "BEP20",
        amountUsdt: "300.000000",
        status: "Locked & Pending Payout",
        createdAt: "2026-03-20 09:45",
      },
    ],
  });
}