"use client";
import { calculateLevel, getLevelProgress, calculateScore } from "@/lib/levelUtils";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface GithubData {
  repos: number;
  followers: number;
  following: number;
  languages: string[];
  contributions: number;
  accountAge: number;
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [githubData, setGithubData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status]);

  useEffect(() => {
    if (session?.user) fetchGithubData();
  }, [session]);

  async function fetchGithubData() {
    try {
      const imageUrl = session?.user?.image || "";
      const userId = imageUrl.match(/\/u\/(\d+)/)?.[1];
      const userByIdRes = await fetch(`https://api.github.com/user/${userId}`);
      const userById = await userByIdRes.json();
      const username = userById.login;
      const res = await fetch(`https://api.github.com/users/${username}`);
      const data = await res.json();
      const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
      const reposData = await reposRes.json();
      const reposList = Array.isArray(reposData) ? reposData : [];
      const langCount: Record<string, number> = {};
      reposList.forEach((repo: any) => {
        if (repo.language) langCount[repo.language] = (langCount[repo.language] || 0) + 1;
      });
      const topLangs = Object.entries(langCount).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([lang]) => lang);
      const createdYear = new Date(data.created_at).getFullYear();
      const accountAge = new Date().getFullYear() - createdYear;
      setGithubData({
        repos: data.public_repos || 0,
        followers: data.followers || 0,
        following: data.following || 0,
        languages: topLangs.length > 0 ? topLangs : ["No languages yet"],
        contributions: (data.public_repos || 0) * 24,
        accountAge,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#7c5cfc] text-4xl mb-4">⬡</div>
          <p className="text-[#6b6b80]">Loading your identity...</p>
        </div>
      </div>
    );
  }

  const level = githubData ? calculateLevel(githubData.repos, githubData.followers, githubData.accountAge) : 1;
  const levelProgress = githubData ? getLevelProgress(githubData.repos, githubData.followers, githubData.accountAge) : 0;
  const score = githubData ? calculateScore(githubData.repos, githubData.followers, githubData.accountAge) : 0;
  const trustPoints = 0;

  const primaryColor = ["#808080","#7c5cfc","#00bfff","#00e5c0","#00e5c0","#f5a623","#f5a623","#ff4d6d","#ff4d6d","#ffffff"][level-1];
  const secondaryColor = ["#404040","#3a1a8a","#005580","#006655","#7c5cfc","#8a5500","#ff6600","#8a0020","#f5a623","#f5a623"][level-1];
  const symbol = ["★","◈","⬡","◆","✦","⚙","◉","⬟","❋","♛"][level-1];
  const bgColor = ["#111118","#0f0a1f","#0a1020","#0a1a18","#0a1020","#1a1000","#1a0800","#1a0010","#1a0808","#0a0a0f"][level-1];
  const levelName = ["Novice","Apprentice","Builder","Craftsman","Architect","Engineer","Expert","Specialist","Veteran","Legend"][level-1];
  const rarity = ["Common","Common","Uncommon","Uncommon","Rare","Rare","Epic","Epic","Legendary","Legendary"][level-1];
  const gradientEnd = ["#404040","#00e5c0","#7c5cfc","#7c5cfc","#f5a623","#ff4d6d","#f5a623","#f5a623","#ffffff","#f5a623"][level-1];

  const navItems = [
    { icon: "◈", label: "Dashboard", href: "/dashboard" },
    { icon: "◎", label: "My Identity", href: "/dashboard/identity" },
    { icon: "◆", label: "Bounties", href: "/dashboard/bounties" },
    { icon: "◉", label: "Skill Vault", href: "/dashboard/vault" },
    { icon: "◇", label: "Trust Network", href: "/dashboard/trust" },
  ];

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
              item.href === "/dashboard" ? "bg-[#7c5cfc]/20 text-[#7c5cfc]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
            }`}>
            {item.icon} {item.label}
          </div>
        ))}
        <div className="mt-auto pt-4 border-t border-[#2a2a3a]">
          <div className="flex items-center gap-3 px-3 py-2">
            <img src={session?.user?.image || ""} className="w-8 h-8 rounded-full" alt="avatar" />
            <div>
              <div className="text-sm font-semibold">{session?.user?.name}</div>
              <div className="text-xs text-[#6b6b80]">Level {level} · {levelName}</div>
            </div>
          </div>
          <button onClick={() => signOut()}
            className="w-full mt-2 text-xs text-[#6b6b80] hover:text-red-400 px-3 py-2 text-left transition-all">
            Sign out →
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="ml-[220px] flex-1 p-8">
        {/* Topbar */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-black tracking-tight">
            Welcome back, <span className="text-[#7c5cfc]">{session?.user?.name?.split(" ")[0]}</span> 👾
          </h1>
          <div className="flex gap-2">
            <a href={`https://github.com/${(session?.user as any)?.username}`}
              target="_blank" rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#00e5c0]/10 text-[#00e5c0] border border-[#00e5c0]/25 hover:bg-[#00e5c0]/20 transition-all">
              ● GitHub Synced
            </a>
            <a href={`https://amoy.polygonscan.com/address/${process.env.NEXT_PUBLIC_SOULBOUND_ADDRESS}`}
              target="_blank" rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#7c5cfc]/10 text-[#7c5cfc] border border-[#7c5cfc]/25 hover:bg-[#7c5cfc]/20 transition-all">
              SBT 0x2174...75Fc
            </a>
          </div>
        </div>

        {/* NFT + Stats */}
        <div className="grid grid-cols-[280px_1fr] gap-5 mb-6">

          {/* NFT Card */}
          <div className="rounded-2xl overflow-hidden cursor-pointer transition-all hover:scale-[1.02] hover:-translate-y-1"
            onClick={() => router.push('/dashboard/identity/levels')}
            style={{ background: bgColor, border: `1px solid ${primaryColor}40` }}>
            <div className="h-1.5 w-full" style={{ background: primaryColor }} />
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: primaryColor }}>LEVEL {level}</div>
                  <div className="text-lg font-black text-white">{levelName}</div>
                </div>
                <div className="text-xs font-bold px-2 py-1 rounded-lg"
                  style={{ background: `${primaryColor}20`, color: primaryColor }}>{rarity}</div>
              </div>

              {/* NFT Visual */}
              <div className="w-full aspect-square rounded-xl mb-4 flex items-center justify-center relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, #0a0a0f, ${secondaryColor}40)` }}>
                <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 50%, ${primaryColor}15, transparent 60%)` }} />
                <div className="absolute w-28 h-28 rounded-full opacity-20" style={{ border: `2px solid ${primaryColor}` }} />
                <div className="absolute w-20 h-20 rounded-full opacity-15" style={{ border: `1px solid ${primaryColor}` }} />
                <div className="relative z-10 w-20 h-20 flex items-center justify-center rounded-2xl"
                  style={{ background: `linear-gradient(135deg, ${secondaryColor}, #0a0a0f)`, border: `2px solid ${primaryColor}`, boxShadow: `0 0 25px ${primaryColor}60, inset 0 0 20px ${primaryColor}20` }}>
                  <span className="text-4xl" style={{ color: primaryColor, filter: `drop-shadow(0 0 10px ${primaryColor})` }}>{symbol}</span>
                </div>
                <div className="absolute top-2 left-2 w-6 h-6 opacity-30" style={{ borderTop: `1px solid ${primaryColor}`, borderLeft: `1px solid ${primaryColor}` }} />
                <div className="absolute top-2 right-2 w-6 h-6 opacity-30" style={{ borderTop: `1px solid ${primaryColor}`, borderRight: `1px solid ${primaryColor}` }} />
                <div className="absolute bottom-2 left-2 w-6 h-6 opacity-30" style={{ borderBottom: `1px solid ${primaryColor}`, borderLeft: `1px solid ${primaryColor}` }} />
                <div className="absolute bottom-2 right-2 w-6 h-6 opacity-30" style={{ borderBottom: `1px solid ${primaryColor}`, borderRight: `1px solid ${primaryColor}` }} />
                <div className="absolute bottom-3 left-4 right-4 h-px opacity-40"
                  style={{ background: `linear-gradient(90deg, transparent, ${primaryColor}, transparent)` }} />
              </div>

              {/* NFT ID */}
              <div className="flex justify-between text-xs font-mono mb-3" style={{ color: `${primaryColor}80` }}>
                <span>NFT ID: L{level}-PS-{String(level).padStart(3,"0")}</span>
                <span>Polygon Amoy</span>
              </div>

              {/* Level Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span className="text-[#6b6b80]">Level {level}</span>
                  <span style={{ color: primaryColor }}>{levelProgress}% → Lv.{Math.min(level+1,10)}</span>
                </div>
                <div className="h-1.5 bg-[#1a1a24] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${levelProgress}%`, background: `linear-gradient(90deg, ${primaryColor}, ${gradientEnd})` }} />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { val: trustPoints, label: "Trust Pts" },
                  { val: githubData?.repos || 0, label: "Repos" },
                  { val: githubData?.followers || 0, label: "Followers" },
                  { val: githubData?.accountAge || 0, label: "Yrs Active" },
                ].map((s, i) => (
                  <div key={i} className="bg-[#1a1a24] rounded-lg p-2 text-center">
                    <div className="text-lg font-black" style={{ color: primaryColor }}>{s.val}</div>
                    <div className="text-[10px] text-[#6b6b80] font-semibold mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-center text-xs font-bold" style={{ color: primaryColor }}>
                View Level Breakdown →
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: "◈", label: "Public Repos", val: githubData?.repos || 0, color: "#7c5cfc", trend: "from GitHub", tooltip: "Total public repositories on your GitHub profile" },
              { icon: "◆", label: "Followers", val: githubData?.followers || 0, color: "#00e5c0", trend: "real data", tooltip: "GitHub followers — contributes ×3 to your level score" },
              { icon: "◉", label: "Trust Points", val: trustPoints, color: "#f5a623", trend: "calculated", tooltip: "Earned by completing company bounties. 0 until first bounty." },
              { icon: "◇", label: "Defaults / Flags", val: 0, color: "#00e5c0", trend: "Clean ✓", tooltip: "Loan defaults or bounty violations. Keep this at 0!" },
            ].map((s, i) => (
              <div key={i} className="relative group bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4 cursor-default transition-all hover:border-[#7c5cfc]/50 hover:-translate-y-0.5">
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#1a1a24] border border-[#2a2a3a] text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-10">
                  {s.tooltip}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1a1a24] border-r border-b border-[#2a2a3a] rotate-45" />
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a24] flex items-center justify-center text-sm group-hover:scale-110 transition-all">{s.icon}</div>
                  <span className="text-xs font-bold text-[#6b6b80] group-hover:text-white transition-all">{s.trend}</span>
                </div>
                <div className="text-3xl font-black tracking-tight mb-1 transition-all group-hover:scale-105 origin-left" style={{ color: s.color }}>{s.val}</div>
                <div className="text-xs text-[#6b6b80] font-semibold group-hover:text-white transition-all">{s.label}</div>
              </div>
            ))}
            {/* Languages */}
            <div className="relative group bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4 col-span-2 cursor-default transition-all hover:border-[#7c5cfc]/50 hover:-translate-y-0.5">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#1a1a24] border border-[#2a2a3a] text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-10">
                Auto-detected from your GitHub repositories
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1a1a24] border-r border-b border-[#2a2a3a] rotate-45" />
              </div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-8 h-8 rounded-lg bg-[#1a1a24] flex items-center justify-center text-sm group-hover:scale-110 transition-all">◎</div>
                <span className="text-xs font-bold text-[#7c5cfc] group-hover:text-white transition-all">Top 12%</span>
              </div>
              <div className="text-lg font-black text-[#7c5cfc] mb-1 group-hover:text-white transition-all">
                {githubData?.languages.join(" · ") || "Loading..."}
              </div>
              <div className="text-xs text-[#6b6b80] font-semibold group-hover:text-white transition-all">Top Languages (from GitHub)</div>
            </div>
          </div>
        </div>

        {/* Company Trust */}
        <div className="text-xs font-bold text-[#6b6b80] tracking-widest uppercase mb-3 mt-2">
          Company Trust Scores
        </div>
        <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6 text-center mb-6">
          <div className="text-3xl mb-3">◇</div>
          <div className="text-sm font-bold text-white mb-1">No Trust Points Yet</div>
          <div className="text-xs text-[#6b6b80]">Complete your first bounty to start building company trust</div>
        </div>

        {/* Bounties */}
        <div className="text-xs font-bold text-[#6b6b80] tracking-widest uppercase mb-3">Active Bounties</div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { company: "GOOGLE · OPEN", title: "Build a Solidity escrow contract with unit tests", tags: ["Solidity", "Hardhat", "ERC-20"], reward: "$220", currency: "USDT", req: "Lv. 3+", gated: false },
            { company: "CHAINLINK · GATED", title: "Optimize gas usage in oracle feed aggregator", tags: ["Gas Opt", "Yul", "Foundry"], reward: "$850", currency: "USDT", req: "🔒 Lv. 6", gated: true },
            { company: "POLYGON · OPEN", title: "React dashboard for live on-chain analytics", tags: ["React", "ethers.js", "Tailwind"], reward: "$180", currency: "USDT", req: "Lv. 2+", gated: false },
            { company: "GOOGLE · GATED", title: "ZK-proof based identity verification module", tags: ["Circom", "snarkjs", "ZK"], reward: "$1,400", currency: "USDT", req: "🔒 Lv. 7", gated: true },
          ].map((b, i) => (
            <div key={i} onClick={() => router.push('/dashboard/bounties')}
              className={`rounded-2xl p-4 border cursor-pointer transition-all hover:-translate-y-0.5 ${b.gated ? "bg-[#f5a623]/5 border-[#f5a623]/30 hover:border-[#f5a623]" : "bg-[#111118] border-[#2a2a3a] hover:border-[#7c5cfc]"}`}>
              <div className="text-xs text-[#6b6b80] font-semibold mb-1">{b.company}</div>
              <div className="font-bold text-sm mb-3 leading-snug">{b.title}</div>
              <div className="flex gap-1.5 flex-wrap mb-3">
                {b.tags.map((t, j) => (
                  <span key={j} className="text-[10px] font-semibold px-2 py-1 rounded-md bg-[#1a1a24] text-[#6b6b80]">{t}</span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-lg font-black ${b.gated ? "text-[#f5a623]" : "text-[#00e5c0]"}`}>
                  {b.reward} <span className="text-xs text-[#6b6b80] font-semibold">{b.currency}</span>
                </span>
                <span className={`text-xs font-bold ${b.gated ? "text-[#f5a623]" : "text-[#6b6b80]"}`}>{b.req}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
