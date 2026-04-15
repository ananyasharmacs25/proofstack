"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const TRUST_DATA = [
  {
    company: "Google",
    logo: "G",
    color: "#4285f4",
    points: 88,
    bounties: 6,
    tier: "GOLD",
    lastWork: "2 days ago",
    history: [
      { title: "Solidity escrow contract", reward: 220, status: "completed", date: "2 days ago" },
      { title: "Smart contract audit", reward: 180, status: "completed", date: "1 week ago" },
      { title: "Gas optimization task", reward: 150, status: "completed", date: "2 weeks ago" },
    ]
  },
  {
    company: "Chainlink",
    logo: "⬡",
    color: "#375bd2",
    points: 55,
    bounties: 3,
    tier: "SILVER",
    lastWork: "1 week ago",
    history: [
      { title: "Oracle feed integration", reward: 320, status: "completed", date: "1 week ago" },
      { title: "Price feed testing", reward: 140, status: "completed", date: "3 weeks ago" },
      { title: "VRF implementation", reward: 280, status: "attempted", date: "1 month ago" },
    ]
  },
  {
    company: "Polygon",
    logo: "⬟",
    color: "#7c5cfc",
    points: 30,
    bounties: 2,
    tier: "BRONZE",
    lastWork: "2 weeks ago",
    history: [
      { title: "React analytics dashboard", reward: 180, status: "completed", date: "2 weeks ago" },
      { title: "NFT minting dApp", reward: 320, status: "in progress", date: "ongoing" },
    ]
  },
];

