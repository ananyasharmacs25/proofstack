"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function PostBounty() {
  const router = useRouter();
  const [employer, setEmployer] = useState<any>(null);
  const [form, setForm] = useState({ title: "", description: "", reward: "", minLevel: "1", type: "Open to All", tags: "" });
  const [posted, setPosted] = useState(false);
  const [loading, setLoading] = useState(false);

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

  function handlePost() {
    if (!form.title || !form.reward) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPosted(true);
    }, 2000);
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
              item.href === "/employer/dashboard/post" ? "bg-[#00e5c0]/20 text-[#00e5c0]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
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
          <h1 className="text-2xl font-black tracking-tight">Post a <span className="text-[#00e5c0]">Bounty</span></h1>
          <p className="text-[#6b6b80] text-sm mt-1">Lock reward in escrow — released on completion</p>
        </div>

        {posted ? (
          <div className="max-w-lg mx-auto text-center py-16">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-black mb-2">Bounty Posted!</h2>
            <p className="text-[#6b6b80] mb-2">Reward locked in escrow contract</p>
            <div className="bg-[#111118] border border-[#00e5c0]/30 rounded-2xl p-4 mb-6 text-left">
              <div className="text-xs text-[#6b6b80] font-mono mb-1">Escrow Contract</div>
              <div className="text-xs text-[#00e5c0] font-mono">{process.env.NEXT_PUBLIC_ESCROW_ADDRESS}</div>
            </div>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setPosted(false)}
                className="bg-[#00e5c0] text-black font-black px-6 py-3 rounded-xl">
                Post Another →
              </button>
              <button onClick={() => router.push("/employer/dashboard")}
                className="bg-[#1a1a24] text-white font-black px-6 py-3 rounded-xl">
                Back to Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-[1fr_380px] gap-6">
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="col-span-2">
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Bounty Title</label>
                  <input type="text" placeholder="e.g. Build a Solidity escrow contract"
                    value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Description</label>
                  <textarea placeholder="Describe the task in detail..."
                    value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows={4}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80] resize-none" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Reward (USDT)</label>
                  <input type="number" placeholder="e.g. 500"
                    value={form.reward} onChange={(e) => setForm({ ...form, reward: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Min Level Required</label>
                  <select value={form.minLevel} onChange={(e) => setForm({ ...form, minLevel: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all">
                    {[1,2,3,4,5,6,7,8,9,10].map(l => <option key={l} value={l}>Level {l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Bounty Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all">
                    <option>Open to All</option>
                    <option>Gated (Level Required)</option>
                    <option>Private (Trust Score Required)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Tags (comma separated)</label>
                  <input type="text" placeholder="e.g. Solidity, React, TypeScript"
                    value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
                </div>
              </div>
              <button onClick={handlePost}
                disabled={loading || !form.title || !form.reward}
                className="w-full bg-[#00e5c0] hover:bg-[#00c9a8] disabled:opacity-40 text-black font-black px-6 py-4 rounded-xl transition-all text-sm">
                {loading ? "Locking in Escrow..." : `Lock $${form.reward || "0"} USDT in Escrow →`}
              </button>
            </div>

            {/* Preview */}
            <div>
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-3">Preview</div>
              <div className={`rounded-2xl p-5 border ${form.type !== "Open to All" ? "bg-[#f5a623]/5 border-[#f5a623]/30" : "bg-[#111118] border-[#2a2a3a]"}`}>
                <div className="text-xs text-[#6b6b80] font-bold mb-1">
                  {employer?.company?.toUpperCase()} · {form.type === "Open to All" ? "OPEN" : "GATED"}
                </div>
                <div className="font-bold text-sm mb-3 leading-snug">
                  {form.title || "Your bounty title here..."}
                </div>
                <div className="flex gap-1.5 flex-wrap mb-3">
                  {form.tags.split(",").filter(t => t.trim()).map((t, i) => (
                    <span key={i} className="text-[10px] font-semibold px-2 py-1 rounded-md bg-[#1a1a24] text-[#6b6b80]">{t.trim()}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xl font-black ${form.type !== "Open to All" ? "text-[#f5a623]" : "text-[#00e5c0]"}`}>
                    ${form.reward || "0"} <span className="text-xs text-[#6b6b80]">USDT</span>
                  </span>
                  <span className="text-xs text-[#6b6b80] font-bold">Lv. {form.minLevel}+</span>
                </div>
              </div>

              <div className="mt-4 bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4">
                <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-3">Escrow Details</div>
                {[
                  { label: "Contract", val: "BountyEscrow.sol" },
                  { label: "Network", val: "Polygon Amoy" },
                  { label: "Release", val: "On employer approval" },
                  { label: "Refund", val: "If cancelled" },
                ].map((r, i) => (
                  <div key={i} className="flex justify-between text-sm py-1.5 border-b border-[#1a1a24] last:border-0">
                    <span className="text-[#6b6b80]">{r.label}</span>
                    <span className="font-semibold text-white">{r.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}