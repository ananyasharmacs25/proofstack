"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Settings() {
  const router = useRouter();
  const [employer, setEmployer] = useState<any>(null);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    company: "",
    email: "",
    website: "",
    description: "",
    techStack: "",
    minLevel: "3",
  });

  useEffect(() => {
    const data = localStorage.getItem("employer");
    if (!data) { router.push("/employer"); return; }
    const parsed = JSON.parse(data);
    setEmployer(parsed);
    setForm(f => ({ ...f, company: parsed.company, email: parsed.email }));
  }, []);

  const navItems = [
    { icon: "◈", label: "Overview", href: "/employer/dashboard" },
    { icon: "◆", label: "Post Bounty", href: "/employer/dashboard/post" },
    { icon: "◉", label: "Talent Discovery", href: "/employer/dashboard/talent" },
    { icon: "◇", label: "Solver History", href: "/employer/dashboard/history" },
    { icon: "◎", label: "Settings", href: "/employer/dashboard/settings" },
  ];

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex">
      <div className="w-[220px] bg-[#111118] border-r border-[#2a2a3a] p-6 flex flex-col gap-1 fixed h-full">
        <div className="text-xl font-black mb-6 pb-4 border-b border-[#2a2a3a]">
          Proof<span className="text-[#7c5cfc]">Stack</span>
        </div>
        {navItems.map((item, i) => (
          <div key={i} onClick={() => router.push(item.href)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all ${
              item.href === "/employer/dashboard/settings" ? "bg-[#00e5c0]/20 text-[#00e5c0]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
            }`}>
            {item.icon} {item.label}
          </div>
        ))}
        <div className="mt-auto pt-4 border-t border-[#2a2a3a]">
          <div className="px-3 py-2">
            <div className="text-sm font-semibold">{employer?.company}</div>
            <div className="text-xs text-[#6b6b80]">Verified Employer</div>
          </div>
          <button
            onClick={() => { localStorage.removeItem("employer"); router.push("/"); }}
            className="w-full mt-2 text-xs text-[#6b6b80] hover:text-red-400 px-3 py-2 text-left transition-all">
            Sign out →
          </button>
        </div>
      </div>

      <div className="ml-[220px] flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-black tracking-tight">
            Company <span className="text-[#00e5c0]">Settings</span>
          </h1>
          <p className="text-[#6b6b80] text-sm mt-1">Manage your company profile and preferences</p>
        </div>

        <div className="grid grid-cols-[1fr_380px] gap-6">
          <div className="flex flex-col gap-4">
            {/* Company Profile */}
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">Company Profile</div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Company Name</label>
                  <input type="text" value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Work Email</label>
                  <input type="email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Website</label>
                  <input type="text" placeholder="https://yourcompany.com"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Default Min Level</label>
                  <select value={form.minLevel}
                    onChange={(e) => setForm({ ...form, minLevel: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all">
                    {[1,2,3,4,5,6,7,8,9,10].map(l => <option key={l} value={l}>Level {l}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Company Description</label>
                  <textarea placeholder="What does your company do?"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows={3}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80] resize-none" />
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Preferred Tech Stack</label>
                  <input type="text" placeholder="e.g. Solidity, React, TypeScript, Rust"
                    value={form.techStack}
                    onChange={(e) => setForm({ ...form, techStack: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
                </div>
              </div>
              <button onClick={handleSave}
                className="mt-4 bg-[#00e5c0] hover:bg-[#00c9a8] text-black font-black px-6 py-3 rounded-xl transition-all text-sm">
                {saved ? "Saved ✓" : "Save Changes →"}
              </button>
            </div>

            {/* Danger Zone */}
            <div className="bg-[#111118] border border-red-500/20 rounded-2xl p-6">
              <div className="text-xs font-bold text-red-400 uppercase tracking-widest mb-4">Danger Zone</div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold mb-1">Sign Out</div>
                  <div className="text-xs text-[#6b6b80]">Remove employer session from this device</div>
                </div>
                <button
                  onClick={() => { localStorage.removeItem("employer"); router.push("/"); }}
                  className="bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold px-4 py-2 rounded-xl text-sm transition-all border border-red-500/20">
                  Sign Out →
                </button>
              </div>
            </div>
          </div>

          {/* Right — Contract Info */}
          <div className="flex flex-col gap-4">
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">Live Contracts</div>
              {[
                { label: "SoulboundNFT", addr: process.env.NEXT_PUBLIC_SOULBOUND_ADDRESS, color: "#7c5cfc" },
                { label: "BountyEscrow", addr: process.env.NEXT_PUBLIC_ESCROW_ADDRESS, color: "#00e5c0" },
                { label: "TrustScore", addr: process.env.NEXT_PUBLIC_TRUST_ADDRESS, color: "#f5a623" },
              ].map((c, i) => (
                <div key={i} className="mb-4 last:mb-0">
                  <div className="text-xs font-bold mb-1" style={{ color: c.color }}>{c.label}</div>
                  <div className="bg-[#1a1a24] rounded-lg px-3 py-2 text-xs text-[#6b6b80] font-mono break-all">{c.addr}</div>
                </div>
              ))}
              <a href={`https://amoy.polygonscan.com/address/${process.env.NEXT_PUBLIC_ESCROW_ADDRESS}`}
                target="_blank" rel="noopener noreferrer"
                className="mt-2 w-full block text-center bg-[#7c5cfc]/10 hover:bg-[#7c5cfc]/20 text-[#7c5cfc] font-bold px-4 py-2.5 rounded-xl text-sm transition-all">
                View on Polygonscan →
              </a>
            </div>

            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">Verification Status</div>
              {[
                { label: "Company Email", status: "Verified", color: "#00e5c0" },
                { label: "Smart Contract Access", status: "Active", color: "#00e5c0" },
                { label: "Polygon ID (ZK Proof)", status: "Coming Soon", color: "#f5a623" },
                { label: "Branch Whitelist", status: "Coming Soon", color: "#f5a623" },
              ].map((v, i) => (
                <div key={i} className="flex justify-between items-center py-2.5 border-b border-[#1a1a24] last:border-0">
                  <span className="text-sm text-[#6b6b80]">{v.label}</span>
                  <span className="text-xs font-bold px-2 py-1 rounded-lg"
                    style={{ background: `${v.color}15`, color: v.color }}>
                    {v.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}