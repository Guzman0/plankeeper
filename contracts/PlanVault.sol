// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

interface IERC20 {
    function balanceOf(address) external view returns (uint256);
    function decimals() external view returns (uint8);
    function transfer(address, uint256) external returns (bool);
    function transferFrom(address, address, uint256) external returns (bool);
    function approve(address, uint256) external returns (bool);
}

interface IRouter {
    function swapExactTokensForTokens(uint256 amountIn, uint256 minOut, address[] calldata path, address to, uint256 deadline)
        external
        returns (uint256[] memory);
}

interface IFeed {
    function decimals() external view returns (uint8);
    function latestRoundData() external view returns (uint80, int256, uint256, uint256, uint80);
}

/// @title PlanVault
/// @notice Locks a trade plan together with the money for it. Buys METIS when the plan opens and sells
///         when the price feed reaches the stop or target. Anyone can trigger that sale; proceeds always
///         go to the trader. There is no owner, no fee and no way to change a plan.
contract PlanVault {
    enum Result { Open, Target, Stop, Broken }

    struct Plan {
        address trader;
        uint64 openedAt;
        uint32 checkIns;
        uint128 tokens;   // METIS held for this plan (18 decimals)
        uint64 spent;     // USDC put in (6 decimals)
        uint64 returned;  // USDC paid back; 0 if the trader took METIS instead
        uint64 entry;     // feed prices, 8 decimals
        uint64 stop;
        uint64 target;
        uint64 exit;
        uint64 closedAt;
        uint32 lastCheckInDay;
        uint32 tempted;
        Result result;
        string reason;
    }

    struct Note {
        uint64 time;
        bool tempted;
        string text;
    }

    struct Review {
        uint64 time;
        bool again; // would they take this trade again?
        string lesson;
    }

    /// @notice A trader's discipline record. Selling at the stop or the target both count as kept.
    struct Record {
        uint32 opened;
        uint32 kept;
        uint32 broken;
        uint32 streak;
        uint32 best;
        uint32 checkIns;
        uint32 reviews;
    }

    uint256 public constant MIN_AMOUNT = 1e6;       // 1 USDC
    uint256 public constant MAX_AMOUNT = 10e6;      // 10 USDC
    uint256 public constant MAX_TOTAL = 1_000e6;    // most USDC in open plans at once
    uint256 public constant MIN_MOVE_BPS = 300;     // stop and target at least 3% away
    uint256 public constant MAX_STOP_BPS = 5_000;
    uint256 public constant MAX_TARGET_BPS = 20_000;
    uint256 public constant SLIPPAGE_BPS = 300;     // swaps must land within 3% of the feed
    uint256 public constant MAX_PRICE_AGE = 25 hours;
    uint256 public constant MAX_PAGE = 50;

    IERC20 public immutable usdc;
    IERC20 public immutable metis;
    IRouter public immutable router;
    IFeed public immutable feed;

    Plan[] private plans;
    mapping(uint256 => Note[]) private notes;
    mapping(uint256 => Review) private reviews;
    mapping(address => Record) public records;
    uint256 public totalOpen;
    uint256 private unlocked = 1;

    event Opened(uint256 indexed id, address indexed trader, uint256 spent, uint256 tokens, uint256 entry, uint256 stop, uint256 target);
    event Closed(uint256 indexed id, address indexed trader, Result result, uint256 exit, uint256 returned, address by);
    event CheckedIn(uint256 indexed id, address indexed trader, bool tempted, string note);
    event Reviewed(uint256 indexed id, address indexed trader, bool again, string lesson);

    modifier once() {
        require(unlocked == 1, "Busy");
        unlocked = 2;
        _;
        unlocked = 1;
    }

    constructor(IERC20 usdc_, IERC20 metis_, IRouter router_, IFeed feed_) {
        require(usdc_.decimals() == 6 && metis_.decimals() == 18 && feed_.decimals() == 8, "Unexpected decimals");
        (usdc, metis, router, feed) = (usdc_, metis_, router_, feed_);
    }

    /// @param stopBps how far below the entry to sell, in hundredths of a percent
    /// @param targetBps how far above the entry to sell
    /// @param maxEntry highest feed price the trader accepts
    function open(uint256 amount, uint256 stopBps, uint256 targetBps, uint256 maxEntry, string calldata reason)
        external
        once
        returns (uint256 id)
    {
        require(amount >= MIN_AMOUNT && amount <= MAX_AMOUNT, "Use 1 to 10 USDC");
        require(totalOpen + amount <= MAX_TOTAL, "Vault is full");
        require(stopBps >= MIN_MOVE_BPS && stopBps <= MAX_STOP_BPS, "Stop out of range");
        require(targetBps >= MIN_MOVE_BPS && targetBps <= MAX_TARGET_BPS, "Target out of range");
        require(bytes(reason).length > 0 && bytes(reason).length <= 280, "Reason must be 1-280 bytes");
        uint256 entry = price();
        require(entry <= maxEntry, "Price moved up");

        _check(usdc.transferFrom(msg.sender, address(this), amount));
        uint256 tokens = _swap(usdc, metis, amount, (amount * 1e20 / entry) * (10_000 - SLIPPAGE_BPS) / 10_000);

        id = plans.length;
        Plan storage p = plans.push();
        p.trader = msg.sender;
        p.openedAt = uint64(block.timestamp);
        p.tokens = uint128(tokens);
        p.spent = uint64(amount);
        p.entry = uint64(entry);
        p.stop = uint64(entry * (10_000 - stopBps) / 10_000);
        p.target = uint64(entry * (10_000 + targetBps) / 10_000);
        p.reason = reason;
        totalOpen += amount;
        records[msg.sender].opened++;
        emit Opened(id, msg.sender, amount, tokens, entry, p.stop, p.target);
    }

    /// @notice Sell a plan that has reached its stop or target. Anyone can call this.
    function settle(uint256 id) external once {
        Plan storage p = _openPlan(id);
        uint256 now_ = price();
        require(now_ <= p.stop || now_ >= p.target, "Not at the stop or target");
        _sell(id, p, now_ >= p.target ? Result.Target : Result.Stop, now_, _value(p.tokens, now_) * (10_000 - SLIPPAGE_BPS) / 10_000);
    }

    /// @notice Get out early. The plan is recorded as broken.
    function breakPlan(uint256 id, uint256 minReturned) external once {
        Plan storage p = _openPlan(id);
        require(p.trader == msg.sender, "Not your plan");
        _sell(id, p, Result.Broken, _tryPrice(), minReturned);
    }

    /// @notice Last resort: take the METIS itself. Works even if the exchange or price feed is down.
    function withdrawMetis(uint256 id) external once {
        Plan storage p = _openPlan(id);
        require(p.trader == msg.sender, "Not your plan");
        uint256 tokens = p.tokens;
        _close(p, Result.Broken, _tryPrice());
        _check(metis.transfer(msg.sender, tokens));
        emit Closed(id, msg.sender, Result.Broken, p.exit, 0, msg.sender);
    }

    /// @notice Once a day while a plan is open, with an optional note on how the trader feels about it.
    function checkIn(uint256 id, bool tempted, string calldata note) external {
        Plan storage p = _openPlan(id);
        require(p.trader == msg.sender, "Not your plan");
        require(bytes(note).length <= 140, "Note is too long");
        uint32 day = uint32(block.timestamp / 1 days);
        require(p.lastCheckInDay < day, "Already checked in today");
        p.lastCheckInDay = day;
        p.checkIns++;
        if (tempted) p.tempted++;
        records[msg.sender].checkIns++;
        notes[id].push(Note(uint64(block.timestamp), tempted, note));
        emit CheckedIn(id, msg.sender, tempted, note);
    }

    /// @notice Once per plan, after it has closed: what the trader learned.
    function review(uint256 id, bool again, string calldata lesson) external {
        require(id < plans.length, "No such plan");
        Plan storage p = plans[id];
        require(p.trader == msg.sender, "Not your plan");
        require(p.result != Result.Open, "Plan is still open");
        require(reviews[id].time == 0, "Already reviewed");
        require(bytes(lesson).length > 0 && bytes(lesson).length <= 280, "Lesson must be 1-280 bytes");
        reviews[id] = Review(uint64(block.timestamp), again, lesson);
        records[msg.sender].reviews++;
        emit Reviewed(id, msg.sender, again, lesson);
    }

    /// @notice Feed price with 8 decimals. Reverts if it's missing or old.
    function price() public view returns (uint256) {
        (, int256 answer,, uint256 updatedAt,) = feed.latestRoundData();
        require(answer > 0 && answer < int256(uint256(type(uint64).max) / 4), "Bad price");
        require(updatedAt <= block.timestamp && block.timestamp - updatedAt <= MAX_PRICE_AGE, "Price is too old");
        return uint256(answer);
    }

    function planCount() external view returns (uint256) {
        return plans.length;
    }

    function getPlans(uint256 offset, uint256 limit) external view returns (Plan[] memory page) {
        require(limit <= MAX_PAGE, "Page too large");
        uint256 n = offset >= plans.length ? 0 : plans.length - offset;
        if (n > limit) n = limit;
        page = new Plan[](n);
        for (uint256 i = 0; i < n; i++) page[i] = plans[offset + i];
    }

    function getNotes(uint256 id) external view returns (Note[] memory) {
        return notes[id];
    }

    /// @notice Reviews for the same plans as getPlans. `time` is 0 where there isn't one.
    function getReviews(uint256 offset, uint256 limit) external view returns (Review[] memory page) {
        require(limit <= MAX_PAGE, "Page too large");
        uint256 n = offset >= plans.length ? 0 : plans.length - offset;
        if (n > limit) n = limit;
        page = new Review[](n);
        for (uint256 i = 0; i < n; i++) page[i] = reviews[offset + i];
    }

    function _sell(uint256 id, Plan storage p, Result result, uint256 at, uint256 minOut) private {
        uint256 tokens = p.tokens;
        address trader = p.trader;
        _close(p, result, at);
        uint256 out = _swap(metis, usdc, tokens, minOut);
        p.returned = uint64(out);
        _check(usdc.transfer(trader, out));
        emit Closed(id, trader, result, at, out, msg.sender);
    }

    function _close(Plan storage p, Result result, uint256 at) private {
        p.result = result;
        p.exit = uint64(at);
        p.closedAt = uint64(block.timestamp);
        totalOpen -= p.spent;
        Record storage r = records[p.trader];
        if (result == Result.Broken) {
            r.broken++;
            r.streak = 0;
        } else {
            r.kept++;
            r.streak++;
            if (r.streak > r.best) r.best = r.streak;
        }
    }

    function _swap(IERC20 from, IERC20 to, uint256 amount, uint256 minOut) private returns (uint256 got) {
        uint256 before = to.balanceOf(address(this));
        address[] memory path = new address[](2);
        (path[0], path[1]) = (address(from), address(to));
        _check(from.approve(address(router), amount));
        router.swapExactTokensForTokens(amount, minOut, path, address(this), block.timestamp);
        got = to.balanceOf(address(this)) - before;
        require(got > 0 && got >= minOut, "Poor swap price");
    }

    function _tryPrice() private view returns (uint256) {
        try this.price() returns (uint256 p) {
            return p;
        } catch {
            return 0;
        }
    }

    function _value(uint256 tokens, uint256 at) private pure returns (uint256) {
        return tokens * at / 1e20;
    }

    function _openPlan(uint256 id) private view returns (Plan storage p) {
        require(id < plans.length, "No such plan");
        p = plans[id];
        require(p.result == Result.Open, "Plan already closed");
    }

    function _check(bool ok) private pure {
        require(ok, "Transfer failed");
    }
}
