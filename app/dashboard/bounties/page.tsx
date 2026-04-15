"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const BOUNTIES = [
  { id: 1, company: "Google", title: "Build a Solidity escrow contract with unit tests", tags: ["Solidity", "Hardhat", "ERC-20"], reward: 220, currency: "USDT", minLevel: 3, gated: false, description: "Build a fully functional escrow smart contract with complete Hardhat test suite. Must include deposit, release, and refund functions." },
  { id: 2, company: "Chainlink", title: "Optimize gas usage in oracle feed aggregator", tags: ["Gas Opt", "Yul", "Foundry"], reward: 850, currency: "USDT", minLevel: 6, gated: true, description: "Reduce gas consumption by minimum 30% in the existing oracle aggregator contract. Use Yul inline assembly where needed." },
  { id: 3, company: "Polygon", title: "React dashboard for live on-chain analytics", tags: ["React", "ethers.js", "Tailwind"], reward: 180, currency: "USDT", minLevel: 2, gated: false, description: "Build a real-time dashboard that reads on-chain data from Polygon Amoy and displays live stats with charts." },
  { id: 4, company: "Google", title: "ZK-proof based identity verification module", tags: ["Circom", "snarkjs", "ZK"], reward: 1400, currency: "USDT", minLevel: 7, gated: true, description: "Implement a zero-knowledge proof circuit for verifying developer identity without revealing personal information." },
  { id: 5, company: "Polygon", title: "ERC-721 NFT minting dApp with IPFS metadata", tags: ["Solidity", "IPFS", "React"], reward: 320, currency: "USDT", minLevel: 3, gated: false, description: "Build a complete NFT minting dApp. Smart contract on Polygon Amoy, metadata stored on IPFS via Pinata." },
  { id: 6, company: "Chainlink", title: "Price feed integration for DeFi lending protocol", tags: ["Chainlink", "Solidity", "DeFi"], reward: 600, currency: "USDT", minLevel: 5, gated: true, description: "Integrate Chainlink price feeds into an existing DeFi lending protocol to enable dynamic interest rates." },
];

export default function Bounties() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "open" | "gated">("all");
  const [selected, setSelected] = useState<any>(null);
  const [claimed, setClaimed] = useState<number[]>([]);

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

  const filtered = BOUNTIES.filter(b => {
    if (filter === "open") return !b.gated;
    if (filter === "gated") return b.gated;
    return true;
  });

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
              item.href === "/dashboard/bounties" ? "bg-[#7c5cfc]/20 text-[#7c5cfc]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              Active <span className="text-[#7c5cfc]">Bounties</span>
            </h1>
            <p className="text-[#6b6b80] text-sm mt-1">Solve tasks, earn USDT, build trust</p>
          </div>
          {/* Filters */}
          <div className="flex gap-2">
            {(["all", "open", "gated"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all capitalize ${
                  filter === f ? "bg-[#7c5cfc] text-white" : "bg-[#111118] text-[#6b6b80] border border-[#2a2a3a] hover:text-white"
                }`}>
                {f === "all" ? "All Bounties" : f === "open" ? "Open" : "🔒 Gated"}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Available", val: `$${BOUNTIES.reduce((a, b) => a + b.reward, 0).toLocaleString()}`, color: "#00e5c0" },
            { label: "Open Bounties", val: BOUNTIES.filter(b => !b.gated).length, color: "#7c5cfc" },
            { label: "Gated Bounties", val: BOUNTIES.filter(b => b.gated).length, color: "#f5a623" },
          ].map((s, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4">
              <div className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.val}</div>
              <div className="text-xs text-[#6b6b80] font-semibold">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Bounty Grid */}
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((b) => (
            <div key={b.id}
              onClick={() => setSelected(b)}
              className={`rounded-2xl p-5 border cursor-pointer transition-all hover:-translate-y-1 ${
                b.gated ? "bg-[#f5a623]/5 border-[#f5a623]/30 hover:border-[#f5a623]" : "bg-[#111118] border-[#2a2a3a] hover:border-[#7c5cfc]"
              } ${claimed.includes(b.id) ? "opacity-60" : ""}`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-xs text-[#6b6b80] font-bold mb-1">{b.company.toUpperCase()} · {b.gated ? "GATED" : "OPEN"}</div>
                  <div className="font-bold text-sm leading-snug">{b.title}</div>
                </div>
                {claimed.includes(b.id) && (
                  <span className="text-xs font-bold bg-[#00e5c0]/10 text-[#00e5c0] px-2 py-1 rounded-lg">Claimed</span>
                )}
              </div>
              <div className="flex gap-1.5 flex-wrap mb-4">
                {b.tags.map((t, j) => (
                  <span key={j} className="text-[10px] font-semibold px-2 py-1 rounded-md bg-[#1a1a24] text-[#6b6b80]">{t}</span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xl font-black ${b.gated ? "text-[#f5a623]" : "text-[#00e5c0]"}`}>
                  ${b.reward} <span className="text-xs text-[#6b6b80] font-semibold">{b.currency}</span>
                </span>
                <span className={`text-xs font-bold ${b.gated ? "text-[#f5a623]" : "text-[#6b6b80]"}`}>
                  {b.gated ? `🔒 Lv. ${b.minLevel}+` : `Lv. ${b.minLevel}+`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-8"
          onClick={() => setSelected(null)}>
          <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-8 max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}>
            <div className="text-xs text-[#6b6b80] font-bold mb-2">{selected.company.toUpperCase()} · {selected.gated ? "GATED" : "OPEN"}</div>
            <h2 className="text-xl font-black mb-4">{selected.title}</h2>
            <p className="text-[#6b6b80] text-sm mb-4 leading-relaxed">{selected.description}</p>
            <div className="flex gap-2 mb-6">
              {selected.tags.map((t: string, i: number) => (
                <span key={i} className="text-xs font-semibold px-2 py-1 rounded-md bg-[#1a1a24] text-[#6b6b80]">{t}</span>
              ))}
            </div>
            <div className="flex items-center justify-between mb-6">
              <span className={`text-2xl font-black ${selected.gated ? "text-[#f5a623]" : "text-[#00e5c0]"}`}>
                ${selected.reward} USDT
              </span>
              <span className="text-sm text-[#6b6b80]">Min Level: {selected.minLevel}</span>
            </div>
            <div className="flex gap-3">
              {claimed.includes(selected.id) ? (
                <button className="flex-1 bg-[#1a1a24] text-[#6b6b80] font-bold py-3 rounded-xl">
                  Already Claimed
                </button>
              ) : (
                <button
                  onClick={() => { setClaimed([...claimed, selected.id]); setSelected(null); }}
                  className={`flex-1 font-black py-3 rounded-xl transition-all ${
                    selected.gated ? "bg-[#f5a623] hover:bg-[#e09520] text-black" : "bg-[#7c5cfc] hover:bg-[#6a4de0] text-white"
                  }`}>
                  Claim Bounty →
                </button>
              )}
              <button onClick={() => setSelected(null)}
                className="px-6 bg-[#1a1a24] text-[#6b6b80] font-bold py-3 rounded-xl hover:text-white transition-all">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}