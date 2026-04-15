"use client";
import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-[#2a2a3a]">
        <div onClick={() => router.push('/')} className="text-xl font-black cursor-pointer">
          Proof<span className="text-[#7c5cfc]">Stack</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-[#6b6b80] font-semibold">
          <span onClick={() => router.push('/')} className="hover:text-white cursor-pointer transition-all">Home</span>
          <span onClick={() => router.push('/employer')} className="hover:text-white cursor-pointer transition-all">For Employers</span>
          <span className="text-[#7c5cfc]">About</span>
        </div>
      </nav>

      {/* Hero */}
      <div className="text-center px-6 py-20 border-b border-[#2a2a3a]">
        <div className="text-xs font-bold text-[#7c5cfc] tracking-widest uppercase mb-4">About ProofStack</div>
        <h1 className="text-5xl font-black tracking-tight mb-4">
          Bridging the Gap Between<br />
          <span className="text-[#7c5cfc]">Code</span> and <span className="text-[#00e5c0]">Capital</span>
        </h1>
        <p className="text-[#6b6b80] text-lg max-w-2xl mx-auto">
          ProofStack is a two-sided talent marketplace built on Polygon where your GitHub activity becomes a verified, non-transferable on-chain identity — forever.
        </p>
      </div>

      {/* Mission */}
      <div className="px-10 py-16 border-b border-[#2a2a3a] max-w-4xl mx-auto">
        <div className="text-xs font-bold text-[#00e5c0] tracking-widest uppercase mb-4">Our Mission</div>
        <h2 className="text-3xl font-black mb-6">The resume is broken. We're fixing it.</h2>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-[#6b6b80] leading-relaxed mb-4">
              40% of resumes contain inflated skill sets. Companies spend $4,000+ and 42 days to verify a single technical hire. High-potential developers from non-prestigious universities are invisible to global employers.
            </p>
            <p className="text-[#6b6b80] leading-relaxed">
              ProofStack replaces self-reported credentials with verifiable on-chain proof. Every bounty you complete, every company you work with, every skill you demonstrate — permanently recorded on Polygon.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { val: "40%", label: "Resumes contain false information", color: "#ff4d6d" },
              { val: "$4,000+", label: "Cost to verify one technical hire", color: "#f5a623" },
              { val: "42 days", label: "Average time to verify skills", color: "#7c5cfc" },
              { val: "0", label: "ProofStack credentials that can be faked", color: "#00e5c0" },
            ].map((s, i) => (
              <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-xl p-4 flex items-center gap-4">
                <div className="text-2xl font-black" style={{ color: s.color }}>{s.val}</div>
                <div className="text-sm text-[#6b6b80]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="px-10 py-16 border-b border-[#2a2a3a]">
        <div className="text-center mb-12">
          <div className="text-xs font-bold text-[#7c5cfc] tracking-widest uppercase mb-3">How It Works</div>
          <h2 className="text-3xl font-black">Two flows. One ecosystem.</h2>
        </div>
        <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Developer */}
          <div className="bg-[#111118] border border-[#7c5cfc]/30 rounded-2xl p-6">
            <div className="text-xs font-bold text-[#7c5cfc] uppercase tracking-widest mb-4">For Developers</div>
            {[
              { step: "01", title: "GitHub OAuth Login", desc: "Connect your GitHub. Repos, languages, contributions auto-scraped." },
              { step: "02", title: "Soulbound NFT Minted", desc: "Non-transferable identity NFT minted on Polygon Amoy instantly." },
              { step: "03", title: "Level Assigned (1–10)", desc: "Based on GitHub activity. Levels unlock higher-paying bounties." },
              { step: "04", title: "Solve Bounties", desc: "Claim tasks. Rewards locked in escrow, released on completion." },
              { step: "05", title: "Build Trust Points", desc: "Company-specific loyalty score. Gold tier = premium access." },
              { step: "06", title: "Skill Vault", desc: "Level 5+ devs can stake NFT for micro-loans for learning." },
            ].map((s, i) => (
              <div key={i} className="flex gap-3 mb-4 last:mb-0">
                <div className="text-xs font-black text-[#7c5cfc] w-6 flex-shrink-0 mt-0.5">{s.step}</div>
                <div>
                  <div className="text-sm font-bold mb-0.5">{s.title}</div>
                  <div className="text-xs text-[#6b6b80]">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Employer */}
          <div className="bg-[#111118] border border-[#00e5c0]/30 rounded-2xl p-6">
            <div className="text-xs font-bold text-[#00e5c0] uppercase tracking-widest mb-4">For Employers</div>
            {[
              { step: "01", title: "Company Verification", desc: "Work email + access code. Future: Polygon ID ZK proofs." },
              { step: "02", title: "Post Bounties", desc: "Set level requirements. Reward locked in BountyEscrow contract." },
              { step: "03", title: "AI Talent Discovery", desc: "Find developers by trust score, level, and tech stack match." },
              { step: "04", title: "Review Solver History", desc: "See every dev who completed your past bounties. Rehire in one click." },
              { step: "05", title: "Release Payment", desc: "Approve completion. Smart contract releases USDT to developer." },
              { step: "06", title: "Build Trust Network", desc: "Developers earn company-specific Trust Points with each bounty." },
            ].map((s, i) => (
              <div key={i} className="flex gap-3 mb-4 last:mb-0">
                <div className="text-xs font-black text-[#00e5c0] w-6 flex-shrink-0 mt-0.5">{s.step}</div>
                <div>
                  <div className="text-sm font-bold mb-0.5">{s.title}</div>
                  <div className="text-xs text-[#6b6b80]">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="px-10 py-16 border-b border-[#2a2a3a]">
        <div className="text-center mb-12">
          <div className="text-xs font-bold text-[#f5a623] tracking-widest uppercase mb-3">Key Features</div>
          <h2 className="text-3xl font-black">What makes ProofStack different</h2>
        </div>
        <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { icon: "⬡", title: "Soulbound NFT Identity", desc: "Your identity NFT is non-transferable. It evolves visually as you level up. No one can buy or steal your reputation.", color: "#7c5cfc" },
            { icon: "◆", title: "Trust Points System", desc: "Company-specific loyalty scores. You can be Level 2 globally but Gold Tier at Google. Encourages long-term relationships.", color: "#00e5c0" },
            { icon: "◈", title: "Bounty Escrow", desc: "Rewards locked in BountyEscrow.sol smart contract. Trustless — neither party can cheat. Released on completion.", color: "#f5a623" },
            { icon: "✗", title: "Proof of Rejection", desc: "Even failed attempts are recorded on-chain. No resume can fake a failure. The most honest signal in hiring.", color: "#ff4d6d" },
            { icon: "◉", title: "Skill Vault", desc: "Level 5+ developers can stake their NFT to borrow USDT for learning resources. Repaid through future bounties.", color: "#00e5c0" },
            { icon: "◇", title: "AI Talent Discovery", desc: "Employers see suggested developers by trust score and tech stack — not job titles. The right match, automatically.", color: "#7c5cfc" },
          ].map((f, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6 hover:border-[#7c5cfc]/50 transition-all">
              <div className="text-3xl mb-4" style={{ color: f.color }}>{f.icon}</div>
              <div className="font-black text-white mb-2">{f.title}</div>
              <div className="text-xs text-[#6b6b80] leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="px-10 py-16 border-b border-[#2a2a3a]">
        <div className="text-center mb-12">
          <div className="text-xs font-bold text-[#7c5cfc] tracking-widest uppercase mb-3">Tech Stack</div>
          <h2 className="text-3xl font-black">Built with production-grade technology</h2>
        </div>
        <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            { layer: "Frontend", tech: "Next.js 14 + TypeScript", desc: "React + Tailwind CSS + Framer Motion", color: "#7c5cfc" },
            { layer: "Auth", tech: "NextAuth.js — GitHub OAuth", desc: "Real repo data auto-scraped on login", color: "#00e5c0" },
            { layer: "Blockchain", tech: "Polygon Amoy Testnet", desc: "Fast, low-cost, EVM-compatible", color: "#f5a623" },
            { layer: "Smart Contracts", tech: "Solidity — ERC-721 SBT", desc: "SoulboundNFT · BountyEscrow · TrustScore", color: "#7c5cfc" },
            { layer: "Storage", tech: "IPFS via Pinata", desc: "Decentralized NFT metadata", color: "#00e5c0" },
            { layer: "Future", tech: "Polygon ID + TigerGraph", desc: "ZK Proofs + Trust Network visualization", color: "#f5a623" },
          ].map((t, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4">
              <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: t.color }}>{t.layer}</div>
              <div className="font-bold text-sm mb-1">{t.tech}</div>
              <div className="text-xs text-[#6b6b80]">{t.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Contracts */}
      <div className="px-10 py-16 border-b border-[#2a2a3a]">
        <div className="text-center mb-12">
          <div className="text-xs font-bold text-[#00e5c0] tracking-widest uppercase mb-3">Live on Blockchain</div>
          <h2 className="text-3xl font-black">Deployed on Polygon Amoy Testnet</h2>
        </div>
        <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
          {[
            { name: "SoulboundNFT", addr: "0x21743f4aD37464b2c3E9834536f35F4De5Cc75Fc", color: "#7c5cfc" },
            { name: "BountyEscrow", addr: "0x452D595Bb8CE534De259BE312059E8F7319727a8", color: "#00e5c0" },
            { name: "TrustScore", addr: "0xbd2F317246841b7d382723D4e32d63c815a1b9A5", color: "#f5a623" },
          ].map((c, i) => (
            <a key={i} href={`https://amoy.polygonscan.com/address/${c.addr}`}
              target="_blank" rel="noopener noreferrer"
              className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4 hover:border-[#7c5cfc]/50 transition-all">
              <div className="text-xs font-bold mb-2" style={{ color: c.color }}>{c.name}</div>
              <div className="text-xs text-[#6b6b80] font-mono break-all">{c.addr}</div>
              <div className="text-xs text-[#7c5cfc] mt-2">View on Polygonscan →</div>
            </a>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="px-10 py-16 border-b border-[#2a2a3a]">
        <div className="text-center mb-12">
          <div className="text-xs font-bold text-[#7c5cfc] tracking-widest uppercase mb-3">Team</div>
          <h2 className="text-3xl font-black">Team Dcoderz</h2>
          <p className="text-[#6b6b80] mt-2">Built for NIT Delhi Hackathon · Polygon On-Chain Skills Platform Track</p>
        </div>
        <div className="flex justify-center gap-6">
          {[
            { name: "Ananya Sharma", role: "Full Stack + Blockchain Developer" },
            { name: "Devansh Raizada", role: "Smart Contracts + Frontend Developer" },
          ].map((m, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6 text-center w-64">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7c5cfc] to-[#00e5c0] flex items-center justify-center text-2xl font-black mx-auto mb-4">
                {m.name[0]}
              </div>
              <div className="font-black text-white mb-1">{m.name}</div>
              <div className="text-xs text-[#6b6b80]">{m.role}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-10 py-16 text-center">
        <h2 className="text-3xl font-black mb-4">Ready to prove your skills?</h2>
        <p className="text-[#6b6b80] mb-8">Join ProofStack and build your on-chain developer identity today.</p>
        <div className="flex justify-center gap-4">
          <button onClick={() => router.push('/')}
            className="bg-[#7c5cfc] hover:bg-[#6a4de0] text-white font-black px-8 py-4 rounded-xl transition-all">
            Get Started →
          </button>
          <button onClick={() => router.push('/employer')}
            className="bg-[#00e5c0]/10 hover:bg-[#00e5c0]/20 text-[#00e5c0] border border-[#00e5c0]/30 font-black px-8 py-4 rounded-xl transition-all">
            For Employers →
          </button>
        </div>
      </div>
    </main>
  );
}