import { NextResponse } from "next/server";

const INITIAL_OFFERS = [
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

const INITIAL_ORDERS = [
  {
    orderId: "BUY-782341",
    offerId: "CMP-BUY-102",
    network: "TRC20",
    amountUsdt: "500.000000",
    uniqueDepositAddress: "T782341USDT9x7kP2mN4vR8qL3wZ6yB1",
    txHash: "0x9f8e7d6c5b4a3210fedcba9876543210abcdef12",
    status: "Verified & Credited",
    createdAt: "2026-03-18 16:10",
  },
];

export async function GET() {
  return NextResponse.json({
    offers: INITIAL_OFFERS,
    orders: INITIAL_ORDERS,
  });
}