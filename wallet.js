// Shared wallet connection for index.html and deploy.html
window.Wallet = (() => {
  const c = window.DAPP; let privy = null, starting = null;
  const load = () => starting ||= import("./privy/index.js").then(async m => { await m.start(c.privyAppId); return privy = m; }).catch(e => { starting = null; throw e; });
  async function connect() {
    let provider = window.ethereum, address;
    if (c.privyAppId) ({ provider, address } = await (await load()).connect());
    else {
      if (!provider) throw new Error("NO_WALLET");
      await provider.request({ method: "eth_requestAccounts" });
    }
    const hex = "0x" + c.chainId.toString(16), chain = async () => "0x" + Number(await provider.request({ method: "eth_chainId" })).toString(16);
    if ((await chain()) !== hex) {
      try {
        await provider.request({ method: "wallet_switchEthereumChain", params: [{ chainId: hex }] });
      } catch (e) {
        if (e.code === 4001) throw e;
        await provider.request({
          method: "wallet_addEthereumChain",
          params: [{ chainId: hex, chainName: "Metis Andromeda", nativeCurrency: { name: "Metis", symbol: "METIS", decimals: 18 }, rpcUrls: [c.rpc], blockExplorerUrls: [c.explorer] }]
        });
      }
      if ((await chain()) !== hex) throw new Error("Please switch your wallet to Metis Andromeda.");
    }
    return new ethers.BrowserProvider(provider).getSigner(address);
  }
  // Address of a returning visitor, without opening any window
  async function restore() {
    if (c.privyAppId) return (await load()).restore();
    return window.ethereum ? (await window.ethereum.request({ method: "eth_accounts" }))[0] || null : null;
  }
  return {
    connect, restore, usesPrivy: !!c.privyAppId,
    embedded: () => !!privy && privy.account().embedded,
    exportKey: () => privy.exportKey(),
    signOut: async () => { if (privy) await privy.signOut(); }
  };
})();
window.connectWallet = window.Wallet.connect;

window.plainError = function (e) {
  // Wallets bury the real reason at different depths, so collect every message and code
  const texts = [], codes = [], seen = new Set();
  (function dig(x, depth) {
    if (!x || depth > 6 || seen.has(x)) return;
    if (typeof x === "string") { texts.push(x); return; }
    if (typeof x !== "object") return;
    seen.add(x);
    if (x.code !== undefined) codes.push(x.code);
    for (const k of ["reason", "message", "error", "info", "data", "cause", "originalError"]) dig(x[k], depth + 1);
  })(e, 0);
  const all = texts.join(" | ");
  if (/NO_WALLET/.test(all)) return "No wallet found. On a phone, open this page in your wallet app's browser.";
  if (/^(Sign-in is taking|Sign-in didn't work|You're signed in)/.test(texts[0] || "")) return texts[0];
  if (/NEED_USDC/.test(all)) return "You don't have enough USDC on Metis for this plan.";
  if (/NEED_METIS/.test(all)) return "Not enough METIS in this wallet for that swap and the network fees after it.";
  if (/SIGN_IN_CLOSED/.test(all)) return "Sign-in was closed before it finished.";
  if (/Failed to fetch dynamically imported module|Importing a module script failed/i.test(all)) return "Sign-in couldn't load. Check your connection and try again.";
  if (codes.includes(4001) || codes.includes("ACTION_REJECTED")) return "You cancelled it in your wallet.";
  if (codes.includes(-32002)) return "Your wallet already has a request open. Open the wallet, finish or reject it, then try again.";
  if (codes.includes("INSUFFICIENT_FUNDS") || /insufficient (funds|balance)|exceeds the balance/i.test(all)) return "Not enough METIS on Andromeda to pay the network fee.";
  if (/Already checked in today/.test(all)) return "You already checked in today.";
  const vault = [[/Price moved up/, "The price moved up before your plan opened, so nothing was bought. Try again."], [/Vault is full/, "PlanKeeper has reached its limit for money in open plans. Try again when some have closed."],
    [/Poor swap price|INSUFFICIENT_OUTPUT_AMOUNT/, "The exchange's price is too far from the market price right now, so nothing was traded. Try again in a few minutes."], [/INSUFFICIENT_INPUT|EXCESSIVE_INPUT/, "The price moved while you were swapping. Try again."],
    [/Price is too old|Bad price/, "The price feed isn't up to date, so the contract won't trade right now."], [/Not at the stop or target/, "The price feed isn't at the stop or target any more."], [/Plan already closed/, "This plan is already closed. Refresh to see the result."]].find(([r]) => r.test(all));
  if (vault) return vault[1];
  const useful = texts.filter(t => !/could not coalesce|^missing revert data/i.test(t)).sort((a, b) => a.length - b.length)[0];
  return ("Your wallet or Metis returned an error: " + (useful || all || "unknown")).slice(0, 260);
};
