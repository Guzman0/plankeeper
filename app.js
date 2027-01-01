const C = window.DAPP, $ = id => document.getElementById(id), live = ethers.isAddress(C.contract);
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter(k => k !== null && k !== undefined)); return n; };
const reader = live ? new ethers.Contract(C.contract, ARTIFACT.abi, new ethers.JsonRpcProvider(C.rpc, C.chainId, { staticNetwork: true })) : null;
const usd = n => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
const units = n => BigInt(Math.round(n * 1e6)), short = a => a.slice(0, 6) + "…" + a.slice(-4);
const times = n => Math.abs(n).toFixed(1) + " times", today = () => Math.floor(Date.now() / 86400000);
const memory = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
let me = null, signer = null, busy = false, plans = [], loaded = false, asset = 0, span = 3600, drafting = null;
const prices = {};

let sayTimer;
function say(text, stay) { const s = $("status"); s.textContent = text; s.classList.toggle("show", !!text); clearTimeout(sayTimer); if (text && !stay) sayTimer = setTimeout(() => s.classList.remove("show"), 9000); }

/* Views */
function route() {
  const hash = location.hash.slice(1), id = hash.match(/^p\/(\d+)$/), view = ["plan", "record", "floor", "start"].concat(ethers.isAddress(C.vault) ? "money" : []).includes(hash) ? hash : id ? null : "plan";
  if (view) {
    document.querySelectorAll("[data-view]").forEach(v => { v.hidden = v.dataset.view !== view; });
    document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#" + view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if ($("detail").open) $("detail").close();
    scrollTo(0, 0); if (view === "plan") main.draw();
  } else showPlan(Number(id[1]));
}

/* Wallet and contract */
async function connect() {
  signer = await connectWallet(); me = await signer.getAddress(); $("connect").textContent = short(me); memory.set("pk-wallet", "1");
  if (live) reader.runner.getBalance(me).then(b => { if (b < 10n ** 16n && !busy) say("This wallet has " + Number(ethers.formatEther(b)).toFixed(4) + " METIS on Andromeda, which may not cover the fee. Open Start here to see how to get some."); }).catch(() => {});
}
async function send(action, done) {
  if (busy) return null;
  if (!live) { say("Not launched yet."); return null; }
  busy = true; document.body.classList.add("busy"); let receipt = null;
  try {
    say("Check your wallet…", true); await connect();
    const tx = await action(new ethers.Contract(C.contract, ARTIFACT.abi, signer));
    say("Sent. Waiting for Metis to confirm…", true); receipt = await tx.wait(); say(done);
  } catch (e) { say(plainError(e)); }
  busy = false; document.body.classList.remove("busy"); await load(); return receipt;
}
async function load() {
  if (!live) { $("floorList").textContent = "Opens at launch."; return; }
  try {
    const total = Number(await reader.planCount()), all = [];
    for (let o = 0; o < total; o += 50) {
      const [page, handles] = await reader.getPlans(o, 50);
      page.forEach((p, i) => all.push({ id: o + i, trader: p.trader, name: handles[i] || short(p.trader), named: !!handles[i], asset: Number(p.asset), long: p.long,
        openedAt: Number(p.openedAt), closedAt: Number(p.closedAt), entry: Number(p.entry) / 1e6, stop: Number(p.stop) / 1e6, target: Number(p.target) / 1e6,
        exit: Number(p.exit) / 1e6, checkIns: Number(p.checkIns), lastDay: Number(p.lastCheckInDay), tempted: Number(p.tempted), reason: p.reason }));
    }
    plans = all; loaded = true; drawFloor(); drawRecord();
  } catch (e) { if (!loaded) $("floorList").textContent = "Couldn't load the plans. Refresh to try again."; }
}

