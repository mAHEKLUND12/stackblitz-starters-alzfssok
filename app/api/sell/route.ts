import { NextResponse } from "next/server";

export interface SellOrderRecord {
  orderId: string;
  network: "TRC20" | "BEP20";
  receivingAddress: string;
  amountUsdt: string;
  txHash?: string;
  payoutStatus: "Pending Review" | "Processing Payout" | "Paid" | "Failed";
  createdAt: string;
}

export interface WithdrawalHistoryRecord {
  withdrawalId: string;
  sellOrderId: string;
  network: "TRC20" | "BEP20";
  receivingAddress: string;
  amountUsdt: string;
  txHash?: string;
  status: "Pending" | "Successful" | "Failed";
  date: string;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId") || "";

  // Connect your MongoDB Balance, SellOrder & LedgerEntry models here for userId.
  // Defaults to clean zero/empty real-data structure until connected.
  return NextResponse.json({
    userId,
    availableBalanceUsdt: "0.000000",
    lockedSellBalanceUsdt: "0.000000",
    sellOrders: [] as SellOrderRecord[],
    withdrawals: [] as WithdrawalHistoryRecord[],
  });
}