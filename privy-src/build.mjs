import { build } from "esbuild";
import { rmSync } from "node:fs";
// Privy supports extra chains through optional packages PlanKeeper doesn't use
const unused = /^(@solana\/|@solana-program\/|@farcaster\/|@abstract-foundation\/|permissionless|@stripe\/stripe-js)/;
rmSync("../privy", { recursive: true, force: true });
const r = await build({
  entryPoints: ["index.jsx"], outdir: "../privy", bundle: true, splitting: true, format: "esm", minify: true, target: "es2022", legalComments: "none", metafile: true,
  define: { "process.env.NODE_ENV": '"production"', global: "globalThis" },
  plugins: [{ name: "unused", setup(b) {
    b.onResolve({ filter: unused }, a => ({ path: a.path, namespace: "unused" }));
    b.onLoad({ filter: /.*/, namespace: "unused" }, a => { console.log("left out:", a.path); return { contents: "module.exports = {};", loader: "js" }; });
  } }]
});
const o = r.metafile.outputs, entry = Object.keys(o).find(k => k.endsWith("/index.js")), seen = new Set();
(function walk(k) { if (seen.has(k)) return; seen.add(k); o[k].imports.filter(i => i.kind === "import-statement").forEach(i => walk(i.path)); })(entry);
console.log("files", Object.keys(o).length, "| loaded at sign-in", Math.round([...seen].reduce((s, k) => s + o[k].bytes, 0) / 1024) + " KB");