/* Planning on the chart */
const main = new PlanChart($("chart"), { editable: true, onChange: l => { fill(l); stale(); } });
const num = id => { const n = Number($(id).value.replace(/[$,\s]/g, "")); return n > 0 && n < 1e9 ? n : NaN; };
const isLong = () => $("plan").elements.side.value === "long";
const fill = l => { for (const k in l) $(k).value = l[k]; ratio(); };
const stale = () => { drafting = null; $("review").hidden = true; $("ask").hidden = false; };
function ratio() {
  const l = main.levels; if (!l) return;
  $("ratio").textContent = "Risk " + (Math.abs(l.entry - l.stop) / l.entry * 100).toFixed(1) + "% to make " + (Math.abs(l.target - l.entry) / l.entry * 100).toFixed(1) + "%";
}
async function openCoin(reset) {
  const a = asset, g = span; $("chart").classList.add("loading");
  try {
    const [now, rows] = await Promise.all([Agent.price(a), Agent.candles(a, g)]); if (a !== asset || g !== span) return;
    const data = rows.slice(0, 160).sort((x, y) => x[0] - y[0]), next = { data, now, long: isLong() }; prices[a] = now;
    if (reset || !main.levels) {
      const d = isLong() ? 1 : -1, swing = data.slice(-48).reduce((s, c) => s + c[2] - c[1], 0) / Math.min(48, data.length) / now, room = Math.min(.08, Math.max(.02, swing * 4)), r = PlanChart.round;
      next.levels = { entry: r(now), stop: r(now * (1 - room * d)), target: r(now * (1 + room * 2 * d)) };
    }
    main.set(next, true); if (next.levels) fill(next.levels); ratio(); tick();
    $("chartNote").textContent = "Drag the lines to your own levels. Where they start is not a suggestion.";
  } catch (e) { $("chartNote").textContent = "Prices aren't loading right now. You can still type your levels."; }
  $("chart").classList.remove("loading");
}
function tick() {
  const now = prices[asset], box = $("price"); if (!now) return;
  const was = Number(box.dataset.v); box.textContent = usd(now); box.dataset.v = now;
  if (was && was !== now) { box.classList.remove("rise", "fall"); void box.offsetWidth; box.classList.add(now > was ? "rise" : "fall"); }
}
async function pulse() {
  if (document.hidden) return; const a = asset;
  try { const now = await Agent.price(a); prices[a] = now; if (a !== asset || main.dragging) return;
    const last = main.data[main.data.length - 1]; if (last) { last[4] = now; last[1] = Math.min(last[1], now); last[2] = Math.max(last[2], now); }
    main.set({ now }); tick(); } catch (e) { /* keep the last price */ }
}
document.querySelectorAll("#coins input").forEach(i => { i.onchange = () => { asset = Number(i.value); stale(); openCoin(true); }; });
document.querySelectorAll("#spans input").forEach(i => { i.onchange = () => { span = Number(i.value); openCoin(false); }; });
document.querySelectorAll("[name=side]").forEach(i => { i.onchange = () => {
  stale(); const l = main.levels; if (!l) return;
  const next = { entry: l.entry, stop: PlanChart.round(2 * l.entry - l.stop), target: PlanChart.round(Math.max(l.entry * .02, 2 * l.entry - l.target)) };
  main.set({ long: isLong(), levels: next }); fill(next);
}; });
["entry", "stop", "target"].forEach(k => { $(k).onchange = () => {
  stale(); const l = { entry: num("entry"), stop: num("stop"), target: num("target") }, d = isLong() ? 1 : -1;
  if ((l.target - l.entry) * d > 0 && (l.entry - l.stop) * d > 0) { main.set({ levels: l }); ratio(); }
}; });
$("reason").oninput = () => { stale(); $("count").textContent = 280 - new TextEncoder().encode($("reason").value).length; };

$("plan").onsubmit = async e => {
  e.preventDefault(); if (busy) return;
  const p = { asset, long: isLong(), entry: num("entry"), stop: num("stop"), target: num("target"), reason: $("reason").value.trim() };
  if ([p.entry, p.stop, p.target].some(Number.isNaN)) return say("Enter prices as plain numbers.");
  if (p.long ? !(p.stop < p.entry && p.entry < p.target) : !(p.target < p.entry && p.entry < p.stop)) return say(p.long ? "For a long, the stop goes below your entry and the target above it." : "For a short, the stop goes above your entry and the target below it.");
  if (!p.reason) return say("Write down why you're taking this trade.");
  if (new TextEncoder().encode(p.reason).length > 280) return say("Your reason is too long.");
  say(""); drafting = p; $("ask").hidden = true; const box = $("review"), list = $("checks"); box.hidden = false; list.replaceChildren(); $("verdict").textContent = "Checking your plan against the market…";
  try {
    const own = plans.filter(x => x.trader === me), r = await Agent.review(p, own.filter(x => x.closedAt).sort((a, b) => a.closedAt - b.closedAt), own.filter(x => !x.closedAt).length);
    if (drafting !== p) return;
    r.checks.forEach((c, i) => { const li = el("li", c.ok ? "ok" : "ask", el("b", "", c.name), el("span", "", c.text)); li.style.animationDelay = i * 110 + "ms"; list.append(li); });
    const n = r.checks.filter(c => !c.ok).length;
    $("verdict").textContent = n ? (n === 1 ? "One question" : n + " questions") + " to answer before you lock this." : "Nothing here trips my checks. That doesn't mean it will win.";
  } catch (err) { $("verdict").textContent = "Prices aren't loading right now, so I can't check this plan. You can still lock it."; }
};

