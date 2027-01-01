// A candle chart with entry, stop and target lines that can be dragged
window.PlanChart = class {
  constructor(host, { editable = false, onChange } = {}) {
    Object.assign(this, { host, editable, onChange, data: [], levels: null, long: true, now: null, view: null, since: null, reveal: 1 });
    this.canvas = document.createElement("canvas"); this.canvas.setAttribute("aria-hidden", "true"); host.append(this.canvas);
    this.dot = document.createElement("span"); this.dot.className = "pulse"; this.dot.hidden = true; host.append(this.dot);
    this.calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    this.handles = {};
    for (const k of ["target", "entry", "stop"]) {
      const h = document.createElement("div"); h.className = "handle " + k; h.hidden = true; host.append(h); this.handles[k] = h;
      if (editable) this.#drag(h, k);
    }
    new ResizeObserver(() => this.draw()).observe(host);
  }
  set(next, animate) {
    Object.assign(this, next);
    if (animate && !this.calm) this.reveal = 0;
    this.#run();
  }
  static step(v) { return v > 10000 ? 10 : v > 1000 ? 1 : v > 100 ? .1 : .01; }
  static round(v) { const s = PlanChart.step(v); return Number((Math.round(v / s) * s).toFixed(2)); }

  #clamp(k, v) {
    const { entry, stop, target } = this.levels, gap = entry * .001, lo = Math.min(stop, target), hi = Math.max(stop, target);
    if (k === "entry") return Math.min(hi - gap, Math.max(lo + gap, v));
    return (k === "target") === this.long ? Math.max(entry + gap, v) : Math.max(entry * .02, Math.min(entry - gap, v));
  }
  #move(k, v) { this.levels = { ...this.levels, [k]: PlanChart.round(this.#clamp(k, v)) }; this.draw(); this.onChange && this.onChange(this.levels); }
  #drag(h, k) {
    h.tabIndex = 0; h.setAttribute("role", "slider"); h.setAttribute("aria-orientation", "vertical"); h.setAttribute("aria-label", k[0].toUpperCase() + k.slice(1) + " price");
    h.onpointerdown = e => {
      if (!this.levels) return;
      e.preventDefault(); h.focus({ preventScroll: true }); h.setPointerCapture(e.pointerId); this.dragging = true; h.classList.add("held");
      const from = e.clientY, start = this.levels[k], per = (this.view.hi - this.view.lo) / this.plotH;
      h.onpointermove = m => this.#move(k, start - (m.clientY - from) * per);
      h.onpointerup = h.onpointercancel = () => { h.onpointermove = h.onpointerup = h.onpointercancel = null; this.dragging = false; h.classList.remove("held"); this.#run(); };
    };
    h.onkeydown = e => {
      const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (!d || !this.levels) return;
      e.preventDefault(); this.#move(k, this.levels[k] * (1 + d * (e.shiftKey ? .01 : .001))); this.#run();
    };
  }
  #shown() { const w = this.host.clientWidth, step = w < 560 ? 6 : 10, plot = w - 58 - 122; return { step, plot, rows: this.data.slice(-Math.max(8, Math.floor(plot / step))) }; }
  #goal() {
    const v = []; this.#shown().rows.forEach(c => v.push(c[1], c[2]));
    if (this.levels) v.push(...Object.values(this.levels)); if (this.now) v.push(this.now);
    if (!v.length) return null;
    const lo = Math.min(...v), hi = Math.max(...v), pad = (hi - lo || hi * .01) * .07; return { lo: lo - pad, hi: hi + pad };
  }
  #run() {
    cancelAnimationFrame(this.frame);
    const goal = this.#goal(); if (!goal) return;
    if (!this.view || this.calm || this.reveal === 0) this.view = goal;
    const from = { ...this.view }, r0 = this.reveal, t0 = performance.now();
    const tick = t => {
      const z = Math.min(1, (t - t0) / 320), e = 1 - (1 - z) ** 3;
      if (!this.dragging) this.view = { lo: from.lo + (goal.lo - from.lo) * e, hi: from.hi + (goal.hi - from.hi) * e };
      this.reveal = Math.min(1, r0 + (t - t0) / 800); this.draw();
      if (z < 1 || this.reveal < 1) this.frame = requestAnimationFrame(tick);
    };
    this.calm ? (this.reveal = 1, this.view = goal, this.draw()) : this.frame = requestAnimationFrame(tick);
  }
  draw() {
    const W = this.host.clientWidth, H = this.host.clientHeight, dpr = Math.min(3, devicePixelRatio || 1); if (!W || !H || !this.view) return;
    const c = this.canvas, g = c.getContext("2d");
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const L = 58, { step, plot, rows } = this.#shown(), R = L + plot, { lo, hi } = this.view; this.plotH = H;
    const y = v => (hi - v) / (hi - lo) * H, x = i => R - (rows.length - i) * step + step / 2;
    g.font = "500 13px Archivo, sans-serif"; g.textBaseline = "middle"; g.textAlign = "left";
    const raw = (hi - lo) / 5, mag = 10 ** Math.floor(Math.log10(raw)), gap = [1, 2, 5, 10].map(m => m * mag).find(m => m >= raw);
    for (let v = Math.ceil(lo / gap) * gap; v < hi; v += gap) {
      const yy = y(v); if (yy < 12 || yy > H - 12) continue;
      g.strokeStyle = "rgba(132,146,255,.13)"; g.lineWidth = 1; g.beginPath(); g.moveTo(L, yy); g.lineTo(R, yy); g.stroke();
      g.fillStyle = "#98a2cc"; g.fillText(v.toLocaleString("en-US", { maximumFractionDigits: gap < 1 ? 2 : 0 }), 6, yy);
    }
    const colors = { target: "#74e0b4", entry: "#eef2ff", stop: "#ff8399" };
    if (this.levels) {
      const { entry, stop, target } = this.levels, from = this.since ? Math.max(L, x(Math.max(0, rows.findIndex(r => r[0] >= this.since)))) : L;
      for (const [v, color] of [[target, "116,224,180"], [stop, "255,131,153"]]) {
        const a = y(entry), b = y(v), f = g.createLinearGradient(0, a, 0, b); f.addColorStop(0, `rgba(${color},.03)`); f.addColorStop(1, `rgba(${color},.26)`);
        g.fillStyle = f; g.fillRect(from, Math.min(a, b), R - from, Math.abs(a - b));
      }
    }
    const upto = rows.length * this.reveal;
    rows.forEach(([, low, high, open, close], i) => {
      if (i > upto) return;
      const up = close >= open, xx = x(i), w = Math.max(3, step * .62); g.strokeStyle = g.fillStyle = up ? "#1fd0ff" : "#8f6bff"; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(xx, y(high)); g.lineTo(xx, y(low)); g.stroke();
      g.fillRect(xx - w / 2, Math.min(y(open), y(close)), w, Math.max(1.5, Math.abs(y(open) - y(close))));
    });
    if (this.now) {
      const yy = y(this.now); g.setLineDash([3, 5]); g.strokeStyle = "rgba(238,242,255,.6)"; g.lineWidth = 1; g.beginPath(); g.moveTo(L, yy); g.lineTo(R, yy); g.stroke(); g.setLineDash([]);
      this.dot.hidden = this.reveal < 1; this.dot.style.transform = `translate(${R - step / 2}px,${yy}px)`;
    }
    if (!this.levels) return;
    // Labels sit to the right and push apart when levels are close
    const keys = ["target", "entry", "stop"].sort((a, b) => this.levels[b] - this.levels[a]), at = keys.map(k => Math.min(H - 23, Math.max(23, y(this.levels[k])))), room = 46;
    if (at[1] - at[0] < room) at[0] = Math.max(23, at[1] - room); if (at[1] - at[0] < room) at[1] = at[0] + room;
    if (at[2] - at[1] < room) at[2] = Math.min(H - 23, at[1] + room); if (at[2] - at[1] < room) at[1] = at[2] - room; if (at[1] - at[0] < room) at[0] = at[1] - room;
    keys.forEach((k, i) => {
      const yy = y(this.levels[k]), h = this.handles[k]; g.strokeStyle = colors[k]; g.lineWidth = k === "entry" ? 1.5 : 2;
      g.beginPath(); g.moveTo(L, yy); g.lineTo(R, yy); g.lineTo(R + 10, at[i]); g.stroke();
      const e = this.levels.entry, change = (this.levels[k] - e) / e * 100, price = "$" + this.levels[k].toLocaleString("en-US", { maximumFractionDigits: 2 });
      h.hidden = false; h.style.top = at[i] + "px"; h.replaceChildren(Object.assign(document.createElement("b"), { textContent: price }), k[0].toUpperCase() + k.slice(1) + (k === "entry" ? "" : " " + (change > 0 ? "+" : "−") + Math.abs(change).toFixed(1) + "%"));
      if (this.editable) { h.setAttribute("aria-valuenow", this.levels[k]); h.setAttribute("aria-valuemin", 0); h.setAttribute("aria-valuemax", Math.ceil(hi * 2)); h.setAttribute("aria-valuetext", price); }
    });
  }
};
