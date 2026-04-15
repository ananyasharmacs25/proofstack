"use client";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { calculateLevel, calculateScore, getLevelProgress } from "@/lib/levelUtils";

const LEVELS = [
  { level: 1, title: "Novice", minScore: 0, primary: "#808080", secondary: "#404040", bg: "#111118", symbol: "★", rarity: "Common", perks: ["Open bounties access", "Basic profile visibility", "Community tasks only"], desc: "Your journey begins. A plain silver badge — waiting to be proven." },
  { level: 2, title: "Apprentice", minScore: 20, primary: "#7c5cfc", secondary: "#3a1a8a", bg: "#0f0a1f", symbol: "◈", rarity: "Common", perks: ["Lv.2+ bounties unlocked", "Trust Points start", "Profile visible to employers"], desc: "First sparks of purple. The blockchain notices you." },
  { level: 3, title: "Builder", minScore: 40, primary: "#00bfff", secondary: "#005580", bg: "#0a1020", symbol: "⬡", rarity: "Uncommon", perks: ["Lv.3+ bounties", "Solver history visible", "Company-specific tasks"], desc: "Electric blue circuits emerge. You're building something real." },
  { level: 4, title: "Craftsman", minScore: 70, primary: "#00e5c0", secondary: "#006655", bg: "#0a1a18", symbol: "◆", rarity: "Uncommon", perks: ["Lv.4+ bounties", "AI talent discovery", "Trust tier upgrades faster"], desc: "Teal energy flows through your identity. Employers take notice." },
  { level: 5, title: "Architect", minScore: 100, primary: "#00e5c0", secondary: "#7c5cfc", bg: "#0a1020", symbol: "✦", rarity: "Rare", perks: ["Skill Vault access", "Lv.5+ premium bounties", "NFT dual glow unlocked"], desc: "Dual energy — teal and purple merge. Skill Vault opens its doors." },
  { level: 6, title: "Engineer", minScore: 150, primary: "#f5a623", secondary: "#8a5500", bg: "#1a1000", symbol: "⚙", rarity: "Rare", perks: ["High-paying gated bounties", "Direct hire requests", "Priority AI suggestions"], desc: "Gold begins to appear. Companies start reaching out directly." },
  { level: 7, title: "Expert", minScore: 200, primary: "#f5a623", secondary: "#ff6600", bg: "#1a0800", symbol: "◉", rarity: "Epic", perks: ["Expert-tier bounties", "Cross-company trust multiplier", "Loan limit $500"], desc: "Orange fire ignites. You are among the top developers on the platform." },
  { level: 8, title: "Specialist", minScore: 300, primary: "#ff4d6d", secondary: "#8a0020", bg: "#1a0010", symbol: "⬟", rarity: "Epic", perks: ["Specialist bounties", "Top 5% badge", "Featured on discovery page"], desc: "Red energy radiates. A rare developer that employers fight over." },
  { level: 9, title: "Veteran", minScore: 400, primary: "#ff4d6d", secondary: "#f5a623", bg: "#1a0808", symbol: "❋", rarity: "Legendary", perks: ["All bounties accessible", "Veteran badge", "Governance voting rights"], desc: "Red and gold fuse. Your on-chain record speaks louder than any resume." },
  { level: 10, title: "Legend", minScore: 500, primary: "#ffffff", secondary: "#f5a623", bg: "#0a0a0f", symbol: "♛", rarity: "Legendary", perks: ["Full platform access", "Hall of Fame", "Unique holographic NFT"], desc: "The rarest tier. Your identity transcends the platform itself." },
];