/* Press and hold to commit */
function holdToConfirm(b, go) {
  let timer = null;
  const start = e => { if (busy || timer || (e.button > 0)) return; b.classList.add("holding"); timer = setTimeout(() => { stop(); go(); }, 1100); };
  const stop = () => { clearTimeout(timer); timer = null; b.classList.remove("holding"); };
  b.onpointerdown = start; b.onpointerup = b.onpointerleave = b.onpointercancel = stop; b.oncontextmenu = e => e.preventDefault();
  b.onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); start(e); } }; b.onkeyup = b.onblur = stop;
  b.onclick = e => { if (e.detail === 0 && !timer) go(); }; // assistive tech clicks without a press
}
holdToConfirm($("lock"), () => lockPlan());
async function lockPlan() {
  const p = drafting; if (!p) return;
  const receipt = await send(c => c.lock(p.asset, p.long, units(p.entry), units(p.stop), units(p.target), p.reason), "Plan locked. It can't be changed now."); if (!receipt) return;
  let id = null; for (const log of receipt.logs) { try { const x = reader.interface.parseLog(log); if (x && x.name === "Locked") id = Number(x.args.id); } catch (e) { /* not ours */ } }
  $("sealText").textContent = Agent.COINS[p.asset] + (p.long ? " long" : " short") + " from " + usd(p.entry);
  $("sealView").href = "#p/" + id; $("seal").hidden = false; $("sealView").focus({ preventScroll: true }); $("reason").value = ""; stale();
}
$("sealClose").onclick = () => { $("seal").hidden = true; openCoin(true); };
$("sealView").onclick = () => { $("seal").hidden = true; };

/* A plan as a flat scale with the live price on it */
function gauge(p, at) {
  const split = Math.abs(p.entry - p.stop) / Math.abs(p.target - p.stop) * 100, pin = el("i", "pin"), g = el("div", "gauge", el("i", "l"), el("i", "w"), pin);
  g.children[0].style.width = split + "%"; g.children[1].style.width = 100 - split + "%"; pin.hidden = true;
  const put = v => { pin.hidden = false; pin.style.left = Math.max(0, Math.min(100, (v - p.stop) / (p.target - p.stop) * 100)) + "%"; }; if (at) put(at); return { g, put };
}
// Speak to the owner as "you" and about anyone else as "they"
const voice = (p, t) => p.trader === me ? t : t.replace(/against you\b/g, "against them").replace(/\bYour\b/g, "Their").replace(/\byour\b/g, "their").replace(/\bYou\b/g, "They").replace(/\byou\b/g, "they");
const title = p => Agent.COINS[p.asset] + (p.long ? " long" : " short");
const ago = t => { const h = (Date.now() / 1000 - t) / 3600; return h < 1 ? "just now" : h < 24 ? Math.floor(h) + "h ago" : Math.floor(h / 24) + "d ago"; };

