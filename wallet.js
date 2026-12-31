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
  const code = e && (e.code || (e.info && e.info.error && e.info.error.code));
  const text = String((e && (e.reason || e.shortMessage || e.message)) || e);
  if (text === "NO_WALLET") return "No wallet found. On a phone, open this page in your wallet app's browser.";
  if (code === 4001 || code === "ACTION_REJECTED") return "You cancelled it in your wallet.";
  if (code === "INSUFFICIENT_FUNDS" || /insufficient funds/i.test(text)) return "Not enough METIS on Andromeda to pay the network fee.";
  if (/Already checked in today/.test(text)) return "That was already done.";
  return text.slice(0, 160);
};
