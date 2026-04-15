"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EmployerDashboard() {
  const router = useRouter();
  const [employer, setEmployer] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("employer");
    if (!data) {
      router.push("/employer");
      return;
    }
    setEmployer(JSON.parse(data));
  }, []);

  if (!employer) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex">
      {/* Sidebar */}
      <div className="w-[220px] bg-[#111118] border-r border-[#2a2a3a] p-6 flex flex-col gap-1 fixed h-full">
        <div className="text-xl font-black mb-6 pb-4 border-b border-[#2a2a3a]">
          Proof<span className="text-[#7c5cfc]">Stack</span>
        </div>
        {[
          { icon: "◈", label: "Overview", href: "/employer/dashboard" },
          { icon: "◆", label: "Post Bounty", href: "/employer/dashboard/post" },
          { icon: "◉", label: "Talent Discovery", href: "/employer/dashboard/talent" },
          { icon: "◇", label: "Solver History", href: "/employer/dashboard/history" },
          { icon: "◎", label: "Settings", href: "/employer/dashboard/settings" },
        ].map((item, i) => (
        <div key={i} onClick={() => router.push(item.href)}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all ${
          item.href === "/employer/dashboard" ? "bg-[#00e5c0]/20 text-[#00e5c0]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
          }`}>
        {item.icon} {item.label}
        </div>
      ))}
        <div className="mt-auto pt-4 border-t border-[#2a2a3a]">
          <div className="px-3 py-2">
            <div className="text-sm font-semibold">{employer.company}</div>
            <div className="text-xs text-[#6b6b80]">Verified Employer</div>
          </div>
          <button
            onClick={() => { localStorage.removeItem("employer"); router.push("/"); }}
            className="w-full mt-2 text-xs text-[#6b6b80] hover:text-red-400 px-3 py-2 text-left transition-all"
          >
            Sign out →
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="ml-[220px] flex-1 p-8">
        {/* Topbar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              Welcome, <span className="text-[#00e5c0]">{employer.company}</span> 🏢
            </h1>
            <p className="text-[#6b6b80] text-sm mt-1">Talent Command Center</p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#00e5c0]/10 text-[#00e5c0] border border-[#00e5c0]/25">
              ● Verified Company
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#7c5cfc]/10 text-[#7c5cfc] border border-[#7c5cfc]/25">
              Polygon Amoy
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { icon: "◈", label: "Active Bounties", val: "3", color: "#7c5cfc" },
            { icon: "◆", label: "Total Paid Out", val: "$2,400", color: "#00e5c0" },
            { icon: "◉", label: "Developers Hired", val: "7", color: "#f5a623" },
            { icon: "◇", label: "Avg Trust Score", val: "74", color: "#00e5c0" },
          ].map((s, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4">
              <div className="w-8 h-8 rounded-lg bg-[#1a1a24] flex items-center justify-center text-sm mb-3">
                {s.icon}
              </div>
              <div className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.val}</div>
              <div className="text-xs text-[#6b6b80] font-semibold">{s.label}</div>
            </div>
          ))}
        </div>

        {/* AI Talent Discovery */}
        <div className="text-xs font-bold text-[#6b6b80] tracking-widest uppercase mb-3">
          AI Talent Discovery
        </div>
        <div className="bg-[#111118] border border-[#7c5cfc]/30 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-[#7c5cfc]/10 flex items-center justify-center text-sm">◈</div>
            <div>
              <div className="text-sm font-bold">Suggested for {employer.company}</div>
              <div className="text-xs text-[#6b6b80]">Based on your tech stack · Updated live</div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { name: "0xDev_Aryan", level: 8, trust: 94, langs: ["Solidity", "React", "TypeScript"], status: "Available" },
              { name: "chaincode_priya", level: 7, trust: 88, langs: ["Rust", "Solidity", "Go"], status: "Available" },
              { name: "web3_rahul", level: 6, trust: 76, langs: ["TypeScript", "ethers.js", "Node"], status: "On Bounty" },
            ].map((dev, i) => (
              <div key={i} className="flex items-center justify-between bg-[#1a1a24] rounded-xl p-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7c5cfc] to-[#00e5c0] flex items-center justify-center text-xs font-black">
                    {dev.name[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{dev.name}</div>
                    <div className="flex gap-1.5 mt-1">
                      {dev.langs.map((l, j) => (
                        <span key={j} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#0a0a0f] text-[#6b6b80]">{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-sm font-black text-[#7c5cfc]">Lv.{dev.level}</div>
                    <div className="text-[10px] text-[#6b6b80]">Level</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-black text-[#00e5c0]">{dev.trust}</div>
                    <div className="text-[10px] text-[#6b6b80]">Trust</div>
                  </div>
                  <div className={`text-xs font-bold px-3 py-1.5 rounded-lg ${dev.status === "Available" ? "bg-[#00e5c0]/10 text-[#00e5c0]" : "bg-[#f5a623]/10 text-[#f5a623]"}`}>
                    {dev.status}
                  </div>
                  <button className="text-xs font-bold bg-[#7c5cfc] hover:bg-[#6a4de0] text-white px-4 py-1.5 rounded-lg transition-all">
                    Hire →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Post Bounty */}
        <div className="text-xs font-bold text-[#6b6b80] tracking-widest uppercase mb-3">
          Post New Bounty
        </div>
        <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Bounty Title</label>
              <input
                type="text"
                placeholder="e.g. Build a Solidity escrow contract"
                className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#7c5cfc] transition-all placeholder:text-[#6b6b80]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Reward (USDT)</label>
              <input
                type="number"
                placeholder="e.g. 500"
                className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#7c5cfc] transition-all placeholder:text-[#6b6b80]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Min Level Required</label>
              <select className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#7c5cfc] transition-all">
                {[1,2,3,4,5,6,7,8,9,10].map(l => (
                  <option key={l} value={l}>Level {l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Bounty Type</label>
              <select className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#7c5cfc] transition-all">
                <option>Open to All</option>
                <option>Gated (Level Required)</option>
                <option>Private (Trust Score Required)</option>
              </select>
            </div>
          </div>
          <button className="bg-[#00e5c0] hover:bg-[#00c9a8] text-[#0a0a0f] font-black px-8 py-3 rounded-xl transition-all text-sm">
            Lock Reward in Escrow →
          </button>
        </div>
      </div>
    </div>
  );
}