/* What breaking the plan cost */
async function costOf(p, out) { await costText(p, out); out.textContent = voice(p, out.textContent); }
async function costText(p, out) {
  const got = Agent.multiple(p), word = got >= 0 ? "You made " : "You lost ";
  if (Agent.judge(p).kept) { out.textContent = word + times(got) + " what you risked, exactly the way you planned it."; return; }
  if (got < -1) { out.textContent = "You lost " + times(got) + " what you meant to risk. Your plan would have stopped it at 1."; return; }
  try {
    const r = await Agent.leftAlone(p);
    out.textContent = word + times(got) + " what you risked. " + (!r ? "Left alone, this plan hasn't hit its stop or target yet. Check back."
      : r.unclear ? "The price touched both your stop and target in the same candle, so I can't tell what the plan would have done."
      : r.target ? "Left alone, it went on to hit your target for " + times(r.multiple) + "." : "Left alone, it would have hit your stop and lost 1. You got away with it this time.");
  } catch (e) { out.textContent = word + times(got) + " what you risked."; }
}

function card(p) {
  const head = el("div", "row", el("h3", "", title(p)), el("a", "quiet", "Open and share")); head.lastChild.href = "#p/" + p.id;
  const c = el("article", "card", head, el("p", "soft", "“" + p.reason + "”"));
  if (p.closedAt) {
    const v = Agent.judge(p), cost = el("p", "cost", "Working out what the plan would have done…"); c.append(gauge(p, p.exit).g, el("p", v.kept ? "up" : "down", v.text + " (" + usd(p.exit) + ")"), cost); costOf(p, cost); return c;
  }
  const s = gauge(p), note = el("p", "agentline", "Checking the price…");
  c.append(s.g, el("div", "ends", el("span", "", "Stop " + usd(p.stop)), el("span", "", "Entry " + usd(p.entry)), el("span", "", "Target " + usd(p.target))), note);
  Agent.watch(p).then(w => { s.put(w.now); note.textContent = w.text; note.classList.toggle("alert", w.alert); if (w.alert) ring(p, w.text); }).catch(() => { note.textContent = "Prices aren't loading right now. Check your exchange."; });
  const acts = el("div", "actions");
  if (p.lastDay < today()) {
    const calm = el("button", "", "Still on plan"), tempt = el("button", "", "Tempted to break it");
    calm.onclick = () => send(x => x.checkIn(p.id, false), "Checked in. Keep going."); tempt.onclick = () => send(x => x.checkIn(p.id, true), "Logged. Read your reason again before you touch anything."); acts.append(calm, tempt);
  } else acts.append(el("span", "soft", "Checked in today. Come back tomorrow."));
  const x = el("input"), f = el("form", "inline", x, el("button", "", "Close plan")); x.inputMode = "decimal"; x.placeholder = "Exit price ($)"; x.setAttribute("aria-label", "Exit price");
  f.onsubmit = e => { e.preventDefault(); const v = Number(x.value.replace(/[$,\s]/g, "")); if (!(v > 0 && v < 1e9)) return say("Enter the price you got out at."); send(k => k.close(p.id, units(v)), "Plan closed. " + Agent.judge({ ...p, exit: v }).text + "."); };
  c.append(acts, f); return c;
}

/* Your record */
function statsFor(list) {
  const closed = list.filter(p => p.closedAt).sort((a, b) => a.closedAt - b.closedAt), kept = closed.filter(p => Agent.judge(p).kept); let run = 0, best = 0;
  closed.forEach(p => { run = Agent.judge(p).kept ? run + 1 : 0; best = Math.max(best, run); });
  return { closed, kept, run, best, checkIns: list.reduce((s, p) => s + p.checkIns, 0), resisted: kept.filter(p => p.tempted).length };
}
function drawRecord() {
  const own = plans.filter(p => p.trader === me); $("recordOut").hidden = !!me; $("recordIn").hidden = !me; if (!me) return;
  const s = statsFor(own), score = s.closed.length ? Math.round(s.kept.length / s.closed.length * 100) : null;
  $("who").textContent = own.length && own[0].named ? own[0].name : short(me);
  $("score").textContent = score === null ? "–" : score + "%"; $("ring").style.strokeDashoffset = 327 - 327 * (score || 0) / 100;
  $("scoreNote").textContent = score === null ? "Close your first plan to get a score." : "You kept " + s.kept.length + " of " + s.closed.length + " closed plan" + (s.closed.length > 1 ? "s" : "") + ".";
  $("facts").replaceChildren(...[["Kept in a row", s.run], ["Best run", s.best], ["Check-ins", s.checkIns]].map(([k, v]) => el("div", "", el("dt", "", k), el("dd", "", String(v)))));
  const goals = [["On the record", "Lock your first plan", own.length, 1], ["Kept your word", "Close a plan the way you said", s.kept.length, 1], ["Felt it, didn't do it", "Log a temptation, then keep the plan", s.resisted, 1],
    ["Steady", "Keep 3 plans in a row", s.best, 3], ["Showing up", "Check in 7 times", s.checkIns, 7], ["Iron hands", "Keep 10 plans in a row", s.best, 10]];
  $("goals").replaceChildren(...goals.map(([n, how, v, of]) => { const done = v >= of, b = el("i"); b.style.width = Math.min(100, v / of * 100) + "%"; return el("li", done ? "done" : "", el("b", "", n), el("span", "soft", done ? "Earned" : how + (of > 1 ? " (" + v + " of " + of + ")" : "")), el("div", "meter", b)); }));
  const due = own.filter(p => !p.closedAt && p.lastDay < today()).length; $("due").textContent = due ? (due === 1 ? "One open plan needs" : due + " open plans need") + " a check-in today." : ""; $("dot").hidden = !due;
  if ($("mine").contains(document.activeElement) && document.activeElement.value) return; // don't wipe a half-typed exit price
  const list = own.slice().sort((a, b) => !!a.closedAt - !!b.closedAt || b.id - a.id);
  $("mine").replaceChildren(...(list.length ? list.map(card) : [el("p", "soft", "No plans yet. Lock one and it shows up here.")]));
}

