"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SkillVault() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loanAmount, setLoanAmount] = useState(50);
  const [activeLoan, setActiveLoan] = useState<any>(null);
  const [showConfirm, setShowConfirm] = useState(false);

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

  const resources = [
    { name: "Solidity Bootcamp", platform: "Alchemy University", price: 49, tag: "Smart Contracts" },
    { name: "Web3 Full Stack", platform: "LearnWeb3 DAO", price: 79, tag: "Full Stack" },
    { name: "ZK Proofs Course", platform: "ZKHack", price: 99, tag: "Advanced" },
    { name: "Rust for Blockchain", platform: "Udemy", price: 29, tag: "Rust" },
    { name: "DeFi Development", platform: "Chainlink", price: 59, tag: "DeFi" },
    { name: "GPU for ML", platform: "Hardware", price: 120, tag: "Hardware" },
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
              item.href === "/dashboard/vault" ? "bg-[#7c5cfc]/20 text-[#7c5cfc]" : "text-[#6b6b80] hover:bg-[#1a1a24] hover:text-white"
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
        <div className="mb-8">
          <h1 className="text-2xl font-black tracking-tight">
            Skill <span className="text-[#00e5c0]">Vault</span>
          </h1>
          <p className="text-[#6b6b80] text-sm mt-1">Stake your NFT identity, borrow USDT for learning resources</p>
        </div>

        <div className="grid grid-cols-[1fr_1fr] gap-6 mb-8">
          {/* Borrow Panel */}
          <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
            <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">Borrow USDT</div>

            {activeLoan ? (
              <div>
                <div className="bg-[#f5a623]/10 border border-[#f5a623]/30 rounded-xl p-4 mb-4">
                  <div className="text-xs text-[#f5a623] font-bold mb-1">ACTIVE LOAN</div>
                  <div className="text-3xl font-black text-[#f5a623]">${activeLoan.amount} USDT</div>
                  <div className="text-xs text-[#6b6b80] mt-1">Due in 30 days · NFT staked as collateral</div>
                </div>
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-[#6b6b80] mb-1">
                    <span>Repayment Progress</span>
                    <span>{activeLoan.repaid}%</span>
                  </div>
                  <div className="h-2 bg-[#1a1a24] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#f5a623] to-[#00e5c0] rounded-full"
                      style={{ width: `${activeLoan.repaid}%` }} />
                  </div>
                </div>
                <button
                  onClick={() => setActiveLoan({ ...activeLoan, repaid: Math.min(activeLoan.repaid + 25, 100) })}
                  className="w-full bg-[#00e5c0] hover:bg-[#00c9a8] text-black font-black py-3 rounded-xl transition-all text-sm">
                  Repay ${ Math.ceil(activeLoan.amount * 0.25)} USDT →
                </button>
                {activeLoan.repaid === 100 && (
                  <button onClick={() => setActiveLoan(null)}
                    className="w-full mt-2 bg-[#7c5cfc] text-white font-black py-3 rounded-xl transition-all text-sm">
                    Loan Cleared — Unstake NFT ✓
                  </button>
                )}
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#6b6b80]">Loan Amount</span>
                    <span className="font-black text-[#00e5c0]">${loanAmount} USDT</span>
                  </div>
                  <input type="range" min={10} max={200} step={10} value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full" />
                  <div className="flex justify-between text-xs text-[#6b6b80] mt-1">
                    <span>$10</span><span>$200</span>
                  </div>
                </div>
                <div className="bg-[#1a1a24] rounded-xl p-4 mb-4 space-y-2">
                  {[
                    { label: "Collateral", val: "ProofStack NFT (Level 5+)" },
                    { label: "Interest", val: "0% — community funded" },
                    { label: "Repayment", val: "Via future bounty earnings" },
                    { label: "Default Penalty", val: "Defaulted badge on NFT" },
                  ].map((r, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-[#6b6b80]">{r.label}</span>
                      <span className="font-semibold text-white text-right max-w-[180px]">{r.val}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setShowConfirm(true)}
                  className="w-full bg-[#00e5c0] hover:bg-[#00c9a8] text-black font-black py-3 rounded-xl transition-all">
                  Stake NFT & Borrow ${loanAmount} →
                </button>
              </div>
            )}
          </div>

          {/* Safety Info */}
          <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-6">
            <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">How It Works</div>
            <div className="space-y-4">
              {[
                { step: "01", title: "Stake your NFT", desc: "Your ProofStack identity NFT is locked in the smart contract as collateral. Level 5+ required.", color: "#7c5cfc" },
                { step: "02", title: "Receive USDT", desc: "Funds are released instantly to your wallet. Use them for courses, hardware, or tools.", color: "#00e5c0" },
                { step: "03", title: "Repay via bounties", desc: "Complete bounties and repay the loan. Your NFT is returned once fully repaid.", color: "#f5a623" },
                { step: "04", title: "Default protection", desc: "If you default, your NFT gets a 'Defaulted' badge. Complete 3 community bounties to clear it.", color: "#ff4d6d" },
              ].map((s, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0"
                    style={{ background: `${s.color}20`, color: s.color }}>
                    {s.step}
                  </div>
                  <div>
                    <div className="text-sm font-bold mb-0.5">{s.title}</div>
                    <div className="text-xs text-[#6b6b80] leading-relaxed">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Resources */}
        <div className="text-xs font-bold text-[#6b6b80] uppercase tracking-widest mb-4">
          Recommended Learning Resources
        </div>
        <div className="grid grid-cols-3 gap-4">
          {resources.map((r, i) => (
            <div key={i} className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-4 hover:border-[#00e5c0] transition-all cursor-pointer">
              <div className="text-xs font-bold text-[#00e5c0] mb-2">{r.tag}</div>
              <div className="font-bold text-sm mb-1">{r.name}</div>
              <div className="text-xs text-[#6b6b80] mb-4">{r.platform}</div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-black text-[#00e5c0]">${r.price}</span>
                <button className="text-xs font-bold bg-[#00e5c0]/10 text-[#00e5c0] px-3 py-1.5 rounded-lg hover:bg-[#00e5c0]/20 transition-all">
                  Use Loan →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setShowConfirm(false)}>
          <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-8 max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-black mb-2">Confirm Loan</h2>
            <p className="text-[#6b6b80] text-sm mb-6">
              You are staking your ProofStack NFT as collateral to borrow <span className="text-[#00e5c0] font-bold">${loanAmount} USDT</span>. Defaulting will mark your NFT permanently.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => { setActiveLoan({ amount: loanAmount, repaid: 0 }); setShowConfirm(false); }}
                className="flex-1 bg-[#00e5c0] text-black font-black py-3 rounded-xl">
                Confirm & Stake →
              </button>
              <button onClick={() => setShowConfirm(false)}
                className="flex-1 bg-[#1a1a24] text-[#6b6b80] font-black py-3 rounded-xl">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}