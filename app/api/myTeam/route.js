import { NextResponse } from "next/server";

export async function GET(req) {
  const url = new URL(req.url);
  const userId = url.searchParams.get("userId") ?? "";
  const origin = url.origin;

  const cleanCode = userId.replace(/[^A-Za-z0-9]/g, "");
  const referralCode = cleanCode ? `REF-${cleanCode}` : "REF-1042";

  const levels = [
    {
      level: 1,
      totalMembers: 4,
      activeMembers: 3,
      inactiveMembers: 1,
      fixedBonusUsdt: "20.000000",
      percentageRate: "5.00%",
      totalCommissionUsdt: "110.250000",
    },
    {
      level: 2,
      totalMembers: 3,
      activeMembers: 2,
      inactiveMembers: 1,
      fixedBonusUsdt: "10.000000",
      percentageRate: "2.50%",
      totalCommissionUsdt: "50.000000",
    },
    {
      level: 3,
      totalMembers: 2,
      activeMembers: 1,
      inactiveMembers: 1,
      fixedBonusUsdt: "5.000000",
      percentageRate: "1.00%",
      totalCommissionUsdt: "25.000000",
    },
  ];

  const members = [
    {
      memberId: "MBR-201",
      accountLabel: "Trader #201",
      level: 1,
      status: "Active",
      joinedAt: "2026-03-10",
      commissionGeneratedUsdt: "45.000000",
    },
    {
      memberId: "MBR-202",
      accountLabel: "Trader #202",
      level: 1,
      status: "Active",
      joinedAt: "2026-03-12",
      commissionGeneratedUsdt: "65.250000",
    },
    {
      memberId: "MBR-203",
      accountLabel: "Trader #203",
      level: 1,
      status: "Inactive",
      joinedAt: "2026-03-14",
      commissionGeneratedUsdt: "0.000000",
    },
    {
      memberId: "MBR-301",
      accountLabel: "Trader #301",
      level: 2,
      status: "Active",
      joinedAt: "2026-03-16",
      commissionGeneratedUsdt: "50.000000",
    },
  ];

  const commissionReports = [
    {
      reportId: "COM-5001",
      bonusType: "Fixed Referral Bonus",
      level: 1,
      fromMemberId: "MBR-201",
      sourceOrderId: "BUY-782341",
      rateOrRule: "Fixed $5 / Direct",
      amountUsdt: "5.000000",
      date: "2026-03-10 15:20",
    },
    {
      reportId: "COM-5002",
      bonusType: "Multi-Level Trade Commission",
      level: 1,
      fromMemberId: "MBR-202",
      sourceOrderId: "BUY-782341",
      rateOrRule: "5.00% Level 1",
      amountUsdt: "65.250000",
      date: "2026-03-18 16:15",
    },
    {
      reportId: "COM-5003",
      bonusType: "Multi-Level Trade Commission",
      level: 2,
      fromMemberId: "MBR-301",
      sourceOrderId: "SELL-409120",
      rateOrRule: "2.50% Level 2",
      amountUsdt: "50.000000",
      date: "2026-03-19 14:25",
    },
  ];

  return NextResponse.json({
    referralCode,
    referralLink: `${origin}/register?ref=${referralCode}`,
    summary: {
      totalTeamMembers: 9,
      activeMembers: 6,
      inactiveMembers: 3,
      totalFixedBonusesUsdt: "35.000000",
      totalLevelCommissionsUsdt: "150.250000",
    },
    levels,
    members,
    commissionReports,
  });
}import { NextResponse } from "next/server";

export async function GET(req) {
  const url = new URL(req.url);
  const userId = url.searchParams.get("userId") ?? "";
  const origin = url.origin;

  const cleanCode = userId.replace(/[^A-Za-z0-9]/g, "");
  const referralCode = cleanCode ? `REF-${cleanCode}` : "REF-1042";

  const levels = [
    {
      level: 1,
      totalMembers: 4,
      activeMembers: 3,
      inactiveMembers: 1,
      fixedBonusUsdt: "20.000000",
      percentageRate: "5.00%",
      totalCommissionUsdt: "110.250000",
    },
    {
      level: 2,
      totalMembers: 3,
      activeMembers: 2,
      inactiveMembers: 1,
      fixedBonusUsdt: "10.000000",
      percentageRate: "2.50%",
      totalCommissionUsdt: "50.000000",
    },
    {
      level: 3,
      totalMembers: 2,
      activeMembers: 1,
      inactiveMembers: 1,
      fixedBonusUsdt: "5.000000",
      percentageRate: "1.00%",
      totalCommissionUsdt: "25.000000",
    },
  ];

  const members = [
    {
      memberId: "MBR-201",
      accountLabel: "Trader #201",
      level: 1,
      status: "Active",
      joinedAt: "2026-03-10",
      commissionGeneratedUsdt: "45.000000",
    },
    {
      memberId: "MBR-202",
      accountLabel: "Trader #202",
      level: 1,
      status: "Active",
      joinedAt: "2026-03-12",
      commissionGeneratedUsdt: "65.250000",
    },
    {
      memberId: "MBR-203",
      accountLabel: "Trader #203",
      level: 1,
      status: "Inactive",
      joinedAt: "2026-03-14",
      commissionGeneratedUsdt: "0.000000",
    },
    {
      memberId: "MBR-301",
      accountLabel: "Trader #301",
      level: 2,
      status: "Active",
      joinedAt: "2026-03-16",
      commissionGeneratedUsdt: "50.000000",
    },
  ];

  const commissionReports = [
    {
      reportId: "COM-5001",
      bonusType: "Fixed Referral Bonus",
      level: 1,
      fromMemberId: "MBR-201",
      sourceOrderId: "BUY-782341",
      rateOrRule: "Fixed $5 / Direct",
      amountUsdt: "5.000000",
      date: "2026-03-10 15:20",
    },
    {
      reportId: "COM-5002",
      bonusType: "Multi-Level Trade Commission",
      level: 1,
      fromMemberId: "MBR-202",
      sourceOrderId: "BUY-782341",
      rateOrRule: "5.00% Level 1",
      amountUsdt: "65.250000",
      date: "2026-03-18 16:15",
    },
    {
      reportId: "COM-5003",
      bonusType: "Multi-Level Trade Commission",
      level: 2,
      fromMemberId: "MBR-301",
      sourceOrderId: "SELL-409120",
      rateOrRule: "2.50% Level 2",
      amountUsdt: "50.000000",
      date: "2026-03-19 14:25",
    },
  ];

  return NextResponse.json({
    referralCode,
    referralLink: `${origin}/register?ref=${referralCode}`,
    summary: {
      totalTeamMembers: 9,
      activeMembers: 6,
      inactiveMembers: 3,
      totalFixedBonusesUsdt: "35.000000",
      totalLevelCommissionsUsdt: "150.250000",
    },
    levels,
    members,
    commissionReports,
  });
}j