// The PlanVault agent. Every five minutes it looks for plans whose stop or target has been reached and sells them.
// Its wallet only pays network fees: the contract sends the money to the trader, whoever calls settle().
import { Contract, JsonRpcProvider, NonceManager, Wallet, isAddress } from "ethers";

const ABI = ["function price() view returns (uint256)", "function planCount() view returns (uint256)", "function settle(uint256)",
  "function getPlans(uint256,uint256) view returns (tuple(address trader,uint64 openedAt,uint32 checkIns,uint128 tokens,uint64 spent,uint64 returned,uint64 entry,uint64 stop,uint64 target,uint64 exit,uint64 closedAt,uint32 lastCheckInDay,uint32 tempted,uint8 result,string reason)[])"];
const MOST_PER_RUN = 8;

export async function sweep({ vault, rpc, chainId, key }, log = console.log) {
  if (!isAddress(vault)) { log("No PlanVault address in config.js yet."); return []; }
  const provider = new JsonRpcProvider(rpc, chainId, { staticNetwork: true }), read = new Contract(vault, ABI, provider);
  let price; try { price = await read.price(); } catch (e) { log("The price feed isn't usable, so nothing was sold."); return []; }
  const total = Number(await read.planCount()), due = [];
  for (let o = 0; o < total; o += 50) (await read.getPlans(o, 50)).forEach((p, i) => { if (p.result === 0n && (price <= p.stop || price >= p.target)) due.push(o + i); });
  log(`METIS ${Number(price) / 1e8}, ${total} plans, ${due.length} to sell.`); if (!due.length) return [];
  if (!key) { log("AGENT_KEY isn't set, so I can't sell them."); return []; }
  const write = read.connect(new NonceManager(new Wallet(key, provider))), sold = [];
  for (const id of due.slice(0, MOST_PER_RUN)) {
    try { const gas = await write.settle.estimateGas(id), tx = await write.settle(id, { gasLimit: gas * 13n / 10n }); sold.push([id, tx]); log(`Plan ${id}: sent ${tx.hash}`); }
    catch (e) { log(`Plan ${id}: ${e.reason || e.shortMessage || "couldn't be sold"}`); } // for example the exchange price is too far off; try again next time
  }
  return Promise.all(sold.map(async ([id, tx]) => { try { await tx.wait(1, 12000); return id; } catch (e) { log(`Plan ${id}: not confirmed yet`); return null; } }));
}

export async function run() {
  // config.js on the live site is the one place that holds the contract address
  const text = await (await fetch(process.env.URL + "/config.js")).text(), pick = k => (text.match(new RegExp("^\\s*" + k + ': "([^"]*)"', "m")) || [])[1];
  await sweep({ vault: pick("vault"), rpc: pick("rpc"), chainId: 1088, key: process.env.AGENT_KEY });
}
