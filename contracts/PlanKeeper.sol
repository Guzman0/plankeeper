// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

/// @title PlanKeeper
/// @notice A public record of trade plans: what a trader said they would do, and what they did.
///         Holds no funds and has no owner. A locked plan can't be edited or deleted.
contract PlanKeeper {
    uint8 public constant ASSETS = 3; // 0 = BTC, 1 = ETH, 2 = SOL
    uint256 public constant MAX_PAGE = 100;

    struct Plan {
        address trader;
        uint8 asset;
        bool long;
        uint64 openedAt;
        uint64 closedAt; // 0 while open
        uint64 entry; // prices are US dollars with 6 decimals
        uint64 stop;
        uint64 target;
        uint64 exit; // reported by the trader
        uint32 checkIns;
        uint32 lastCheckInDay;
        uint32 tempted; // check-ins where the trader felt like breaking the plan
        string reason;
    }

    Plan[] private plans;
    mapping(address => string) public handleOf;

    event Locked(uint256 indexed id, address indexed trader, uint8 indexed asset, bool long);
    event CheckedIn(uint256 indexed id, address indexed trader, bool tempted);
    event Closed(uint256 indexed id, address indexed trader, uint64 exit);
    event HandleSet(address indexed trader, string handle);

    function lock(uint8 asset, bool long, uint64 entry, uint64 stop, uint64 target, string calldata reason)
        external
        returns (uint256 id)
    {
        require(asset < ASSETS, "Unknown coin");
        require(stop > 0 && target > 0, "Missing price");
        require(long ? stop < entry && entry < target : target < entry && entry < stop, "Stop or target on wrong side");
        require(bytes(reason).length > 0 && bytes(reason).length <= 280, "Reason must be 1-280 bytes");
        id = plans.length;
        plans.push(
            Plan(msg.sender, asset, long, uint64(block.timestamp), 0, entry, stop, target, 0, 0, 0, 0, reason)
        );
        emit Locked(id, msg.sender, asset, long);
    }

    /// @notice Once a day while a plan is open: still following it, or tempted to break it?
    function checkIn(uint256 id, bool tempted) external {
        Plan storage p = _open(id);
        uint32 day = uint32(block.timestamp / 1 days);
        require(p.lastCheckInDay < day, "Already checked in today");
        p.lastCheckInDay = day;
        p.checkIns++;
        if (tempted) p.tempted++;
        emit CheckedIn(id, msg.sender, tempted);
    }

    function close(uint256 id, uint64 exit) external {
        Plan storage p = _open(id);
        require(exit > 0, "Missing price");
        p.exit = exit;
        p.closedAt = uint64(block.timestamp);
        emit Closed(id, msg.sender, exit);
    }

    function setHandle(string calldata handle) external {
        require(bytes(handle).length <= 32, "Name too long");
        handleOf[msg.sender] = handle;
        emit HandleSet(msg.sender, handle);
    }

    function planCount() external view returns (uint256) {
        return plans.length;
    }

    function getPlans(uint256 offset, uint256 limit)
        external
        view
        returns (Plan[] memory page, string[] memory handles)
    {
        require(limit <= MAX_PAGE, "Page too large");
        uint256 n = offset >= plans.length ? 0 : plans.length - offset;
        if (n > limit) n = limit;
        page = new Plan[](n);
        handles = new string[](n);
        for (uint256 i = 0; i < n; i++) {
            page[i] = plans[offset + i];
            handles[i] = handleOf[page[i].trader];
        }
    }

    function _open(uint256 id) private view returns (Plan storage p) {
        require(id < plans.length, "No such plan");
        p = plans[id];
        require(p.trader == msg.sender, "Not your plan");
        require(p.closedAt == 0, "Plan already closed");
    }
}
