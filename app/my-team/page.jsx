"use client";

import { useEffect, useMemo, useState } from "react";
import { BottomNav } from "@/components/BottomNav";

interface TeamLevelSummary {
  level: number;
  totalMembers: number;
  activeMembers: number;
  inactiveMembers: number;
  fixedBonusUsdt: string;
  percentageRate: string;
  totalCommissionUsdt: string;
}

interface TeamMemberRecord {
  memberId: string;
  accountLabel: string;
  level: number;
  status: "Active" | "Inactive";
  joinedAt: string;
  orderVolumeUsdt: string;
  commissionGeneratedUsdt: string;
}

interface CommissionReportItem {
  reportId: string;
  sourceOrderId: string;
  fromMemberId: string;
  level: number;
  bonusType: "Fixed Bonus" | "Percentage Commission";
  rateOrRule: string;
  amountUsdt: string;
  date: string;
}

interface MyTeamPayload {
  referralCode: string;
  referralLink: string;
  summary: {
    totalTeamMembers: number;
    activeMembers: number;
    inactiveMembers: number;
    totalFixedBonusesUsdt: string;
    totalLevelCommissionsUsdt: string;
  };
  levels: TeamLevelSummary[];
  members: TeamMemberRecord[];
  commissionReports: CommissionReportItem[];
}

