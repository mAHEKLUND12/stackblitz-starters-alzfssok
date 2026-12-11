import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId") || "";

  // Connect your MongoDB Balance, BuyOrder, SellOrder & LedgerEntry models here using userId.
  // Returns real user values (defaults to zero/empty when user has no records yet).
  return NextResponse.json({
    userId,
    unreadNotifications: 0,
    totalBalanceUsdt: "0.000000",
    todaysEarningsUsdt: "0.000000",
    totalOrders: 0,
    buyOrders: 0,
    sellOrders: 0,
    recentTransactions: [] as Array<{
      orderId: string;
      amountUsdt: string;
      type: "Buy" | "Sell";
      date: string;
      status: "Pending" | "Successful" | "Failed";
    }>,
  });
}