export default function LevelBreakdown() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userLevel, setUserLevel] = useState(1);
  const [userScore, setUserScore] = useState(0);
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [githubData, setGithubData] = useState<any>(null);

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
      const createdYear = new Date(data.created_at).getFullYear();
      const accountAge = new Date().getFullYear() - createdYear;
      const lvl = calculateLevel(data.public_repos, data.followers, accountAge);
      const score = calculateScore(data.public_repos, data.followers, accountAge);
      const prog = getLevelProgress(data.public_repos, data.followers, accountAge);
      setUserLevel(lvl);
      setUserScore(score);
      setProgress(prog);
      setGithubData(data);
      setSelected(lvl);
    } catch (e) {
      console.error(e);
    }
  }

  const navItems = [
    { icon: "◈", label: "Dashboard", href: "/dashboard" },
    { icon: "◎", label: "My Identity", href: "/dashboard/identity" },
    { icon: "◆", label: "Bounties", href: "/dashboard/bounties" },
    { icon: "◉", label: "Skill Vault", href: "/dashboard/vault" },
    { icon: "◇", label: "Trust Network", href: "/dashboard/trust" },
  ];

  const selectedLevel = LEVELS.find(l => l.level === selected) || LEVELS[userLevel - 1];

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
              <div className="text-xs text-[#6b6b80]">Level {userLevel}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="ml-[220px] flex-1 p-8">
        <button onClick={() => router.push('/dashboard/identity')}
          className="text-[#6b6b80] hover:text-white text-sm transition-all mb-6 block">
          ← My Identity
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-black tracking-tight">Level <span className="text-[#7c5cfc]">Breakdown</span></h1>
          <p className="text-[#6b6b80] text-sm mt-1">Click any level to explore its perks and NFT design</p>
        </div>

        {/* User current level banner */}
        <div className="bg-[#111118] border rounded-2xl p-5 mb-6 flex items-center gap-6"
          style={{ borderColor: `${LEVELS[userLevel-1].primary}40` }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ background: `${LEVELS[userLevel-1].primary}20`, border: `1px solid ${LEVELS[userLevel-1].primary}40` }}>
            {LEVELS[userLevel-1].symbol}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-lg font-black" style={{ color: LEVELS[userLevel-1].primary }}>
                Level {userLevel} — {LEVELS[userLevel-1].title}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-lg"
                style={{ background: `${LEVELS[userLevel-1].primary}20`, color: LEVELS[userLevel-1].primary }}>
                YOUR LEVEL
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-[#1a1a24] rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-1000"
                  style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${LEVELS[userLevel-1].primary}, ${LEVELS[userLevel-1].secondary})` }} />
              </div>
              <span className="text-xs text-[#6b6b80] font-semibold whitespace-nowrap">
                {userScore} pts · {progress}% to Level {Math.min(userLevel + 1, 10)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_320px] gap-6">
          {/* Level Grid */}
          <div>
            <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-3">All Levels — Click to Explore</div>
            <div className="grid grid-cols-5 gap-3">
              {LEVELS.map((lvl) => (
                <div key={lvl.level}
                  onClick={() => setSelected(lvl.level)}
                  className="relative rounded-2xl p-4 cursor-pointer transition-all duration-200 hover:scale-105"
                  style={{
                    background: selected === lvl.level ? `${lvl.primary}15` : lvl.bg,
                    border: `1px solid ${selected === lvl.level ? lvl.primary : lvl.primary + "30"}`,
                    boxShadow: selected === lvl.level ? `0 0 20px ${lvl.primary}30` : "none"
                  }}>
                  {/* Current user badge */}
                  {lvl.level === userLevel && (
                    <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs font-black"
                      style={{ background: lvl.primary, color: "#000" }}>
                      ✓
                    </div>
                  )}
                  {/* Locked overlay */}
                  {lvl.level > userLevel && (
                    <div className="absolute inset-0 rounded-2xl bg-black/40 flex items-center justify-center">
                      <span className="text-lg">🔒</span>
                    </div>
                  )}
                  <div className="text-center">
                    <div className="text-2xl mb-1" style={{
                      color: lvl.level <= userLevel ? lvl.primary : "#404040",
                      filter: lvl.level <= userLevel ? `drop-shadow(0 0 6px ${lvl.primary})` : "none"
                    }}>
                      {lvl.symbol}
                    </div>
                    <div className="text-xs font-black" style={{ color: lvl.level <= userLevel ? lvl.primary : "#404040" }}>
                      Lv.{lvl.level}
                    </div>
                    <div className="text-[10px] text-[#6b6b80] mt-0.5">{lvl.title}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Score formula */}
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4 mt-4">
              <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-3">Your Score Breakdown</div>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: "Repos", val: githubData?.public_repos || 0, mult: 2, color: "#7c5cfc" },
                  { label: "Followers", val: githubData?.followers || 0, mult: 3, color: "#00e5c0" },
                  { label: "Yrs Active", val: githubData ? new Date().getFullYear() - new Date(githubData.created_at).getFullYear() : 0, mult: 5, color: "#f5a623" },
                  { label: "Bounties", val: 0, mult: 10, color: "#ff4d6d" },
                ].map((s, i) => (
                  <div key={i} className="bg-[#1a1a24] rounded-xl p-3 text-center">
                    <div className="text-lg font-black" style={{ color: s.color }}>{s.val * s.mult}</div>
                    <div className="text-[10px] text-[#6b6b80]">{s.val} × {s.mult}</div>
                    <div className="text-[10px] text-[#6b6b80]">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-[#2a2a3a] flex justify-between">
                <span className="text-sm text-[#6b6b80]">Total Score</span>
                <span className="text-sm font-black text-white">{userScore} pts</span>
              </div>
            </div>
          </div>

          {/* Selected Level Detail */}
          <div className="sticky top-8">
            <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-3">
              {selected === userLevel ? "Your Current Level" : selected && selected < userLevel ? "Achieved Level" : "Next Target"}
            </div>
            <div className="rounded-2xl overflow-hidden"
              style={{ background: selectedLevel.bg, border: `1px solid ${selectedLevel.primary}40` }}>
              {/* Glow top */}
              <div className="h-24 relative flex items-center justify-center overflow-hidden"
                style={{ background: `radial-gradient(ellipse at 50% 0%, ${selectedLevel.primary}30, transparent 70%)` }}>
                <div className="text-center">
                  <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: selectedLevel.primary }}>
                    LEVEL {selectedLevel.level}
                  </div>
                  <div className="text-2xl font-black text-white">{selectedLevel.title}</div>
                </div>
              </div>

              {/* NFT Visual */}
              <div className="mx-4 mb-4 rounded-xl aspect-square flex items-center justify-center relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${selectedLevel.bg}, ${selectedLevel.secondary}40)`, border: `1px solid ${selectedLevel.primary}30` }}>
                <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 50%, ${selectedLevel.primary}15, transparent 60%)` }} />
                <div className="absolute w-32 h-32 rounded-full opacity-20"
                  style={{ border: `2px solid ${selectedLevel.primary}` }} />
                <div className="absolute w-24 h-24 rounded-full opacity-15"
                  style={{ border: `1px solid ${selectedLevel.primary}` }} />
                <div className="relative z-10 w-24 h-24 flex items-center justify-center rounded-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${selectedLevel.secondary}, ${selectedLevel.bg})`,
                    border: `2px solid ${selectedLevel.primary}`,
                    boxShadow: `0 0 30px ${selectedLevel.primary}60, inset 0 0 20px ${selectedLevel.primary}20`
                  }}>
                  <span className="text-5xl" style={{ color: selectedLevel.primary, filter: `drop-shadow(0 0 12px ${selectedLevel.primary})` }}>
                    {selectedLevel.symbol}
                  </span>
                </div>
                {/* Corner decorations */}
                {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2"].map((pos, i) => (
                  <div key={i} className={`absolute ${pos} w-6 h-6 opacity-30`}
                    style={{
                      border: `1px solid ${selectedLevel.primary}`,
                      borderRight: pos.includes("right") ? `1px solid ${selectedLevel.primary}` : "none",
                      borderLeft: pos.includes("left") ? `1px solid ${selectedLevel.primary}` : "none",
                      borderTop: pos.includes("top") ? `1px solid ${selectedLevel.primary}` : "none",
                      borderBottom: pos.includes("bottom") ? `1px solid ${selectedLevel.primary}` : "none",
                    }} />
                ))}
              </div>

              <div className="px-4 pb-4">
                {/* NFT ID */}
                <div className="flex justify-between text-xs font-mono mb-3" style={{ color: `${selectedLevel.primary}80` }}>
                  <span>NFT ID: L{selectedLevel.level}-PS-{String(selectedLevel.level).padStart(3, "0")}</span>
                  <span>{selectedLevel.rarity.toUpperCase()}</span>
                </div>
                {/* Desc */}
                <p className="text-xs text-[#6b6b80] italic mb-4 leading-relaxed">{selectedLevel.desc}</p>
                {/* Perks */}
                <div className="space-y-2 mb-4">
                  {selectedLevel.perks.map((perk, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <span style={{ color: selectedLevel.primary }}>✓</span>
                      <span className="text-[#a0a0b8]">{perk}</span>
                    </div>
                  ))}
                </div>
                {/* Min score */}
                <div className="pt-3 border-t flex justify-between items-center"
                  style={{ borderColor: `${selectedLevel.primary}20` }}>
                  <span className="text-xs text-[#6b6b80]">Required Score</span>
                  <span className="text-sm font-black" style={{ color: selectedLevel.primary }}>
                    {selectedLevel.minScore}+ pts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}