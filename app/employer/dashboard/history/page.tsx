"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const HISTORY = [
  { id: 1, dev: "0xDev_Aryan", title: "Solidity escrow contract", reward: 220, status: "completed", date: "2 days ago", tags: ["Solidity", "Hardhat"], rating: 5 },
  { id: 2, dev: "chaincode_priya", title: "Smart contract audit", reward: 180, status: "completed", date: "1 week ago", tags: ["Solidity", "Audit"], rating: 5 },
  { id: 3, dev: "web3_rahul", title: "React analytics dashboard", reward: 180, status: "completed", date: "2 weeks ago", tags: ["React", "ethers.js"], rating: 4 },
  { id: 4, dev: "zkproof_dev", title: "ZK identity module", reward: 1400, status: "attempted", date: "3 weeks ago", tags: ["Circom", "ZK"], rating: null },
  { id: 5, dev: "defi_sneha", title: "DeFi lending protocol", reward: 600, status: "completed", date: "1 month ago", tags: ["Solidity", "DeFi"], rating: 5 },
  { id: 6, dev: "nft_rohan", title: "NFT minting dApp", reward: 320, status: "in progress", date: "ongoing", tags: ["Solidity", "IPFS"], rating: null },
];

export default function SolverHistory() {
  const router = useRouter();
  const [employer, setEmployer] = useState<any>(null);
  const [filter, setFilter] = useState<"all" | "completed" | "attempted" | "in progress">("all");
  const [rehired, setRehired] = useState<number[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("employer");
    if (!data) { router.push("/employer"); return; }
    setEmployer(JSON.parse(data));
  }, []);

  const navItems = [
    { icon: "◈", label: "Overview", href: "/employer/dashboard" },
    { icon: "◆", label: "Post Bounty", href: "/employer/dashboard/post" },
    { icon: "◉", label: "Talent Discovery", href: "/employer/dashboard/talent" },
    { icon: "◇", label: "Solver History", href: "/employer/dashboard/history" },
    { icon: "◎", label: "Settings", href: "/employer/dashboard/settings" },
  ];

  const filtered = HISTORY.filter(h => filter === "all" || h.status === filter);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex">
      <div className="w-[220px] bg-[#111118] border-r border-[#2a2a3a] p-6 flex flex-col gap-1 fixed h-full">
        <div className="text-xl font-black mb-6 pb-4 border-b border-[#2a2a3a]">
          Proof<span className="text-[#7c5cfc]">Stack</span>
        </div>
        {navItems.map((item, i) => (
          <div key={i} onClick={() => router.push(item.href)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all ${
              item.href === "/employer/dashboard/history" ? "bg-[#00e5c0]/20 text-[#00e5c0]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
            }`}>
            {item.icon} {item.label}
          </div>
        ))}
        <div className="mt-auto pt-4 border-t border-[#2a2a3a]">
          <div className="px-3 py-2">
            <div className="text-sm font-semibold">{employer?.company}</div>
            <div className="text-xs text-[#6b6b80]">Verified Employer</div>
          </div>
        </div>
      </div>

      <div className="ml-[220px] flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              Solver <span className="text-[#00e5c0]">History</span>
            </h1>
            <p className="text-[#6b6b80] text-sm mt-1">All bounty activity — including attempts</p>
          </div>
          <div className="flex gap-2">
            {(["all", "completed", "attempted", "in progress"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
                  filter === f ? "bg-[#00e5c0] text-black" : "bg-[#111118] text-[#6b6b80] border border-[#2a2a3a] hover:text-white"
                }`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Bounties", val: HISTORY.length, color: "#7c5cfc" },
            { label: "Completed", val: HISTORY.filter(h => h.status === "completed").length, color: "#00e5c0" },
            { label: "Attempted", val: HISTORY.filter(h => h.status === "attempted").length, color: "#f5a623" },
            { label: "Total Paid", val: `$${HISTORY.filter(h => h.status === "completed").reduce((a, b) => a + b.reward, 0)}`, color: "#00e5c0" },
          ].map((s, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4">
              <div className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.val}</div>
              <div className="text-xs text-[#6b6b80] font-semibold">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Proof of Rejection Banner */}
        <div className="bg-[#f5a623]/5 border border-[#f5a623]/20 rounded-2xl p-4 mb-6 flex items-center gap-3">
          <div className="text-xl">◆</div>
          <div>
            <div className="text-sm font-bold text-[#f5a623]">Proof of Rejection — On-Chain</div>
            <div className="text-xs text-[#6b6b80]">Attempted bounties are permanently recorded. This gives future employers honest signal, not just a highlight reel.</div>
          </div>
        </div>

        {/* History List */}
        <div className="flex flex-col gap-3">
          {filtered.map((h) => (
            <div key={h.id} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7c5cfc] to-[#00e5c0] flex items-center justify-center text-sm font-black flex-shrink-0">
                    {h.dev[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-sm mb-0.5">{h.dev}</div>
                    <div className="text-sm text-[#6b6b80] mb-2">{h.title}</div>
                    <div className="flex gap-1.5">
                      {h.tags.map((t, j) => (
                        <span key={j} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#1a1a24] text-[#6b6b80]">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-lg font-black text-[#00e5c0]">${h.reward}</div>
                    <div className="text-[10px] text-[#6b6b80]">Reward</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-[#6b6b80]">{h.date}</div>
                    {h.rating && (
                      <div className="text-yellow-400 text-sm mt-0.5">{"★".repeat(h.rating)}</div>
                    )}
                  </div>
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-lg ${
                    h.status === "completed" ? "bg-[#00e5c0]/10 text-[#00e5c0]" :
                    h.status === "attempted" ? "bg-[#f5a623]/10 text-[#f5a623]" :
                    "bg-[#7c5cfc]/10 text-[#7c5cfc]"
                  }`}>
                    {h.status}
                  </span>
                  {h.status === "completed" && (
                    rehired.includes(h.id) ? (
                      <span className="text-xs font-bold bg-[#00e5c0]/10 text-[#00e5c0] px-4 py-2 rounded-xl">Rehired ✓</span>
                    ) : (
                      <button onClick={() => setRehired([...rehired, h.id])}
                        className="text-xs font-bold bg-[#00e5c0] hover:bg-[#00c9a8] text-black px-4 py-2 rounded-xl transition-all">
                        Rehire →
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}