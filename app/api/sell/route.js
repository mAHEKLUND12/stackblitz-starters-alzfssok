import { NextResponse } from "next/server";

const INITIAL_SELL_ORDERS = [
  {
    orderId: "SELL-409120",
    network: "TRC20",
    amountUsdt: "120.000000",
    payoutAddress: "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE",
    status: "Completed",
    createdAt: "2026-03-19 14:20",
  },
  {
    orderId: "SELL-409158",
    network: "BEP20",
    amountUsdt: "300.000000",
    payoutAddress: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
    status: "Locked & Pending Payout",
    createdAt: "2026-03-20 09:45",
  },
];

export async function GET() {
  return NextResponse.json({
    availableBalanceUsdt: "640.500000",
    lockedInEscrowUsdt: "300.000000",
    orders: INITIAL_SELL_ORDERS,
  });
}