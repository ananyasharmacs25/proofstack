# ProofStack 🔗

> Bridging the Gap Between Code and Capital.

A two-sided talent marketplace where GitHub activity becomes a verified, non-transferable on-chain identity — forever.

## 🏗️ What We Built

ProofStack is a **Polygon-based skill credentialing platform** with two flows:

- **Developer Flow** — GitHub OAuth login → Soulbound NFT minted → Solve bounties → Build Trust Points
- **Employer Flow** — Verified company login → Post bounties → Discover talent by trust score

## 🚀 Live Contracts (Polygon Amoy Testnet)

| Contract | Address |
|----------|---------|
| SoulboundNFT | `0x21743f4aD37464b2c3E9834536f35F4De5Cc75Fc` |
| BountyEscrow | `0x452D595Bb8CE534De259BE312059E8F7319727a8` |
| TrustScore | `0xbd2F317246841b7d382723D4e32d63c815a1b9A5` |

## 🛠️ Tech Stack

- **Frontend** — Next.js 14 + TypeScript + Tailwind CSS
- **Auth** — NextAuth.js (GitHub OAuth)
- **Blockchain** — Polygon Amoy Testnet
- **Smart Contracts** — Solidity (ERC-721 Soulbound NFT)
- **Storage** — IPFS via Pinata

## ⚙️ Setup

1. Clone the repo
2. Install dependencies:
```bash
   npm install
```
3. Create `.env.local`:
```env
   GITHUB_ID=your_github_client_id
   GITHUB_SECRET=your_github_client_secret
   NEXTAUTH_SECRET=your_secret
   NEXTAUTH_URL=http://localhost:3000
   NEXT_PUBLIC_SOULBOUND_ADDRESS=0x21743f4aD37464b2c3E9834536f35F4De5Cc75Fc
   NEXT_PUBLIC_ESCROW_ADDRESS=0x452D595Bb8CE534De259BE312059E8F7319727a8
   NEXT_PUBLIC_TRUST_ADDRESS=0xbd2F317246841b7d382723D4e32d63c815a1b9A5
```
4. Run:
```bash
   npm run dev
```

## 📁 Project Structure

## 💡 Key Features

- **Soulbound NFT Identity** — Non-transferable, evolves with your career
- **Trust Points** — Company-specific loyalty score, not just a global rank
- **Bounty Escrow** — Smart contract locks reward until completion
- **Proof of Rejection** — Even failed attempts build your on-chain record
- **Skill Vault** — DeFi micro-loans for Level 5+ developers
- **AI Talent Discovery** — Employers find devs by trust score + tech stack

## 👥 Team Dcoderz

- Ananya Sharma
- Devansh Raizada

---

Built for **NIT Delhi Hackathon** · Polygon On-Chain Skills Platform Track