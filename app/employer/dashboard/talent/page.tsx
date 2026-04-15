"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const DEVELOPERS = [
  { name: "0xDev_Aryan", level: 8, trust: 94, langs: ["Solidity", "React", "TypeScript"], status: "Available", bounties: 23, company_trust: 88, bio: "Full-stack Web3 developer. 3 years Solidity experience." },
  { name: "chaincode_priya", level: 7, trust: 88, langs: ["Rust", "Solidity", "Go"], status: "Available", bounties: 18, company_trust: 72, bio: "Smart contract auditor. Rust + Solidity specialist." },
  { name: "web3_rahul", level: 6, trust: 76, langs: ["TypeScript", "ethers.js", "Node"], status: "On Bounty", bounties: 14, company_trust: 65, bio: "Frontend Web3 dev. ethers.js and wagmi expert." },
  { name: "defi_sneha", level: 9, trust: 97, langs: ["Solidity", "Python", "Vyper"], status: "Available", bounties: 31, company_trust: 91, bio: "DeFi protocol engineer. Uniswap V3 contributor." },
  { name: "zkproof_dev", level: 7, trust: 82, langs: ["Circom", "snarkjs", "Rust"], status: "Available", bounties: 12, company_trust: 78, bio: "ZK circuits engineer. Specializes in Groth16 proofs." },
  { name: "nft_rohan", level: 5, trust: 68, langs: ["Solidity", "IPFS", "React"], status: "Available", bounties: 9, company_trust: 55, bio: "NFT and gaming contracts. IPFS metadata specialist." },
];

export default function TalentDiscovery() {
  const router = useRouter();
  const [employer, setEmployer] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [minLevel, setMinLevel] = useState(1);
  const [minTrust, setMinTrust] = useState(0);
  const [selected, setSelected] = useState<any>(null);
  const [hired, setHired] = useState<string[]>([]);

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

  const filtered = DEVELOPERS.filter(d => {
    const matchSearch = search === "" || d.langs.some(l => l.toLowerCase().includes(search.toLowerCase())) || d.name.toLowerCase().includes(search.toLowerCase());
    return matchSearch && d.level >= minLevel && d.trust >= minTrust;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex">
      <div className="w-[220px] bg-[#111118] border-r border-[#2a2a3a] p-6 flex flex-col gap-1 fixed h-full">
        <div className="text-xl font-black mb-6 pb-4 border-b border-[#2a2a3a]">
          Proof<span className="text-[#7c5cfc]">Stack</span>
        </div>
        {navItems.map((item, i) => (
          <div key={i} onClick={() => router.push(item.href)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all ${
              item.href === "/employer/dashboard/talent" ? "bg-[#00e5c0]/20 text-[#00e5c0]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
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
        <div className="mb-8">
          <h1 className="text-2xl font-black tracking-tight">
            AI Talent <span className="text-[#00e5c0]">Discovery</span>
          </h1>
          <p className="text-[#6b6b80] text-sm mt-1">Filter by trust score, level and tech stack</p>
        </div>

        {/* AI Suggestion Banner */}
        <div className="bg-[#7c5cfc]/10 border border-[#7c5cfc]/30 rounded-2xl p-4 mb-6 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#7c5cfc]/20 flex items-center justify-center text-lg flex-shrink-0">◈</div>
          <div>
            <div className="text-sm font-bold text-white">AI Suggestion for {employer?.company}</div>
            <div className="text-xs text-[#6b6b80]">
              We found <span className="text-[#7c5cfc] font-bold">{DEVELOPERS.filter(d => d.trust >= 80 && d.level >= 6).length} developers</span> with 80+ trust score and Level 6+ matching your tech stack
            </div>
          </div>
          <button onClick={() => { setMinLevel(6); setMinTrust(80); }}
            className="ml-auto bg-[#7c5cfc] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#6a4de0] transition-all flex-shrink-0">
            Apply Filter →
          </button>
        </div>

        {/* Filters */}
        <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4 mb-6">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Search Tech Stack</label>
              <input type="text" placeholder="e.g. Solidity, React..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">
                Min Level: <span className="text-[#00e5c0]">{minLevel}</span>
              </label>
              <input type="range" min={1} max={10} value={minLevel}
                onChange={(e) => setMinLevel(Number(e.target.value))} className="w-full mt-1" />
            </div>
            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">
                Min Trust Score: <span className="text-[#00e5c0]">{minTrust}</span>
              </label>
              <input type="range" min={0} max={100} step={5} value={minTrust}
                onChange={(e) => setMinTrust(Number(e.target.value))} className="w-full mt-1" />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-3">
          {filtered.length} Developers Found
        </div>
        <div className="flex flex-col gap-3">
          {filtered.map((dev, i) => (
            <div key={i}
              className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4 hover:border-[#00e5c0]/50 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7c5cfc] to-[#00e5c0] flex items-center justify-center text-sm font-black flex-shrink-0">
                    {dev.name[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold mb-0.5">{dev.name}</div>
                    <div className="text-xs text-[#6b6b80] mb-2">{dev.bio}</div>
                    <div className="flex gap-1.5">
                      {dev.langs.map((l, j) => (
                        <span key={j} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#1a1a24] text-[#6b6b80]">{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-lg font-black text-[#7c5cfc]">Lv.{dev.level}</div>
                    <div className="text-[10px] text-[#6b6b80]">Level</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-black text-[#00e5c0]">{dev.trust}</div>
                    <div className="text-[10px] text-[#6b6b80]">Trust</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-black text-white">{dev.bounties}</div>
                    <div className="text-[10px] text-[#6b6b80]">Bounties</div>
                  </div>
                  <div className={`text-xs font-bold px-3 py-1.5 rounded-lg ${
                    dev.status === "Available" ? "bg-[#00e5c0]/10 text-[#00e5c0]" : "bg-[#f5a623]/10 text-[#f5a623]"
                  }`}>
                    {dev.status}
                  </div>
                  {hired.includes(dev.name) ? (
                    <span className="text-xs font-bold bg-[#7c5cfc]/10 text-[#7c5cfc] px-4 py-2 rounded-xl">Hired ✓</span>
                  ) : (
                    <button onClick={() => setHired([...hired, dev.name])}
                      className="text-xs font-bold bg-[#00e5c0] hover:bg-[#00c9a8] text-black px-4 py-2 rounded-xl transition-all">
                      Hire →
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-[#6b6b80]">
              <div className="text-3xl mb-3">◇</div>
              <div className="font-semibold">No developers match your filters</div>
              <div className="text-sm mt-1">Try lowering the minimum level or trust score</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}