import { NextResponse } from "next/server";

export interface HistoryRecord {
  id: string;
  category: "Buy" | "Sell" | "Deposit" | "Withdrawal" | "Commission";
  network?: "TRC20" | "BEP20";
  amountUsdt: string;
  reference: string;
  date: string;
  status: "Pending" | "Successful" | "Failed";
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId") || "";

  // Connect your MongoDB User, Balance, BuyOrder, SellOrder & LedgerEntry models here.
  // Returns clean zero/empty real-data defaults until connected to user records.
  return NextResponse.json({
    profile: {
      userId: userId || "USR-000001",
      displayName: "Member Account",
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
    histories: [] as HistoryRecord[],
  });
}