// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SoulboundNFT {
    struct Identity {
        uint256 tokenId;
        address owner;
        string githubUsername;
        uint8 level;
        uint256 trustPoints;
        bool defaulted;
        uint256 mintedAt;
    }

    mapping(address => Identity) public identities;
    mapping(address => bool) public hasMinted;
    uint256 private _tokenIdCounter;

    event Minted(address indexed owner, uint256 tokenId, string githubUsername);
    event LevelUp(address indexed owner, uint8 newLevel);
    event DefaultMarked(address indexed owner);

    function mint(string memory githubUsername) external {
        require(!hasMinted[msg.sender], "Already has identity");
        
        _tokenIdCounter++;
        identities[msg.sender] = Identity({
            tokenId: _tokenIdCounter,
            owner: msg.sender,
            githubUsername: githubUsername,
            level: 1,
            trustPoints: 0,
            defaulted: false,
            mintedAt: block.timestamp
        });
        hasMinted[msg.sender] = true;

        emit Minted(msg.sender, _tokenIdCounter, githubUsername);
    }

    function levelUp(address user, uint8 newLevel) external {
        require(hasMinted[user], "No identity found");
        require(newLevel > identities[user].level, "New level must be higher");
        identities[user].level = newLevel;
        emit LevelUp(user, newLevel);
    }

    function markDefault(address user) external {
        require(hasMinted[user], "No identity found");
        identities[user].defaulted = true;
        emit DefaultMarked(user);
    }

    function getIdentity(address user) external view returns (Identity memory) {
        return identities[user];
    }

    // Soulbound — transfer blocked
    function transfer(address, uint256) external pure {
        revert("Soulbound: non-transferable");
    }
}