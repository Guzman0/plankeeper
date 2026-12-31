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

  // Returns questions to answer before locking. `past` is this trader's closed plans.
  async function review(p, past, openCount) {
    const out = [], risk = Math.abs(p.entry - p.stop), reward = Math.abs(p.target - p.entry), ratio = reward / risk;
    const [now, daily] = await Promise.all([price(p.asset), candles(p.asset, 86400)]);
    const done = daily.slice(1, 21);
    const range = done.slice(0, 14).reduce((s, c) => s + (c[2] - c[1]), 0) / 14;
    const avg = done.reduce((s, c) => s + c[4], 0) / done.length;
    if (ratio < 1.5) out.push(`You're risking ${pct(risk / p.entry)} to make ${pct(reward / p.entry)}. At that ratio you need to be right about ${Math.ceil(100 / (1 + ratio))}% of the time just to break even. Is that realistic?`);
    if (risk < range * 0.5) out.push(`${COINS[p.asset]} has moved about ${pct(range / now)} a day lately, and your stop is only ${pct(risk / p.entry)} away. Normal noise could take you out. Does it need more room?`);
    if (reward > range * 10) out.push(`Your target is about ${Math.round(reward / range)} average days of movement away. How long are you prepared to hold?`);
    if (p.long && now < avg) out.push("You're going long while the price is below its 20-day average. What tells you the trend is turning?");
    if (!p.long && now > avg) out.push("You're going short while the price is above its 20-day average. What tells you the trend is turning?");
    if (Math.abs(p.entry - now) / now > 0.03) out.push(`Your entry is ${pct(Math.abs(p.entry - now) / now)} away from the current price. Are you waiting for it, or was that a typo?`);
    if (p.reason.trim().split(/\s+/).length < 6) out.push("Your reason is very short. What would prove you wrong?");
    const broken = past.slice(-5).filter(x => !judge(x).kept).length;
    if (broken >= 2) out.push(`You broke ${broken} of your last ${Math.min(5, past.length)} plans. What will be different this time?`);
    if (openCount >= 3) out.push(`You already have ${openCount} open plans. Can you follow another one properly?`);
    return { questions: out, ratio, now };
  }

  // What has the market done since the plan was locked?
  async function watch(p) {
    const hours = (Date.now() / 1000 - p.openedAt) / 3600, g = hours < 290 ? 3600 : hours < 1700 ? 21600 : 86400;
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
  return { COINS, price, review, watch, judge };
})();
