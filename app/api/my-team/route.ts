import { NextResponse } from "next/server";

export interface TeamLevelSummary {
  level: number;
  totalMembers: number;
  activeMembers: number;
  inactiveMembers: number;
  fixedBonusUsdt: string;
  percentageRate: string;
  totalCommissionUsdt: string;
}

export interface TeamMemberRecord {
  memberId: string;
  accountLabel: string;
  level: number;
  status: "Active" | "Inactive";
  joinedAt: string;
  orderVolumeUsdt: string;
  commissionGeneratedUsdt: string;
}

export interface CommissionReportItem {
  reportId: string;
  sourceOrderId: string;
  fromMemberId: string;
  level: number;
  bonusType: "Fixed Bonus" | "Percentage Commission";
  rateOrRule: string;
  amountUsdt: string;
  date: string;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const userId = url.searchParams.get("userId") ?? "";
  const origin = url.origin;

  const cleanCode = userId.replace(/[^A-Za-z0-9]/g, "");
  const referralCode = cleanCode ? `REF-${cleanCode}` : "REF-USER";

  const levels: TeamLevelSummary[] = [];
  const members: TeamMemberRecord[] = [];
  const commissionReports: CommissionReportItem[] = [];

  return NextResponse.json({
    referralCode,
    referralLink: `${origin}/register?ref=${referralCode}`,
    summary: {
      totalTeamMembers: 0,
      activeMembers: 0,
      inactiveMembers: 0,
      totalFixedBonusesUsdt: "0.000000",
      totalLevelCommissionsUsdt: "0.000000",
    },
    levels,
    members,
    commissionReports,
  });
}