/* The floor: everyone's plans */
let filter = "open";
function drawFloor() {
  const open = plans.filter(p => !p.closedAt), closed = plans.filter(p => p.closedAt), kept = closed.filter(p => Agent.judge(p).kept).length;
  $("totals").textContent = plans.length + (plans.length === 1 ? " plan" : " plans") + " locked, " + open.length + " open now" + (closed.length ? ", " + Math.round(kept / closed.length * 100) + "% of closed plans kept." : ".");
  const list = (filter === "open" ? open : closed).slice().reverse().slice(0, 40), box = $("floorList");
  if (!list.length) box.replaceChildren(el("p", "soft", filter === "open" ? "No open plans. Lock one and it appears here for everyone." : "Nobody has closed a plan yet."));
  else {
    const waiting = {};
    box.replaceChildren(...list.map(p => {
      const s = gauge(p, p.closedAt ? p.exit : prices[p.asset]), v = p.closedAt && Agent.judge(p), a = el("a", "ticket", el("div", "row", el("b", "", title(p)), el("span", v ? (v.kept ? "up" : "down") : "soft", v ? (v.kept ? "Kept" : "Broken") : ago(p.openedAt))), s.g, el("div", "row soft", el("span", "", p.name), el("span", "", p.tempted && !p.closedAt ? "Tempted " + p.tempted + (p.tempted > 1 ? " times" : " time") : "")));
      a.href = "#p/" + p.id; if (!p.closedAt) (waiting[p.asset] ||= []).push(s.put); return a;
    }));
    for (const k in waiting) Agent.price(Number(k)).then(n => { prices[k] = n; waiting[k].forEach(f => f(n)); }).catch(() => {});
  }
  const by = {}; plans.forEach(p => (by[p.trader] ||= []).push(p));
  const rows = Object.values(by).map(l => ({ trader: l[0].trader, name: l[0].name, open: l.filter(p => !p.closedAt).length, ...statsFor(l) })).sort((a, b) => b.kept.length - a.kept.length || a.closed.length - b.closed.length);
  const t = el("table", "", el("tr", "", ...["Trader", "Kept", "Closed", "Run"].map(h => el("th", "", h))));
  rows.slice(0, 50).forEach((r, i) => t.append(el("tr", r.trader === me ? "me" : "", el("td", "", i + 1 + ". " + r.name), el("td", "", String(r.kept.length)), el("td", "", String(r.closed.length)), el("td", "", String(r.run)))));
  $("board").replaceChildren(rows.length ? t : el("p", "soft", "The first name here could be yours."));
}
document.querySelectorAll("[name=filter]").forEach(i => { i.onchange = () => { filter = i.value; drawFloor(); }; });