export default function TrustNetwork() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selected, setSelected] = useState<any>(TRUST_DATA[0]);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status]);

  const navItems = [
    { icon: "◈", label: "Dashboard", href: "/dashboard" },
    { icon: "◎", label: "My Identity", href: "/dashboard/identity" },
    { icon: "◆", label: "Bounties", href: "/dashboard/bounties" },
    { icon: "◉", label: "Skill Vault", href: "/dashboard/vault" },
    { icon: "◇", label: "Trust Network", href: "/dashboard/trust" },
  ];

  const tierColor = (tier: string) => {
    if (tier === "GOLD") return "#f5a623";
    if (tier === "SILVER") return "#b4b4c8";
    return "#c88250";
  };

  const totalPoints = TRUST_DATA.reduce((a, b) => a + b.points, 0);
  const totalBounties = TRUST_DATA.reduce((a, b) => a + b.bounties, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex">
      {/* Sidebar */}
      <div className="w-[220px] bg-[#111118] border-r border-[#2a2a3a] p-6 flex flex-col gap-1 fixed h-full">
        <div className="text-xl font-black mb-6 pb-4 border-b border-[#2a2a3a]">
          Proof<span className="text-[#7c5cfc]">Stack</span>
        </div>
        {navItems.map((item, i) => (
          <div key={i} onClick={() => router.push(item.href)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all ${
              item.href === "/dashboard/trust" ? "bg-[#7c5cfc]/20 text-[#7c5cfc]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
            }`}>
            {item.icon} {item.label}
          </div>
        ))}
        <div className="mt-auto pt-4 border-t border-[#2a2a3a]">
          <div className="flex items-center gap-3 px-3 py-2">
            <img src={session?.user?.image || ""} className="w-8 h-8 rounded-full" alt="avatar" />
            <div>
              <div className="text-sm font-semibold">{session?.user?.name}</div>
              <div className="text-xs text-[#6b6b80]">Builder</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="ml-[220px] flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-black tracking-tight">
            Trust <span className="text-[#7c5cfc]">Network</span>
          </h1>
          <p className="text-[#6b6b80] text-sm mt-1">Your company-specific loyalty scores — earned through work</p>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Trust Points", val: totalPoints, color: "#7c5cfc" },
            { label: "Companies Worked With", val: TRUST_DATA.length, color: "#00e5c0" },
            { label: "Total Bounties Done", val: totalBounties, color: "#f5a623" },
            { label: "Highest Tier", val: "GOLD", color: "#f5a623" },
          ].map((s, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4">
              <div className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.val}</div>
              <div className="text-xs text-[#6b6b80] font-semibold">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_1.5fr] gap-6">
          {/* Company List */}
          <div className="flex flex-col gap-3">
            <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-1">
              Companies
            </div>
            {TRUST_DATA.map((company, i) => (
              <div key={i} onClick={() => setSelected(company)}
                className={`bg-[#111118] border rounded-2xl p-4 cursor-pointer transition-all ${
                  selected?.company === company.company
                    ? "border-[#7c5cfc] bg-[#7c5cfc]/5"
                    : "border-[#2a2a3a] hover:border-[#7c5cfc]/50"
                }`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-black flex-shrink-0"
                    style={{ background: `${company.color}20`, color: company.color }}>
                    {company.logo}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{company.company}</span>
                      <span className="text-xs font-black px-2 py-0.5 rounded-lg"
                        style={{ background: `${tierColor(company.tier)}20`, color: tierColor(company.tier) }}>
                        {company.tier}
                      </span>
                    </div>
                    <div className="text-xs text-[#6b6b80] mt-0.5">{company.bounties} bounties · Last: {company.lastWork}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#6b6b80]">Trust Points</span>
                  <span className="font-black" style={{ color: tierColor(company.tier) }}>{company.points} / 100</span>
                </div>
                <div className="h-1.5 bg-[#1a1a24] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all"
                    style={{
                      width: `${company.points}%`,
                      background: `linear-gradient(90deg, ${company.color}, ${tierColor(company.tier)})`
                    }} />
                </div>
              </div>
            ))}

            {/* Empty state */}
            <div className="bg-[#111118] border border-dashed border-[#2a2a3a] rounded-2xl p-4 text-center">
              <div className="text-2xl mb-2">◇</div>
              <div className="text-xs text-[#6b6b80]">Complete more bounties to add companies</div>
            </div>
          </div>

          {/* Company Detail */}
          {selected && (
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black"
                  style={{ background: `${selected.color}20`, color: selected.color }}>
                  {selected.logo}
                </div>
                <div>
                  <h2 className="text-xl font-black">{selected.company}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-black px-2 py-0.5 rounded-lg"
                      style={{ background: `${tierColor(selected.tier)}20`, color: tierColor(selected.tier) }}>
                      {selected.tier} TIER
                    </span>
                    <span className="text-xs text-[#6b6b80]">{selected.points} trust points</span>
                  </div>
                </div>
              </div>

              {/* Trust progress */}
              <div className="bg-[#1a1a24] rounded-xl p-4 mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#6b6b80]">Progress to next tier</span>
                  <span className="font-bold" style={{ color: tierColor(selected.tier) }}>
                    {selected.tier === "GOLD" ? "Max tier reached!" :
                     selected.tier === "SILVER" ? `${100 - selected.points} pts to Gold` :
                     `${50 - selected.points} pts to Silver`}
                  </span>
                </div>
                <div className="h-2 bg-[#0a0a0f] rounded-full overflow-hidden">
                  <div className="h-full rounded-full"
                    style={{
                      width: `${selected.points}%`,
                      background: `linear-gradient(90deg, ${selected.color}, ${tierColor(selected.tier)})`
                    }} />
                </div>
              </div>

              {/* Bounty History */}
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-3">
                Bounty History
              </div>
              <div className="flex flex-col gap-2">
                {selected.history.map((h: any, i: number) => (
                  <div key={i} className="flex items-center justify-between bg-[#1a1a24] rounded-xl px-4 py-3">
                    <div>
                      <div className="text-sm font-semibold">{h.title}</div>
                      <div className="text-xs text-[#6b6b80] mt-0.5">{h.date}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-[#00e5c0]">${h.reward}</span>
                      <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                        h.status === "completed" ? "bg-[#00e5c0]/10 text-[#00e5c0]" :
                        h.status === "attempted" ? "bg-[#f5a623]/10 text-[#f5a623]" :
                        "bg-[#7c5cfc]/10 text-[#7c5cfc]"
                      }`}>
                        {h.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Proof of Rejection note */}
              {selected.history.some((h: any) => h.status === "attempted") && (
                <div className="mt-4 bg-[#f5a623]/5 border border-[#f5a623]/20 rounded-xl p-3">
                  <div className="text-xs text-[#f5a623] font-bold mb-1">◆ Proof of Rejection</div>
                  <div className="text-xs text-[#6b6b80]">
                    Attempted bounties are recorded on-chain. This honest record builds more trust than a perfect resume.
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}