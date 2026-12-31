// Shared wallet connection for index.html and deploy.html
window.connectWallet = async function () {
  const c = window.DAPP;
  if (!window.ethereum) throw new Error("NO_WALLET");
  await window.ethereum.request({ method: "eth_requestAccounts" });
  const hex = "0x" + c.chainId.toString(16);
  if ((await window.ethereum.request({ method: "eth_chainId" })) !== hex) {
    try {
      await window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: hex }] });
    } catch (e) {
      if (e.code === 4001) throw e;
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [{
          chainId: hex,
          chainName: "Metis Andromeda",
          nativeCurrency: { name: "Metis", symbol: "METIS", decimals: 18 },
          rpcUrls: [c.rpc],
          blockExplorerUrls: [c.explorer]
        }]
      });
    }
    if ((await window.ethereum.request({ method: "eth_chainId" })) !== hex) {
      throw new Error("Please switch your wallet to Metis Andromeda.");
    }
  }
  return new ethers.BrowserProvider(window.ethereum).getSigner();
};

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
  if (codes.includes(4001) || codes.includes("ACTION_REJECTED")) return "You cancelled it in your wallet.";
  if (codes.includes(-32002)) return "Your wallet already has a request open. Open the wallet, finish or reject it, then try again.";
  if (codes.includes("INSUFFICIENT_FUNDS") || /insufficient (funds|balance)|exceeds the balance/i.test(all)) return "Not enough METIS on Andromeda to pay the network fee.";
  if (/Already checked in today/.test(all)) return "You already checked in today.";
  const useful = texts.filter(t => !/could not coalesce|^missing revert data/i.test(t)).sort((a, b) => a.length - b.length)[0];
  return ("Your wallet or Metis returned an error: " + (useful || all || "unknown")).slice(0, 260);
};
