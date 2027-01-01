// The PlanKeeper agent: reads live market data, questions a plan, watches it and judges the result.
// It is rule-based, so every message can be traced to a check below.
window.Agent = (() => {
  const COINS = ["BTC", "ETH", "SOL"], CB = "https://api.exchange.coinbase.com/products/", BN = "https://data-api.binance.vision/api/v3/";
  const SPANS = { 3600: "1h", 21600: "6h", 86400: "1d" };
  const get = async url => { const r = await fetch(url, { signal: AbortSignal.timeout(6000) }); if (!r.ok) throw new Error("Prices aren't loading right now."); return r.json(); };
  // Coinbase first, Binance's public data feed if Coinbase can't be reached
  const price = i => get(CB + COINS[i] + "-USD/ticker").catch(() => get(BN + "ticker/price?symbol=" + COINS[i] + "USDT")).then(r => Number(r.price));
  // [time, low, high, open, close], newest first
  const candles = (i, g) => get(CB + COINS[i] + "-USD/candles?granularity=" + g).catch(async () =>
    (await get(BN + "klines?symbol=" + COINS[i] + "USDT&interval=" + SPANS[g] + "&limit=300")).map(k => [k[0] / 1000, +k[3], +k[2], +k[1], +k[4]]).reverse());
  const pct = x => (x * 100).toFixed(1) + "%";

  // Run every check on a new plan. `past` is this trader's closed plans, oldest first.
  async function review(p, past, openCount) {
    const risk = Math.abs(p.entry - p.stop), reward = Math.abs(p.target - p.entry), ratio = reward / risk, coin = COINS[p.asset];
    const [now, daily] = await Promise.all([price(p.asset), candles(p.asset, 86400)]);
    const done = daily.slice(1, 21), range = done.slice(0, 14).reduce((s, c) => s + (c[2] - c[1]), 0) / 14;
    const avg = done.reduce((s, c) => s + c[4], 0) / done.length, away = Math.abs(p.entry - now) / now, withTrend = p.long === now >= avg;
    const recent = past.slice(-5), broken = recent.filter(x => !judge(x).kept).length, checks = [];
    const check = (name, ok, good, ask) => checks.push({ name, ok, text: ok ? good : ask });
    check("Reward against risk", ratio >= 1.5, `You stand to make ${ratio.toFixed(1)} times what you risk.`,
      `You're risking ${pct(risk / p.entry)} to make ${pct(reward / p.entry)}. You'd need to be right about ${Math.ceil(100 / (1 + ratio))}% of the time just to break even. Is that realistic?`);
    check("Room to breathe", risk >= range * 0.5, `Your stop is ${pct(risk / p.entry)} away. ${coin} moves about ${pct(range / now)} a day.`,
      `${coin} has moved about ${pct(range / now)} a day lately, and your stop is only ${pct(risk / p.entry)} away. Normal noise could take you out. Does it need more room?`);
    check("Reachable target", reward <= range * 10, `Your target is about ${Math.max(1, Math.round(reward / range))} average day${Math.round(reward / range) > 1 ? "s" : ""} of movement away.`,
      `Your target is about ${Math.round(reward / range)} average days of movement away. How long are you prepared to hold?`);
    check("Direction", withTrend, `You're trading with the 20-day average.`,
      `You're going ${p.long ? "long while the price is below" : "short while the price is above"} its 20-day average. What tells you the trend is turning?`);
    check("Entry", away <= 0.03, `Your entry is close to the current price.`, `Your entry is ${pct(away)} from the current price. Are you waiting for it, or was that a slip?`);
    check("Your reason", p.reason.trim().split(/\s+/).length >= 6, "You've written down why.", "Your reason is very short. What would prove you wrong?");
    if (past.length) check("Your record", broken < 2, `You kept ${recent.length - broken} of your last ${recent.length}.`, `You broke ${broken} of your last ${recent.length} plans. What will be different this time?`);
    if (openCount >= 3) check("Open plans", false, "", `You already have ${openCount} open plans. Can you follow another one properly?`);
    return { checks, ratio, now };
  }

  const span = p => { const h = (Date.now() / 1000 - p.openedAt) / 3600; return h < 290 ? 3600 : h < 1700 ? 21600 : 86400; };

  // If the plan had been left alone, what would it have done? null means it's still undecided.
  async function leftAlone(p) {
    const seen = (await candles(p.asset, span(p))).filter(c => c[0] >= p.openedAt).sort((a, b) => a[0] - b[0]);
    for (const [, low, high] of seen) {
      const stop = p.long ? low <= p.stop : high >= p.stop, target = p.long ? high >= p.target : low <= p.target;
      if (stop && target) return { unclear: true };
      if (stop || target) return { target, multiple: target ? Math.abs(p.target - p.entry) / Math.abs(p.entry - p.stop) : -1 };
    }
    return null;
  }
  // Result of a closed plan, as a multiple of what was risked
  const multiple = p => (p.exit - p.entry) * (p.long ? 1 : -1) / Math.abs(p.entry - p.stop);

  // What has the market done since the plan was locked?
  async function watch(p) {
    const g = span(p);
    const [now, all] = await Promise.all([price(p.asset), candles(p.asset, g)]);
    const seen = all.filter(c => c[0] >= p.openedAt).sort((a, b) => a[0] - b[0]);
    for (const [t, low, high] of seen.concat([[Date.now() / 1000, now, now]])) {
      const stop = p.long ? low <= p.stop : high >= p.stop, target = p.long ? high >= p.target : low <= p.target;
      if (!stop && !target) continue;
      const when = new Date(t * 1000).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
      if (stop && target) return { alert: true, now, text: `The price touched both your stop and your target around ${when}. Check your trade and close the plan.` };
      return { alert: true, now, text: stop ? `Your stop was hit around ${when}. You said you'd get out here.` : `Your target was hit around ${when}. You said you'd take profit here.` };
    }
    const move = (now - p.entry) / p.entry * (p.long ? 1 : -1);
    return { alert: false, now, text: `Neither your stop nor your target has been hit. The price is ${pct(Math.abs(move))} ${move >= 0 ? "in your favour" : "against you"} from entry. Leave the plan alone.` };
  }

  // Judge a closed plan from its on-chain numbers. 1% tolerance for slippage.
  function judge(p) {
    const s = p.long ? 1 : -1, tol = p.entry * 0.01;
    if ((p.exit - p.target) * s >= -tol) return { kept: true, text: "Kept: took profit at the target" };
    if ((p.exit - p.stop) * s < -tol) return { kept: false, text: "Broken: held past the stop" };
    if ((p.exit - p.stop) * s <= tol) return { kept: true, text: "Kept: got out at the stop" };
    return { kept: false, text: "Broken: closed before the stop or target" };
  }
  return { COINS, price, candles, review, watch, judge, leftAlone, multiple, span };
})();
