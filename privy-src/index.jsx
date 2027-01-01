import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { PrivyProvider, usePrivy, useLogin, useWallets } from "@privy-io/react-auth";
import { metis } from "viem/chains";

// A small bridge: the rest of the site is plain JavaScript and talks to Privy through this object
const waiting = new Set(), state = { ready: false, signedIn: false, wallet: null, embedded: false };
let act = {};
const check = () => waiting.forEach(w => w());
const until = (test, ms, why) => new Promise((resolve, reject) => {
  const stop = () => { clearTimeout(timer); waiting.delete(look); };
  const look = () => { const r = test(); if (r instanceof Error) { stop(); reject(r); } else if (r) { stop(); resolve(r); } };
  const timer = setTimeout(() => { stop(); reject(new Error(why)); }, ms);
  waiting.add(look); look();
});

function Bridge() {
  const { ready, authenticated, user, logout, exportWallet } = usePrivy(), { wallets, ready: walletsReady } = useWallets(), failed = useRef(null);
  const { login } = useLogin({ onError: code => { failed.current = code; check(); } });
  useEffect(() => {
    const main = user?.wallet?.address?.toLowerCase();
    state.ready = ready && walletsReady; state.signedIn = ready && authenticated;
    state.wallet = state.signedIn ? wallets.find(w => w.address.toLowerCase() === main) || null : null;
    state.embedded = state.wallet?.walletClientType === "privy";
    act = { login: () => { failed.current = null; login(); }, logout, exportWallet, failed };
    check();
  });
  return null;
}

let mounted = false;
export async function start(appId) {
  if (!mounted) mount(appId);
  await until(() => state.ready, 20000, "Sign-in is taking too long to load. Refresh and try again.");
}
function mount(appId) {
  mounted = true;
  const host = document.createElement("div"); document.body.append(host);
  createRoot(host).render(
    <PrivyProvider appId={appId} config={{
      loginMethods: ["wallet", "email", "twitter"],
      appearance: { theme: "#0d0f2e", accentColor: "#1fd0ff", walletChainType: "ethereum-only" },
      defaultChain: metis, supportedChains: [metis],
      embeddedWallets: { ethereum: { createOnLogin: "users-without-wallets" } }
    }}><Bridge /></PrivyProvider>);
}

export const restore = () => until(() => !state.signedIn || state.wallet, 10000, "Wallet not found").then(() => state.wallet?.address || null).catch(() => null);

export async function connect() {
  if (!state.signedIn) {
    act.login();
    await until(() => act.failed?.current ? new Error(act.failed.current === "exited_auth_flow" ? "SIGN_IN_CLOSED" : "Sign-in didn't work: " + act.failed.current) : state.signedIn, 600000, "SIGN_IN_CLOSED");
  }
  const wallet = await until(() => state.wallet, 30000, "You're signed in, but your wallet isn't connected. Open the wallet you signed in with, or sign out and try again.");
  await wallet.switchChain(metis.id);
  return { provider: await wallet.getEthereumProvider(), address: wallet.address };
}
export const account = () => ({ address: state.wallet?.address || null, embedded: state.embedded });
export const signOut = () => act.logout();
export const exportKey = () => act.exportWallet({ address: state.wallet.address });