/* One plan, with its own link */
let detailChart = null;
async function showPlan(id) {
  if (!loaded) await load(); const p = plans[id]; if (!p) { say("There's no plan with that number."); location.hash = "floor"; return; }
  if ([...document.querySelectorAll("[data-view]")].every(v => v.hidden)) document.querySelector("[data-view=floor]").hidden = false;
  const d = $("detail"); $("dTitle").textContent = title(p) + " by " + p.name; $("dReason").textContent = "“" + p.reason + "”"; const v = p.closedAt && Agent.judge(p), line = $("dLine"); line.className = v ? (v.kept ? "up" : "down") : ""; line.textContent = v ? v.text + " (" + usd(p.exit) + ")" : "Checking the price…"; $("dCost").textContent = "";
  $("dChart").replaceChildren(); if (!d.open) d.showModal();
  detailChart = new PlanChart($("dChart")); const text = (p.trader === me ? "I locked a " : p.name + " locked a ") + title(p) + " plan on PlanKeeper. Entry " + usd(p.entry) + ", stop " + usd(p.stop) + ", target " + usd(p.target) + (v ? ". " + v.text + "." : ". It can't be edited now."), url = location.origin + location.pathname + "#p/" + id;
  $("dPost").href = "https://x.com/intent/post?text=" + encodeURIComponent(text + "\n\n" + url); $("dCopy").onclick = async () => { try { await navigator.clipboard.writeText(url); $("dCopy").textContent = "Link copied"; setTimeout(() => { $("dCopy").textContent = "Copy link"; }, 1800); } catch (e) { say(url); } };
  $("dSave").onclick = () => saveCard(p, v);
  if (v) costOf(p, $("dCost")); else Agent.watch(p).then(w => { line.textContent = voice(p, w.text); line.className = w.alert ? "alert" : ""; }).catch(() => { line.textContent = "Prices aren't loading right now."; });
  try { const [now, rows] = await Promise.all([Agent.price(p.asset), Agent.candles(p.asset, Agent.span(p))]); detailChart.set({ data: rows.slice(0, 200).sort((a, b) => a[0] - b[0]), now, long: p.long, since: p.openedAt, levels: { entry: p.entry, stop: p.stop, target: p.target } }, true); } catch (e) { /* text already explains */ }
}
$("detail").addEventListener("close", () => { if (/^#p\//.test(location.hash)) { const v = [...document.querySelectorAll("[data-view]")].find(x => !x.hidden); history.replaceState(null, "", "#" + v.dataset.view); route(); } });
$("dClose").onclick = () => $("detail").close(); $("detail").onclick = e => { if (e.target === $("detail")) $("detail").close(); };

/* Image for sharing */
async function saveCard(p, v) {
  await document.fonts.ready; const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = 1200; c.height = 675;
  const bg = g.createLinearGradient(0, 0, 1200, 675); bg.addColorStop(0, "#0d1c56"); bg.addColorStop(.45, "#070919"); bg.addColorStop(1, "#4a2ba8"); g.fillStyle = bg; g.fillRect(0, 0, 1200, 675);
  const put = (t, x, y, size, color, weight = 700) => { g.font = weight + " " + size + "px Archivo, sans-serif"; g.fillStyle = color; g.fillText(t, x, y); };
  put("PlanKeeper", 70, 96, 32, "#eef2ff"); put(title(p), 70, 236, 104, "#eef2ff", 800);
  put(v ? (v.kept ? "Plan kept" : "Plan broken") : "Plan locked on Metis", 70, 300, 38, v ? (v.kept ? "#74e0b4" : "#ff8399") : "#1fd0ff", 600);
  const split = Math.abs(p.entry - p.stop) / Math.abs(p.target - p.stop), W = 1060; g.fillStyle = "#ff8399"; g.fillRect(70, 400, W * split, 26); g.fillStyle = "#74e0b4"; g.fillRect(70 + W * split, 400, W * (1 - split), 26); g.fillStyle = "#eef2ff"; g.fillRect(68 + W * split, 386, 5, 54);
  put("Stop " + usd(p.stop), 70, 484, 34, "#eef2ff", 600); g.textAlign = "right"; put("Target " + usd(p.target), 1130, 484, 34, "#eef2ff", 600); g.textAlign = "left"; put("Entry " + usd(p.entry), 70, 532, 30, "#b4bce0", 500);
  put("By " + p.name, 70, 620, 28, "#b4bce0", 500); g.textAlign = "right"; put(location.host, 1130, 620, 28, "#b4bce0", 500);
  const a = el("a"); a.download = "plankeeper-plan-" + p.id + ".png"; a.href = c.toDataURL("image/png"); a.click(); say("Image saved. Attach it to your post.");
}

/* Alerts while the page is open */
const rung = new Set((memory.get("pk-rung") || "").split(",").filter(Boolean));
function ring(p, text) {
  document.title = "Plan hit: " + title(p); if (rung.has(String(p.id))) return; rung.add(String(p.id)); memory.set("pk-rung", [...rung].join(","));
  if ("Notification" in window && Notification.permission === "granted") { try { new Notification("PlanKeeper: " + title(p), { body: text }); } catch (e) { say(text, true); } } else say(text, true);
}
const alerts = $("alerts"), showAlerts = () => { if (!("Notification" in window)) { alerts.hidden = true; return; } const on = Notification.permission === "granted"; alerts.textContent = on ? "Alerts on while this page is open" : "Turn on alerts"; alerts.disabled = on; };
alerts.onclick = async () => { const r = await Notification.requestPermission(); showAlerts(); if (r !== "granted") say("Your browser blocked alerts. You can allow them in its site settings."); }; showAlerts();

/* Account */
let joining = false;
async function join() {
  if (joining || busy) return; joining = true; say(Wallet.usesPrivy ? "Opening sign-in…" : "Check your wallet…", true);
  try { await connect(); say(""); await load(); } catch (e) { say(plainError(e)); }
  joining = false;
}
function openAccount() {
  $("aAddress").textContent = me; $("aBalance").textContent = "Checking your balance…"; $("aKey").hidden = $("aKeyNote").hidden = !Wallet.embedded(); $("account").showModal();
  reader.runner.getBalance(me).then(b => { $("aBalance").textContent = Number(ethers.formatEther(b)).toFixed(4) + " METIS on Andromeda" + (b < 10n ** 16n ? ". Add about $1 of METIS to pay network fees." : "."); }).catch(() => { $("aBalance").textContent = "Couldn't check your balance."; });
}
$("connect").onclick = () => me ? openAccount() : join(); $("connect2").onclick = join;
$("aClose").onclick = () => $("account").close(); $("account").onclick = e => { if (e.target === $("account")) $("account").close(); };
$("aCopy").onclick = async () => { try { await navigator.clipboard.writeText(me); $("aCopy").textContent = "Address copied"; setTimeout(() => { $("aCopy").textContent = "Copy address"; }, 1800); } catch (e) { say(me, true); } };
$("aKey").onclick = () => { $("account").close(); Wallet.exportKey().catch(e => say(plainError(e))); };
$("aOut").onclick = async () => { $("aOut").disabled = true; try { await Wallet.signOut(); } catch (e) { /* still forget this browser */ } memory.set("pk-wallet", ""); location.hash = "plan"; location.reload(); };
if (Wallet.usesPrivy) { $("connect").textContent = "Sign in"; $("connect2").textContent = "Sign in"; document.querySelectorAll(".with-wallet").forEach(n => { n.hidden = true; }); document.querySelectorAll(".with-privy").forEach(n => { n.hidden = false; }); }

/* Start */
$("nameForm").onsubmit = e => { e.preventDefault(); const n = $("name").value.trim(); if (!n) return; if (new TextEncoder().encode(n).length > 32) return say("That name is too long."); send(c => c.setHandle(n), "Name saved."); };
if (live) document.querySelectorAll(".contract").forEach(a => { a.href = C.explorer + "/address/" + C.contract; });
if (window.ethereum && window.ethereum.on && !Wallet.usesPrivy) window.ethereum.on("accountsChanged", () => location.reload());
// Returning visitors see their record straight away
if (memory.get("pk-wallet")) Wallet.restore().then(x => { if (x && !me) { me = ethers.getAddress(x); $("connect").textContent = short(me); drawRecord(); drawFloor(); } }).catch(() => {});
addEventListener("hashchange", route); route(); openCoin(true); if (loaded === false) load();
setInterval(pulse, 6000); setInterval(() => { if (!busy) load(); }, 90000);
