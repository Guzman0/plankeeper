// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import "./PlanVault.sol";

interface INetswap {
    function swapExactMetisForTokens(uint256 minOut, address[] calldata path, address to, uint256 deadline) external payable returns (uint256[] memory);
}

contract FakeFeed {
    int256 private answer;
    constructor(int256 a) { answer = a; }
    function set(int256 a) external { answer = a; }
    function decimals() external pure returns (uint8) { return 8; }
    function latestRoundData() external view returns (uint80, int256, uint256, uint256, uint80) {
        return (1, answer, block.timestamp, block.timestamp, 1);
    }
}

/// @notice Never deployed. Its constructor is run as a read-only call (eth_call), so a node rehearses whole plans
///         against the real exchange, tokens and price feed without sending a transaction or spending anything.
contract LiveCheck {
    constructor(IERC20 usdc, IERC20 metis, address router, IFeed feed) payable {
        address[] memory path = new address[](2);
        (path[0], path[1]) = (address(metis), address(usdc));
        INetswap(router).swapExactMetisForTokens{value: msg.value}(0, path, address(this), block.timestamp);
        uint256[7] memory r;
        r[0] = usdc.balanceOf(address(this));

        // Real feed: open, then leave early both ways
        PlanVault v = new PlanVault(usdc, metis, IRouter(router), feed);
        r[1] = v.price();
        usdc.approve(address(v), type(uint256).max);
        v.open(1e6, 500, 1000, type(uint256).max, "check");
        v.checkIn(0, true, "check");
        uint256 before = usdc.balanceOf(address(this));
        v.breakPlan(0, 0);
        r[2] = usdc.balanceOf(address(this)) - before;
        v.open(1e6, 500, 1000, type(uint256).max, "check");
        before = metis.balanceOf(address(this));
        v.withdrawMetis(1);
        r[3] = metis.balanceOf(address(this)) - before;
        v.review(0, false, "check");
        {
            (uint32 opened, uint32 kept, uint32 broken,,, uint32 checkIns, uint32 reviews) = v.records(address(this));
            if (opened == 2 && kept == 0 && broken == 2 && checkIns == 1 && reviews == 1) r[6] = 1;
        }

        // Stand-in feed: make the price fall to the stop, then let the sale go through the real exchange
        FakeFeed fake = new FakeFeed(int256(r[1]));
        v = new PlanVault(usdc, metis, IRouter(router), IFeed(address(fake)));
        usdc.approve(address(v), type(uint256).max);
        v.open(1e6, 300, 1000, type(uint256).max, "check");
        fake.set(int256(r[1] * 9_690 / 10_000));
        before = usdc.balanceOf(address(this));
        v.settle(0);
        r[4] = usdc.balanceOf(address(this)) - before;
        r[5] = metis.balanceOf(address(v)) + usdc.balanceOf(address(v));

        bytes memory out = abi.encode(r);
        assembly { return(add(out, 32), mload(out)) }
    }
}
