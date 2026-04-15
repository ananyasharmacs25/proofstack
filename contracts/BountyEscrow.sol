// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract BountyEscrow {
    enum BountyStatus { Open, InProgress, Completed, Cancelled }

    struct Bounty {
        uint256 id;
        address employer;
        string title;
        uint256 reward;
        uint8 minLevel;
        bool isGated;
        address solver;
        BountyStatus status;
        uint256 createdAt;
    }

    mapping(uint256 => Bounty) public bounties;
    uint256 private _bountyCounter;

    event BountyPosted(uint256 indexed id, address employer, string title, uint256 reward);
    event BountyClaimed(uint256 indexed id, address solver);
    event BountyCompleted(uint256 indexed id, address solver, uint256 reward);
    event BountyCancelled(uint256 indexed id);

    function postBounty(
        string memory title,
        uint8 minLevel,
        bool isGated
    ) external payable {
        require(msg.value > 0, "Reward must be greater than 0");

        _bountyCounter++;
        bounties[_bountyCounter] = Bounty({
            id: _bountyCounter,
            employer: msg.sender,
            title: title,
            reward: msg.value,
            minLevel: minLevel,
            isGated: isGated,
            solver: address(0),
            status: BountyStatus.Open,
            createdAt: block.timestamp
        });

        emit BountyPosted(_bountyCounter, msg.sender, title, msg.value);
    }

    function claimBounty(uint256 bountyId) external {
        Bounty storage bounty = bounties[bountyId];
        require(bounty.status == BountyStatus.Open, "Bounty not open");
        require(bounty.employer != msg.sender, "Employer cannot claim");

        bounty.solver = msg.sender;
        bounty.status = BountyStatus.InProgress;

        emit BountyClaimed(bountyId, msg.sender);
    }

    function completeBounty(uint256 bountyId) external {
        Bounty storage bounty = bounties[bountyId];
        require(bounty.employer == msg.sender, "Only employer can complete");
        require(bounty.status == BountyStatus.InProgress, "Bounty not in progress");

        bounty.status = BountyStatus.Completed;
        
        (bool sent, ) = bounty.solver.call{value: bounty.reward}("");
        require(sent, "Payment failed");

        emit BountyCompleted(bountyId, bounty.solver, bounty.reward);
    }

    function cancelBounty(uint256 bountyId) external {
        Bounty storage bounty = bounties[bountyId];
        require(bounty.employer == msg.sender, "Only employer can cancel");
        require(bounty.status == BountyStatus.Open, "Cannot cancel");

        bounty.status = BountyStatus.Cancelled;

        (bool sent, ) = msg.sender.call{value: bounty.reward}("");
        require(sent, "Refund failed");

        emit BountyCancelled(bountyId);
    }

    function getBounty(uint256 bountyId) external view returns (Bounty memory) {
        return bounties[bountyId];
    }

    function getTotalBounties() external view returns (uint256) {
        return _bountyCounter;
    }
}