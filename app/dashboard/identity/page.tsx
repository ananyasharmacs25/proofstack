"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Identity() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [githubData, setGithubData] = useState<any>(null);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status]);

  useEffect(() => {
    if (session?.user) fetchGithubData();
  }, [session]);

  async function fetchGithubData() {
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
    const topLangs = Object.entries(langCount).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([lang]) => lang);
    setGithubData({ ...data, topLangs, reposList });
  }

  const level = githubData ? Math.min(Math.floor((githubData.public_repos * 2 + githubData.followers * 3) / 40) + 1, 10) : 1;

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
              item.href === "/dashboard/identity" ? "bg-[#7c5cfc]/20 text-[#7c5cfc]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
            }`}>
            {item.icon} {item.label}
          </div>
        ))}
        <div className="mt-auto pt-4 border-t border-[#2a2a3a]">
          <div className="flex items-center gap-3 px-3 py-2">
            <img src={session?.user?.image || ""} className="w-8 h-8 rounded-full" alt="avatar" />
            <div>
              <div className="text-sm font-semibold">{session?.user?.name}</div>
              <div className="text-xs text-[#6b6b80]">Level {level} · Builder</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="ml-[220px] flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-black tracking-tight">My <span className="text-[#7c5cfc]">Identity</span></h1>
          <p className="text-[#6b6b80] text-sm mt-1">Your on-chain proof of work</p>
        </div>

        <div className="grid grid-cols-[300px_1fr] gap-6">
          {/* NFT Card */}
{(() => {
  const primaryColor = ["#808080","#7c5cfc","#00bfff","#00e5c0","#00e5c0","#f5a623","#f5a623","#ff4d6d","#ff4d6d","#ffffff"][level-1];
  const secondaryColor = ["#404040","#3a1a8a","#005580","#006655","#7c5cfc","#8a5500","#ff6600","#8a0020","#f5a623","#f5a623"][level-1];
  const symbol = ["★","◈","⬡","◆","✦","⚙","◉","⬟","❋","♛"][level-1];
  const bgColor = ["#111118","#0f0a1f","#0a1020","#0a1a18","#0a1020","#1a1000","#1a0800","#1a0010","#1a0808","#0a0a0f"][level-1];
  const levelName = ["Novice","Apprentice","Builder","Craftsman","Architect","Engineer","Expert","Specialist","Veteran","Legend"][level-1];
  const rarity = ["Common","Common","Uncommon","Uncommon","Rare","Rare","Epic","Epic","Legendary","Legendary"][level-1];
  return (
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
        <div className="flex justify-between text-xs font-mono mb-3" style={{ color: `${primaryColor}80` }}>
          <span>NFT ID: L{level}-PS-{String(level).padStart(3,"0")}</span>
          <span>Polygon Amoy</span>
        </div>
        <div className="space-y-2 mb-4">
          {[
            { label: "Contract", val: "Soulbound (Non-transferable)", color: primaryColor },
            { label: "Status", val: "● Active", color: "#00e5c0" },
            { label: "Level", val: `${level} / 10`, color: primaryColor },
            { label: "Rarity", val: rarity, color: primaryColor },
          ].map((s, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-[#6b6b80]">{s.label}</span>
              <span className="font-semibold" style={{ color: s.color }}>{s.val}</span>
            </div>
          ))}
        </div>
        <button onClick={() => router.push('/dashboard/identity/levels')}
          className="w-full py-2.5 rounded-xl text-xs font-bold transition-all"
          style={{ background: `${primaryColor}15`, color: primaryColor, border: `1px solid ${primaryColor}30` }}>
          View Level Breakdown →
        </button>
      </div>
    </div>
  );
})()}

          {/* Right side */}
          <div className="flex flex-col gap-4">
            {/* GitHub Stats */}
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">GitHub Stats</div>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { val: githubData?.public_repos || 0, label: "Repos" },
                  { val: githubData?.followers || 0, label: "Followers" },
                  { val: githubData?.following || 0, label: "Following" },
                  { val: githubData?.public_gists || 0, label: "Gists" },
                ].map((s, i) => (
                  <div key={i} className="bg-[#1a1a24] rounded-xl p-3 text-center">
                    <div className="text-2xl font-black text-[#7c5cfc]">{s.val}</div>
                    <div className="text-xs text-[#6b6b80] mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Languages */}
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">Top Languages</div>
              <div className="flex flex-wrap gap-2">
                {githubData?.topLangs?.map((lang: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg text-sm font-bold"
                    style={{
                      background: ["rgba(124,92,252,0.15)", "rgba(0,229,192,0.15)", "rgba(245,166,35,0.15)", "rgba(255,77,109,0.15)", "rgba(124,92,252,0.1)"][i],
                      color: ["#7c5cfc", "#00e5c0", "#f5a623", "#ff4d6d", "#7c5cfc"][i]
                    }}>
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Recent Repos */}
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">Recent Repositories</div>
              <div className="flex flex-col gap-2">
                {githubData?.reposList?.slice(0, 5).map((repo: any, i: number) => (
                  <div key={i} className="flex items-center justify-between bg-[#1a1a24] rounded-xl px-4 py-3">
                    <div>
                      <div className="text-sm font-bold">{repo.name}</div>
                      <div className="text-xs text-[#6b6b80]">{repo.description?.slice(0, 50) || "No description"}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="text-xs text-[#7c5cfc] font-semibold">{repo.language}</span>
                      )}
                      <span className="text-xs text-[#6b6b80]">⭐ {repo.stargazers_count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}