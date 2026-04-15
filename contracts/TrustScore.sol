// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract TrustScore {
    enum Tier { None, Bronze, Silver, Gold }

    struct CompanyTrust {
        uint256 points;
        uint256 bountiesCompleted;
        Tier tier;
        bool exists;
    }

    // developer => company => trust data
    mapping(address => mapping(address => CompanyTrust)) public trustScores;
    
    // developer => list of companies they worked with
    mapping(address => address[]) public developerCompanies;

    event TrustPointsAdded(address indexed developer, address indexed company, uint256 points, Tier newTier);
    event TierUpgraded(address indexed developer, address indexed company, Tier newTier);

    function addTrustPoints(
        address developer,
        address company,
        uint256 points
    ) external {
        CompanyTrust storage trust = trustScores[developer][company];
        
        if (!trust.exists) {
            trust.exists = true;
            developerCompanies[developer].push(company);
        }

        trust.points += points;
        trust.bountiesCompleted += 1;
        trust.tier = _calculateTier(trust.points);

        emit TrustPointsAdded(developer, company, points, trust.tier);
    }

    function _calculateTier(uint256 points) internal pure returns (Tier) {
        if (points >= 100) return Tier.Gold;
        if (points >= 50) return Tier.Silver;
        if (points >= 20) return Tier.Bronze;
        return Tier.None;
    }

    function getTrust(
        address developer,
        address company
    ) external view returns (CompanyTrust memory) {
        return trustScores[developer][company];
    }

    function getCompanies(
        address developer
    ) external view returns (address[] memory) {
        return developerCompanies[developer];
    }

    function getTierName(Tier tier) external pure returns (string memory) {
        if (tier == Tier.Gold) return "Gold";
        if (tier == Tier.Silver) return "Silver";
        if (tier == Tier.Bronze) return "Bronze";
        return "None";
    }
}