export default function MyTeamPage() {
  const [loading, setLoading] = useState(true);
  const [copiedType, setCopiedType] = useState<"link" | "code" | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<number | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "Active" | "Inactive">("ALL");
  const [activeTab, setActiveTab] = useState<"LEVELS" | "MEMBERS" | "REPORTS">("LEVELS");

  const [data, setData] = useState<MyTeamPayload>({
    referralCode: "",
    referralLink: "",
    summary: {
      totalTeamMembers: 0,
      activeMembers: 0,
      inactiveMembers: 0,
      totalFixedBonusesUsdt: "0.000000",
      totalLevelCommissionsUsdt: "0.000000",
    },
    levels: [],
    members: [],
    commissionReports: [],
  });

  useEffect(() => {
    let active = true;
    fetch("/api/my-team")
      .then((res) => res.json())
      .then((json: MyTeamPayload) => {
        if (active) setData(json);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleCopy(text: string, type: "link" | "code") {
    if (!text) return;
    navigator.clipboard?.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 1600);
  }

  const availableLevels = useMemo(() => {
    const set = new Set<number>();
    data.levels.forEach((l) => set.add(l.level));
    data.members.forEach((m) => set.add(m.level));
    return Array.from(set).sort((a, b) => a - b);
  }, [data.levels, data.members]);

  const filteredMembers = useMemo(() => {
    return data.members.filter((m) => {
      const levelOk = selectedLevel === "ALL" ? true : m.level === selectedLevel;
      const statusOk = statusFilter === "ALL" ? true : m.status === statusFilter;
      return levelOk && statusOk;
    });
  }, [data.members, selectedLevel, statusFilter]);

  const filteredReports = useMemo(() => {
    return data.commissionReports.filter((r) =>
      selectedLevel === "ALL" ? true : r.level === selectedLevel
    );
  }, [data.commissionReports, selectedLevel]);

  return (
    <div className="min-h-screen bg-[#111014] text-[#f5f2eb] pb-24">
      <div className="mx-auto max-w-md md:max-w-3xl px-4 pt-3 space-y-4">
        {/* Top Header */}
        <header className="flex items-center justify-between py-2">
          <div>
            <h1 className="text-lg font-bold text-[#f5f2eb]">MY TEAM</h1>
            <p className="text-xs text-[#9d98aa]">
              Unlimited Referral Levels • Fixed & Percentage Bonuses
            </p>
          </div>
          <span className="rounded-xl border border-[#e5b24c]/40 bg-[#e5b24c]/10 px-2.5 py-1 text-xs font-semibold text-[#e5b24c]">
            Unlimited Levels
          </span>
        </header>

        {/* Unique Referral Link & Code Card */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] text-[#9d98aa]">Unique Referral Code</p>
              <p className="font-mono text-sm font-bold text-[#e5b24c]">
                {loading ? "—" : data.referralCode || "—"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(data.referralCode, "code")}
              className="rounded-xl border border-[#2c2a35] bg-[#211f26] px-3 py-1.5 text-xs font-semibold text-[#f5f2eb] hover:border-[#e5b24c]"
            >
              {copiedType === "code" ? "Code Copied" : "Copy Code"}
            </button>
          </div>

          <div className="rounded-xl border border-[#2c2a35] bg-[#111014] p-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] text-[#9d98aa]">Unique Referral Link</p>
              <p className="font-mono text-xs text-[#f5f2eb] truncate">
                {loading ? "Loading..." : data.referralLink || "—"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(data.referralLink, "link")}
              className="rounded-xl bg-[#e5b24c] px-3.5 py-2 text-xs font-bold text-[#141216] hover:bg-[#f0c265] shrink-0"
            >
              {copiedType === "link" ? "Copied" : "Copy Link"}
            </button>
          </div>
        </section>

        {/* Team Members, Active/Inactive & Bonus/Commission Summary */}
        <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-4">
          <div className="grid grid-cols-3 divide-x divide-[#2c2a35] text-center border-b border-[#2c2a35] pb-3.5">
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Team Members</p>
              <p className="mt-1 text-base font-bold text-[#f5f2eb]">
                {loading ? "—" : data.summary.totalTeamMembers}
              </p>
            </div>
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Active Members</p>
              <p className="mt-1 text-base font-bold text-emerald-400">
                {loading ? "—" : data.summary.activeMembers}
              </p>
            </div>
            <div className="px-2">
              <p className="text-[11px] text-[#9d98aa]">Inactive Members</p>
              <p className="mt-1 text-base font-bold text-[#9d98aa]">
                {loading ? "—" : data.summary.inactiveMembers}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
              <p className="text-[11px] text-[#9d98aa]">Fixed Referral Bonuses</p>
              <p className="mt-1 text-sm font-bold text-[#e5b24c]">
                {loading ? "—" : `${data.summary.totalFixedBonusesUsdt} USDT`}
              </p>
            </div>
            <div className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3">
              <p className="text-[11px] text-[#9d98aa]">
                Multi-Level Commissions
              </p>
              <p className="mt-1 text-sm font-bold text-[#e5b24c]">
                {loading ? "—" : `${data.summary.totalLevelCommissionsUsdt} USDT`}
              </p>
            </div>
          </div>
        </section>

        {/* Report Section Tabs */}
        <section className="grid grid-cols-3 gap-2 rounded-2xl border border-[#2c2a35] bg-[#18171c] p-1.5">
          {(
            [
              { key: "LEVELS", label: "Level-Wise" },
              { key: "MEMBERS", label: "Team Members" },
              { key: "REPORTS", label: "Commission Report" },
            ] as const
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key)}
              className={`rounded-xl py-2 text-xs font-bold transition ${
                activeTab === t.key
                  ? "bg-[#e5b24c] text-[#141216]"
                  : "text-[#9d98aa] hover:text-[#f5f2eb]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </section>

        {/* Level & Active/Inactive Filter Bar (for Members & Reports) */}
        {activeTab !== "LEVELS" && (
          <section className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#2c2a35] bg-[#18171c] p-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedLevel("ALL")}
                className={`rounded-lg px-2.5 py-1 font-semibold ${
                  selectedLevel === "ALL"
                    ? "bg-[#e5b24c] text-[#141216]"
                    : "bg-[#211f26] text-[#9d98aa]"
                }`}
              >
                All Levels
              </button>
              {availableLevels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-lg px-2.5 py-1 font-semibold ${
                    selectedLevel === lvl
                      ? "bg-[#e5b24c] text-[#141216]"
                      : "bg-[#211f26] text-[#9d98aa]"
                  }`}
                >
                  Level {lvl}
                </button>
              ))}
            </div>

            {activeTab === "MEMBERS" && (
              <div className="flex items-center gap-1.5">
                {(["ALL", "Active", "Inactive"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-lg px-2.5 py-1 font-semibold ${
                      statusFilter === st
                        ? "bg-[#e5b24c] text-[#141216]"
                        : "bg-[#211f26] text-[#9d98aa]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 1: UNLIMITED LEVEL-WISE BREAKDOWN */}
        {activeTab === "LEVELS" && (
          <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#f5f2eb]">
                Level-Wise Team & Commission Summary
              </h2>
              <span className="text-[11px] text-[#9d98aa]">Unlimited Depth</span>
            </div>

            {loading ? (
              <p className="py-6 text-center text-xs text-[#9d98aa]">
                Loading referral levels...
              </p>
            ) : data.levels.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#9d98aa]">
                No referral levels recorded yet. Share your unique referral link to build Level 1, Level 2, Level 3 and beyond.
              </p>
            ) : (
              <div className="space-y-2.5">
                {data.levels.map((lvl) => (
                  <div
                    key={lvl.level}
                    className="rounded-xl border border-[#2c2a35] bg-[#211f26] p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#e5b24c]">
                        Level {lvl.level}
                      </span>
                      <span className="text-[11px] text-[#9d98aa]">
                        Total: {lvl.totalMembers} • Active: {lvl.activeMembers} • Inactive: {lvl.inactiveMembers}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[#2c2a35]">
                      <div>
                        <span className="text-[#9d98aa]">Fixed Bonus</span>
                        <p className="font-semibold text-[#f5f2eb]">
                          {lvl.fixedBonusUsdt} USDT
                        </p>
                      </div>
                      <div>
                        <span className="text-[#9d98aa]">Rate (%)</span>
                        <p className="font-semibold text-[#f5f2eb]">
                          {lvl.percentageRate}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-[#9d98aa]">Earned</span>
                        <p className="font-bold text-[#e5b24c]">
                          {lvl.totalCommissionUsdt} USDT
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: TEAM MEMBERS (ACTIVE & INACTIVE) */}
        {activeTab === "MEMBERS" && (
          <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
            <h2 className="text-sm font-bold text-[#f5f2eb]">
              Team Members ({filteredMembers.length})
            </h2>

            {filteredMembers.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#9d98aa]">
                No team members found for this filter.
              </p>
            ) : (
              <div className="divide-y divide-[#2c2a35]">
                {filteredMembers.map((member) => (
                  <div
                    key={member.memberId}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#f5f2eb]">
                          {member.accountLabel}
                        </span>
                        <span className="rounded bg-[#211f26] px-1.5 py-0.5 text-[10px] font-semibold text-[#e5b24c]">
                          Level {member.level}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#9d98aa]">
                        ID: {member.memberId} • Joined: {member.joinedAt}
                      </p>
                    </div>

                    <div className="text-right">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          member.status === "Active"
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "bg-[#211f26] text-[#9d98aa]"
                        }`}
                      >
                        {member.status}
                      </span>
                      <p className="mt-1 text-[11px] font-semibold text-[#e5b24c]">
                        +{member.commissionGeneratedUsdt} USDT
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: COMPLETE COMMISSION REPORTS */}
        {activeTab === "REPORTS" && (
          <section className="rounded-2xl border border-[#2c2a35] bg-[#18171c] p-4 space-y-3">
            <h2 className="text-sm font-bold text-[#f5f2eb]">
              Team & Commission Reports
            </h2>

            {filteredReports.length === 0 ? (
              <p className="py-6 text-center text-xs text-[#9d98aa]">
                No referral bonus or multi-level commission entries yet.
              </p>
            ) : (
              <div className="divide-y divide-[#2c2a35]">
                {filteredReports.map((rep) => (
                  <div
                    key={rep.reportId}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#f5f2eb]">
                          {rep.bonusType}
                        </span>
                        <span className="rounded bg-[#211f26] px-1.5 py-0.5 text-[10px] font-semibold text-[#e5b24c]">
                          Level {rep.level}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#9d98aa]">
                        Member: {rep.fromMemberId} • Order: {rep.sourceOrderId} ({rep.rateOrRule})
                      </p>
                      <p className="text-[10px] text-[#9d98aa]">{rep.date}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-[#e5b24c]">
                        +{rep.amountUsdt} USDT
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
