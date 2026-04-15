import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("ProofStack", (m) => {
  const soulbound = m.contract("SoulboundNFT");
  const escrow = m.contract("BountyEscrow");
  const trust = m.contract("TrustScore");

  return { soulbound, escrow, trust };
});