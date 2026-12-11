import { NextResponse } from "next/server";

export interface CompanyBuyOffer {
  offerId: string;
  network: "TRC20" | "BEP20";
  amountUsdt: string;
  minUsdt: string;
  maxUsdt: string;
  generatedBy: "Company Auto-Generator";
}

export interface UserBuyOrderRecord {
  orderId: string;
  offerId: string;
  network: "TRC20" | "BEP20";
  amountUsdt: string;
  uniqueDepositAddress: string;
  txHash?: string;
  paymentNote?: string;
  screenshotName?: string;
  status: "Awaiting Payment" | "Pending Verification" | "Verified & Credited" | "Failed";
  createdAt: string;
}

// Initial company-generated USDT Buy Offers (no hardcoded fake user balance credits)
const INITIAL_OFFERS: CompanyBuyOffer[] = [
  {
    offerId: "CMP-BUY-101",
    network: "TRC20",
    amountUsdt: "250.000000",
    minUsdt: "50.000000",
    maxUsdt: "500.000000",
    generatedBy: "Company Auto-Generator",
  },
  {
    offerId: "CMP-BUY-102",
    network: "BEP20",
    amountUsdt: "500.000000",
    minUsdt: "100.000000",
    maxUsdt: "1000.000000",
    generatedBy: "Company Auto-Generator",
  },
  {
    offerId: "CMP-BUY-103",
    network: "TRC20",
    amountUsdt: "1000.000000",
    minUsdt: "200.000000",
    maxUsdt: "2500.000000",
    generatedBy: "Company Auto-Generator",
  },
];

export async function GET() {
  return NextResponse.json({
    offers: INITIAL_OFFERS,
    orders: [] as UserBuyOrderRecord[],
  });
}