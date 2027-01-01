// Money plans: the plan and the USDC for it are locked together in PlanVault. Hidden until config.js has its address.
(() => {
  if (!ethers.isAddress(C.vault)) return;
  const VAULT = ["function open(uint256,uint256,uint256,uint256,string) returns (uint256)", "function settle(uint256)", "function breakPlan(uint256,uint256)", "function withdrawMetis(uint256)", "function checkIn(uint256,bool,string)", "function review(uint256,bool,string)", "function getNotes(uint256) view returns (tuple(uint64 time,bool tempted,string text)[])", "function getReviews(uint256,uint256) view returns (tuple(uint64 time,bool again,string lesson)[])", "function records(address) view returns (uint32 opened,uint32 kept,uint32 broken,uint32 streak,uint32 best,uint32 checkIns,uint32 reviews)",
    "function price() view returns (uint256)", "function planCount() view returns (uint256)", "function totalOpen() view returns (uint256)",
    "function getPlans(uint256,uint256) view returns (tuple(address trader,uint64 openedAt,uint32 checkIns,uint128 tokens,uint64 spent,uint64 returned,uint64 entry,uint64 stop,uint64 target,uint64 exit,uint64 closedAt,uint32 lastCheckInDay,uint32 tempted,uint8 result,string reason)[])",
    "error Error(string)"];
  const TOKEN = ["function balanceOf(address) view returns (uint256)", "function allowance(address,address) view returns (uint256)", "function approve(address,uint256) returns (bool)"];
  const ROUTER = ["function getAmountsIn(uint256,address[]) view returns (uint256[])", "function getAmountsOut(uint256,address[]) view returns (uint256[])", "function swapMetisForExactTokens(uint256,address[],address,uint256) payable returns (uint256[])"];
  const rpc = reader.runner, vault = new ethers.Contract(C.vault, VAULT, rpc), usdc = new ethers.Contract(C.usdc, TOKEN, rpc), router = new ethers.Contract(C.router, ROUTER, rpc);
  const price3 = n => "$" + n.toFixed(n < 10 ? 3 : 2), coins = n => n.toLocaleString("en-US", { maximumFractionDigits: 3 }) + " METIS", RESULTS = ["open", "target", "stop", "broken"];
  const number = id => { const n = Number($(id).value.replace(/[$%,\s]/g, "")); return n > 0 ? n : NaN; };
  let now = null, list = [], balance = null, draft = null, record = null; const notes = new Map(), bytes = t => new TextEncoder().encode(t).length, day = t => new Date(t * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

  document.querySelectorAll(".with-vault").forEach(n => { n.hidden = false; }); document.querySelectorAll(".no-vault").forEach(n => { n.hidden = true; });
  $("mContract").href = C.explorer + "/address/" + C.vault;

  /* One or more transactions, with the app's shared status line */
  async function act(steps, done) {
    if (busy) return false; busy = true; document.body.classList.add("busy"); let fine = false;
    try { say("Check your wallet…", true); await connect(); await steps(async (note, tx) => { say(note, true); const t = await tx(); say("Sent. Waiting for Metis to confirm…", true); return t.wait(); }); say(done()); fine = true; } catch (e) { say(plainError(e)); }
    busy = false; document.body.classList.remove("busy"); await refresh(); return fine;
  }
  const mine = () => vault.connect(signer);
  // Swaps can need more gas by the time they land, so leave room. Unused gas isn't charged.
  const roomy = async (c, method, ...args) => { const o = typeof args[args.length - 1] === "object" && !Array.isArray(args[args.length - 1]) ? args.pop() : {}; return c[method](...args, { ...o, gasLimit: await c[method].estimateGas(...args, o) * 13n / 10n }); };

  async function refresh() {
    try {
      const who = me, [p, total, bal, rec] = await Promise.all([vault.price().catch(() => null), vault.planCount(), who ? usdc.balanceOf(who) : null, who ? vault.records(who) : null]);
      now = p === null ? null : Number(p) / 1e8; balance = bal === null ? null : Number(bal) / 1e6;
      record = rec && { kept: Number(rec.kept), broken: Number(rec.broken), streak: Number(rec.streak), best: Number(rec.best), checkIns: Number(rec.checkIns), reviews: Number(rec.reviews) };
      const all = []; for (let o = 0; o < Number(total); o += 50) { const [page, said] = await Promise.all([vault.getPlans(o, 50), vault.getReviews(o, 50)]); page.forEach((x, i) => all.push({ review: said[i] && said[i].time ? { again: said[i].again, lesson: said[i].lesson } : null, id: o + i, trader: x.trader, openedAt: Number(x.openedAt), checkIns: Number(x.checkIns), tokens: Number(ethers.formatEther(x.tokens)), raw: x.tokens, spent: Number(x.spent) / 1e6, returned: Number(x.returned) / 1e6,
        entry: Number(x.entry) / 1e8, stop: Number(x.stop) / 1e8, target: Number(x.target) / 1e8, exit: Number(x.exit) / 1e8, lastDay: Number(x.lastCheckInDay), tempted: Number(x.tempted), result: RESULTS[Number(x.result)], reason: x.reason })); }
      // Notes are only read again when a plan has a new check-in
      await Promise.all(all.filter(x => x.trader === who && x.checkIns && (notes.get(x.id) || []).length < x.checkIns).map(async x => { notes.set(x.id, (await vault.getNotes(x.id)).map(n => ({ time: Number(n.time), tempted: n.tempted, text: n.text }))); }));
      list = all; draw();
    } catch (e) { if (!list.length) $("mAll").replaceChildren(el("p", "soft", "Couldn't load the money plans. Refresh to try again.")); }
  }

  const due = p => now !== null && p.result === "open" && (now <= p.stop || now >= p.target);
  const outcome = p => p.result === "broken" ? (p.returned ? "Broken: left early with " + usd(p.returned) : "Broken: took the METIS out") : (p.result === "target" ? "Kept: sold at the target for " : "Kept: sold at the stop for ") + usd(p.returned);
  const typing = () => { const a = document.activeElement; return $("mMine").contains(a) && /INPUT|TEXTAREA/.test(a.tagName) || [...$("mMine").querySelectorAll("input:not([type=radio]), textarea")].some(x => x.value); };
  function diary(p) {
    const all = (notes.get(p.id) || []).filter(n => n.text || n.tempted); if (!all.length) return null;
    return el("ul", "diary", ...all.map(n => el("li", "", el("b", "", day(n.time) + (n.tempted ? ", tempted" : "")), n.text ? el("span", "", n.text) : null)));
  }
  function reviewForm(p) {
    const text = el("textarea"), f = el("form", "review", el("label", "", "What did this plan teach you? It's public.", text)), acts = el("div", "actions"); text.rows = 2; text.maxLength = 280;
    const save = async again => { const t = text.value.trim(); if (!t) return say("Write down one thing you learned."); if (bytes(t) > 280) return say("Your review is too long.");
      if (await act(run => run("Approve saving your review…", () => roomy(mine(), "review", p.id, again, t)), () => "Review saved to your record.")) { text.value = ""; draw(); } };
    for (const [t, again] of [["I'd take it again", true], ["I wouldn't take it again", false]]) { const b = el("button", "", t); b.type = "button"; b.onclick = () => save(again); acts.append(b); }
    f.onsubmit = e => e.preventDefault(); f.append(acts); return f;
  }
  function moneyCard(p) {
    const c = el("article", "card", el("div", "row", el("h3", "", usd(p.spent) + " on METIS"), el("span", "soft", ago(p.openedAt))), el("p", "soft", "“" + p.reason + "”")), s = gauge(p, p.result === "open" ? now : p.exit);
    c.append(s.g, el("div", "ends", el("span", "", "Stop " + price3(p.stop)), el("span", "", "Bought at " + price3(p.entry)), el("span", "", "Target " + price3(p.target))));
    if (p.result !== "open") { c.append(el("p", p.result === "broken" ? "down" : "up", outcome(p) + (p.returned ? " from " + usd(p.spent) : ""))); const d = diary(p); if (d) c.append(d);
      c.append(p.review ? el("p", "", "You learned: “" + p.review.lesson + "” " + (p.review.again ? "You'd take it again." : "You wouldn't take it again.")) : reviewForm(p)); return c; }
    const hit = due(p), worth = now === null ? null : p.tokens * now;
    c.append(el("p", hit ? "agentline alert" : "agentline", now === null ? "The price feed isn't up to date. Your METIS is safe in the contract." : hit ? "The price is at your " + (now <= p.stop ? "stop" : "target") + ". The agent will sell this shortly, or you can do it now." : "Holding " + coins(p.tokens) + ", worth about " + usd(worth) + ". Leave the plan alone."));
    const acts = el("div", "actions"), button = (t, f, cls) => { const b = el("button", cls || "", t); b.type = "button"; b.onclick = f; acts.append(b); return b; };
    if (hit) button("Sell now", () => sellNow(p), "primary");
    else if (p.lastDay < today()) {
      const note = el("input"); note.maxLength = 140; note.placeholder = "How do you feel about it today? (optional)"; note.setAttribute("aria-label", "Public note for today"); c.append(note);
      const check = async (tempted, done) => { const t = note.value.trim(); if (bytes(t) > 140) return say("Your note is too long."); if (await act(run => run("Check your wallet…", () => roomy(mine(), "checkIn", p.id, tempted, t)), () => done)) { note.value = ""; draw(); } };
      button("Still on plan", () => check(false, "Checked in. Keep going.")); button("Tempted to break it", () => check(true, "Logged. Read your reason again before you touch anything."));
    }
    else acts.append(el("span", "soft", "Checked in today. Come back tomorrow."));
    const more = el("details", "", el("summary", "", "Leave this plan early")), out = el("div", "actions");
    const leave = el("button", "", "Sell now and break the plan"), take = el("button", "", "Take the METIS and break the plan"); leave.type = take.type = "button";
    leave.onclick = () => breakIt(p); take.onclick = () => act(run => run("Approve taking your METIS out…", () => roomy(mine(), "withdrawMetis", p.id)), () => coins(p.tokens) + " sent to your wallet. This plan is recorded as broken.");
    out.append(leave, take); more.append(el("p", "soft", "Your public record will show this plan as broken, and that can't be undone. Use the second button if the exchange isn't working."), out);
    c.append(acts); const d = diary(p); if (d) c.append(d); c.append(more); return c;
  }
  const sellNow = p => act(run => run("Approve the sale…", () => roomy(mine(), "settle", p.id)), () => "Sold. The USDC went to the trader's wallet.");
  const breakIt = p => act(async run => {
    const quote = (await router.getAmountsOut(p.raw, [C.metis, C.usdc]))[1];
    await run("Selling now returns about " + usd(Number(quote) / 1e6) + ". Approve it in your wallet…", () => roomy(mine(), "breakPlan", p.id, quote * 98n / 100n));
  }, () => "Sold and sent to your wallet. This plan is recorded as broken.");

  function draw() {
    $("mPrice").textContent = now === null ? "Not available" : price3(now); sums();
    $("mWallet").textContent = !me ? "Sign in to see your USDC." : balance === null ? "" : "You have " + usd(balance) + " of USDC on Metis." + (balance < 1 ? " You need at least $1 to lock a money plan. You can swap some of your METIS for it here, but keep a little METIS for fees." : "");
    $("mSwap").hidden = !me || balance === null || balance >= 1;
    const own = list.filter(p => p.trader === me).sort((a, b) => (b.result === "open") - (a.result === "open") || b.id - a.id), closed = record ? record.kept + record.broken : 0;
    $("mScore").textContent = !me ? "Sign in to see yours." : !own.length ? "None yet. Your first one shows up here." : closed ? "You kept " + record.kept + " of " + closed + " closed plan" + (closed > 1 ? "s" : "") + ". Metis keeps this record, and nobody can edit it." : "Close your first plan to start your record.";
    $("mFacts").hidden = !record || !own.length; if (record) $("mFacts").replaceChildren(...[["Kept in a row", record.streak], ["Best run", record.best], ["Check-ins", record.checkIns], ["Reviews", record.reviews]].map(([k, v]) => el("div", "", el("dt", "", k), el("dd", "", String(v)))));
    if (!$("mMine").querySelector("details[open]") && !typing()) $("mMine").replaceChildren(...own.map(moneyCard));
    const others = list.slice().reverse().slice(0, 30);
    $("mAll").replaceChildren(...(others.length ? others.map(p => {
      const t = el("div", "ticket", el("div", "row", el("b", "", usd(p.spent) + " on METIS"), el("span", p.result === "open" ? "soft" : p.result === "broken" ? "down" : "up", p.result === "open" ? ago(p.openedAt) : p.result === "broken" ? "Broken" : "Kept")), gauge(p, p.result === "open" ? now : p.exit).g, el("div", "row soft", el("span", "", p.trader === me ? "You" : short(p.trader)), el("span", "", p.result === "open" ? "" : p.returned ? "Got back " + usd(p.returned) : "Took METIS")), p.review ? el("p", "soft lesson", "Learned: “" + p.review.lesson + "”") : null);
      if (due(p) && p.trader !== me) { const b = el("button", "", "Sell now for them"); b.type = "button"; b.onclick = () => sellNow(p); t.append(el("div", "actions", b)); } return t;
    }) : [el("p", "soft", "No money plans yet.")]));
  }
  function sums() {
    const a = number("mAmount"), s = number("mStop"), t = number("mTarget");
    $("mSums").textContent = [a, s, t].some(Number.isNaN) ? "" : "About " + usd(a * s / 100 + a * .006) + " to lose or " + usd(a * t / 100 - a * .006) + " to make, after exchange fees" + (now ? ". Sells at " + price3(now * (1 - s / 100)) + " or " + price3(now * (1 + t / 100)) : "") + ".";
  }

  /* Plan form */
  const stale = () => { draft = null; $("mReview").hidden = true; $("mAsk").hidden = false; sums(); };
  ["mAmount", "mStop", "mTarget", "mReason"].forEach(i => { $(i).oninput = stale; });
  $("mForm").onsubmit = e => {
    e.preventDefault(); if (busy) return;
    const p = { amount: number("mAmount"), stop: number("mStop"), target: number("mTarget"), reason: $("mReason").value.trim() };
    if (!(p.amount >= 1 && p.amount <= 10)) return say("Use between 1 and 10 USDC.");
    if (!(p.stop >= 3 && p.stop <= 50)) return say("Your stop has to be 3% to 50% below the price.");
    if (!(p.target >= 3 && p.target <= 200)) return say("Your target has to be 3% to 200% above the price.");
    if (!p.reason) return say("Write down why you're taking this trade.");
    if (new TextEncoder().encode(p.reason).length > 280) return say("Your reason is too long.");
    if (now === null) return say("The price feed isn't up to date, so the contract won't open plans right now.");
    say(""); draft = p; $("mAsk").hidden = true; $("mReview").hidden = false;
    const ratio = p.target / p.stop, own = list.filter(x => x.trader === me), last = own.filter(x => x.result !== "open").slice(-5), broken = last.filter(x => x.result === "broken").length, open = own.filter(x => x.result === "open").length, checks = [], check = (n, ok, good, ask) => checks.push([n, ok, ok ? good : ask]);
    check("Reward against risk", ratio >= 1.5, `You stand to make ${ratio.toFixed(1)} times what you risk.`, `You're risking ${p.stop}% to make ${p.target}%. You'd need to be right about ${Math.ceil(100 / (1 + ratio))}% of the time just to break even, before fees. Is that realistic?`);
    check("Room to breathe", p.stop >= 5, `Your stop is ${p.stop}% away.`, `Your stop is only ${p.stop}% away. METIS can move that much in a day. Does it need more room?`);
    check("Your reason", p.reason.split(/\s+/).length >= 6, "You've written down why.", "Your reason is very short. What would prove you wrong?");
    if (balance) check("Share of your USDC", p.amount <= balance / 2, "You're keeping more than you're locking.", `This is ${Math.min(100, Math.round(p.amount / balance * 100))}% of your USDC on Metis. Would losing part of it matter to you?`);
    if (last.length) check("Your record", broken < 2, `You kept ${last.length - broken} of your last ${last.length}.`, `You broke ${broken} of your last ${last.length} money plans. What will be different this time?`);
    if (open >= 3) check("Open plans", false, "", `You already have ${open} open money plans. Do you need another one?`);
    $("mChecks").replaceChildren(...checks.map(([n, ok, t]) => el("li", ok ? "ok" : "ask", el("b", "", n), el("span", "", t)))); const q = checks.filter(c => !c[1]).length;
    $("mVerdict").textContent = q ? (q === 1 ? "One question" : q + " questions") + " to answer before you lock this." : "Nothing here trips my checks. That doesn't mean it will win.";
  };
  holdToConfirm($("mLock"), async () => {
    const p = draft; if (!p) return; const amount = BigInt(Math.round(p.amount * 1e6));
    const fine = await act(async run => {
      if (await usdc.balanceOf(me) < amount) throw new Error("NEED_USDC");
      if (await usdc.allowance(me, C.vault) < amount) await run("Step 1 of 2: let the contract take " + usd(p.amount) + " of USDC…", () => roomy(usdc.connect(signer), "approve", C.vault, amount));
      const top = await vault.price() * 101n / 100n;
      await run("Lock the plan and the money…", () => roomy(mine(), "open", amount, Math.round(p.stop * 100), Math.round(p.target * 100), top, p.reason));
    }, () => "Locked. The contract is holding your METIS. Your only job is to follow the plan.");
    if (fine) { ["mAmount", "mStop", "mTarget", "mReason", "mText"].forEach(i => { $(i).value = ""; }); $("mSaid").textContent = ""; stale(); $("mMine").scrollIntoView({ block: "center" }); }
  });
  $("mSwap").onsubmit = e => {
    e.preventDefault(); const n = number("mSwapAmount"); if (!(n >= 1 && n <= 50)) return say("Choose between 1 and 50 USDC.");
    act(async run => {
      const out = BigInt(Math.round(n * 1e6)), path = [C.metis, C.usdc], most = (await router.getAmountsIn(out, path))[0] * 102n / 100n;
      // Don't swap at a price far from the feed
      if (Number(ethers.formatEther(most)) * Number(await vault.price()) / 1e8 > n * 1.06) throw new Error("Poor swap price");
      if (await rpc.getBalance(me) < most + 5n * 10n ** 16n) throw new Error("NEED_METIS");
      await run("Approve swapping up to " + coins(Number(ethers.formatEther(most))) + "…", () => roomy(router.connect(signer), "swapMetisForExactTokens", out, path, me, Math.floor(Date.now() / 1000) + 600, { value: most }));
    }, () => "Done. You now have USDC for a money plan.");
  };

  /* AI helper: turns a sentence into the form and asks questions. It never sends anything to a wallet. */
  fetch("/api/plan").then(r => r.ok ? r.json() : {}).then(r => { $("mTalk").hidden = r.on !== true; }).catch(() => {});
  $("mFill").onclick = async () => {
    const text = $("mText").value.trim(); if (text.length < 8) return say("Tell me a bit more about the trade first."); const b = $("mFill"), said = $("mSaid"); b.disabled = true; said.textContent = "Reading your plan…";
    try {
      const r = await fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, price: now }), signal: AbortSignal.timeout(25000) });
      if (!r.ok) throw new Error(r.status === 429 ? "The AI is busy. Wait a minute, or fill in the plan yourself." : "The AI isn't available right now. You can fill in the plan yourself.");
      const a = await r.json(); for (const [id, v] of [["mAmount", a.amount], ["mStop", a.stop], ["mTarget", a.target], ["mReason", a.reason]]) $(id).value = v === null || v === undefined ? "" : v;
      stale(); said.replaceChildren(...["I filled in what you told me. Check every number, because AI can get things wrong.", ...a.questions].map((t, i) => el("span", "", (i ? " " : "") + t)));
    } catch (e) { said.textContent = /AI/.test(e.message) ? e.message : "The AI isn't available right now. You can fill in the plan yourself."; }
    b.disabled = false;
  };

  const visible = () => !document.querySelector("[data-view=money]").hidden;
  addEventListener("hashchange", () => { if (visible()) refresh(); }); setInterval(() => { if (!busy && !document.hidden && visible()) refresh(); }, 30000);
  route(); refresh(); new MutationObserver(() => refresh()).observe($("connect"), { childList: true });
})();
