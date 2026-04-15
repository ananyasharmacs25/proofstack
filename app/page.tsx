"use client";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) router.push("/dashboard");
  }, [session]);

  return (
    <main className="min-h-screen bg-[#0a0a0f] flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-[#2a2a3a]">
        <div className="text-xl font-black text-white">
          Proof<span className="text-[#7c5cfc]">Stack</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-[#6b6b80] font-semibold">
          <span onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            className="hover:text-white cursor-pointer transition-all">How it works</span>
          <span onClick={() => router.push('/employer')}
            className="hover:text-white cursor-pointer transition-all">For Employers</span>
          <span onClick={() => router.push('/about')}
            className="hover:text-white cursor-pointer transition-all">About</span>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center text-center px-6 py-16 border-b border-[#2a2a3a]">
        <div className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#7c5cfc]/10 text-[#7c5cfc] border border-[#7c5cfc]/25 mb-6">
          ● Built on Polygon · Powered by GitHub
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-4 leading-tight">
          Your skills, proven<br />
          <span className="text-[#7c5cfc]">on-chain.</span>
        </h1>
        <p className="text-[#6b6b80] text-lg max-w-xl mb-3">
          ProofStack turns your GitHub activity into a verified on-chain identity.
          Earn bounties, build trust with companies, and own your career.
        </p>
        <p className="text-[#6b6b80]/60 text-sm max-w-lg mb-10">
          No resumes. No fake claims. Just proof.
        </p>

        {/* Stats Row */}
        <div className="flex items-center gap-8 mb-12">
          {[
            { val: "2.4K+", label: "Developers" },
            { val: "$180K+", label: "Bounties Paid" },
            { val: "340+", label: "Companies" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-black text-white">{s.val}</div>
              <div className="text-xs text-[#6b6b80] font-semibold mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div id="how-it-works" className="px-10 py-16 border-b border-[#2a2a3a]">
        <div className="text-center mb-12">
          <div className="text-xs font-bold text-[#7c5cfc] tracking-widest uppercase mb-3">How It Works</div>
          <h2 className="text-3xl font-black text-white">From GitHub to On-Chain Identity</h2>
        </div>
        <div className="grid grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { step: "01", title: "Connect GitHub", desc: "Login with GitHub OAuth. Your repos, languages and contributions are auto-scraped.", color: "#7c5cfc" },
            { step: "02", title: "Get Your NFT", desc: "A Soulbound NFT is minted on Polygon Amoy. Non-transferable — it's yours forever.", color: "#00e5c0" },
            { step: "03", title: "Solve Bounties", desc: "Claim open or gated bounties. Rewards locked in escrow, released on completion.", color: "#f5a623" },
            { step: "04", title: "Build Trust", desc: "Each company you work with gives you Trust Points. Gold tier unlocks premium bounties.", color: "#7c5cfc" },
          ].map((s, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6 text-center">
              <div className="text-3xl font-black mb-3" style={{ color: s.color }}>{s.step}</div>
              <div className="font-black text-white mb-2">{s.title}</div>
              <div className="text-xs text-[#6b6b80] leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Split Login */}
      <div className="flex flex-1 min-h-[420px]">
        {/* Employee Side */}
        <div className="flex-1 flex flex-col items-center justify-center p-12 border-r border-[#2a2a3a] hover:bg-[#111118]/50 transition-all group">
          <div className="w-16 h-16 rounded-2xl bg-[#7c5cfc]/10 border border-[#7c5cfc]/20 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-all">
            ◈
          </div>
          <div className="text-xs font-bold text-[#7c5cfc] tracking-widest uppercase mb-3">
            For Developers
          </div>
          <h2 className="text-2xl font-black text-white mb-3 text-center">
            I want to prove<br />my skills
          </h2>
          <p className="text-[#6b6b80] text-sm text-center max-w-xs mb-8 leading-relaxed">
            Connect GitHub, get your Soulbound NFT identity, solve bounties and build your on-chain reputation.
          </p>
          <div className="flex flex-col gap-3 w-full max-w-[260px]">
            <button
              onClick={() => signIn("github")}
              className="w-full bg-[#7c5cfc] hover:bg-[#6a4de0] text-white font-bold px-6 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              Continue with GitHub
            </button>
            <div className="text-center text-xs text-[#6b6b80]">
              Free · No credit card needed
            </div>
          </div>
        </div>

        {/* Employer Side */}
        <div className="flex-1 flex flex-col items-center justify-center p-12 hover:bg-[#111118]/50 transition-all group">
          <div className="w-16 h-16 rounded-2xl bg-[#00e5c0]/10 border border-[#00e5c0]/20 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-all">
            ◆
          </div>
          <div className="text-xs font-bold text-[#00e5c0] tracking-widest uppercase mb-3">
            For Companies
          </div>
          <h2 className="text-2xl font-black text-white mb-3 text-center">
            I want to hire<br />verified talent
          </h2>
          <p className="text-[#6b6b80] text-sm text-center max-w-xs mb-8 leading-relaxed">
            Post bounties, discover developers by trust score, and build a verified talent pipeline.
          </p>
          <div className="flex flex-col gap-3 w-full max-w-[260px]">
            <button
              onClick={() => router.push("/employer")}
              className="w-full bg-[#00e5c0]/10 hover:bg-[#00e5c0]/20 text-[#00e5c0] border border-[#00e5c0]/30 font-bold px-6 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
            >
              ◆ Employer Login
            </button>
            <div className="text-center text-xs text-[#6b6b80]">
              Verified companies only
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-10 py-4 border-t border-[#2a2a3a] flex items-center justify-between">
        <div className="text-xs text-[#6b6b80]">
          Proof<span className="text-[#7c5cfc]">Stack</span>
        </div>
        <div className="text-xs text-[#6b6b80]">
          Polygon Amoy · IPFS · Solidity
        </div>
      </div>
    </main>
  );
}