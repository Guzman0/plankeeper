# PlanKeeper

An agent that holds traders to their own plan, built on Metis Andromeda.

- **Live app:** https://plankeeper-metis.netlify.app
- **Contract:** [`0x9aA9C90E98AE9d0b6C966D71877c52AA55F7028E`](https://andromeda-explorer.metis.io/address/0x9aA9C90E98AE9d0b6C966D71877c52AA55F7028E)

1. **Lock** an entry, stop, target and reason on-chain before the trade. A locked plan can't be edited or deleted.
2. **Get questioned.** The agent checks the plan against live prices, recent volatility, the 20-day trend and your past record.
3. **Get watched.** While the page is open, the agent checks whether your stop or target has been hit since you locked the plan.
4. **Close** it and get a verdict: did you follow the plan or break it?

## What it is and isn't

- The agent is rule-based. Every check is in `agent.js`. It doesn't use a language model yet.
- It never holds funds or places trades. The contract has no owner.
- Exit prices are reported by the trader.
- The contract has not been audited, and nothing here is financial advice.

## Files

- `contracts/PlanKeeper.sol`: Solidity 0.8.24, optimizer on with 200 runs, EVM version `london`
- `agent.js`: the agent's checks
- `index.html`, `app.js`, `chart.js`: the app and its interactive chart
- `deploy.html`: deploys the contract from your own wallet
- `config.js`: contract address and network settings

## Run your own copy

Host the folder, open `/deploy.html` with a wallet holding a little METIS on Andromeda, put the new address in `config.js`, and upload again.

## Sign-in

Set `privyAppId` in `config.js` to let people sign in with email or a wallet through Privy. Leave it empty to use browser wallets only. `privy-src/` holds the source; run `npm install --legacy-peer-deps && npm run build` there to rebuild `privy/`.

## Money plans (not live yet)

`contracts/PlanVault.sol` locks a plan together with 1 to 10 USDC. It buys METIS on Netswap when the plan opens and sells when Chainlink's METIS price reaches the stop or target. It also keeps each trader's check-in notes, one review per closed plan, and a public record (plans kept and broken, streak, best run). It has no owner and no fee, and plans can't be edited. It hasn't been audited.

- `vault.js`: the Money plan page. Hidden until `vault` is set in `config.js`.
- `agent-src/agent.mjs`: runs every five minutes on Netlify and sells plans that are due. It needs `AGENT_KEY`, the private key of a separate wallet that only holds a little METIS for fees. The contract pays the trader, whoever triggers the sale. After editing it, run `npm install && npm run build` in `agent-src`.
- `netlify/functions/plan.mjs`: turns a sentence into a plan with Claude through Netlify's AI Gateway. Off unless `AI_HELPER` is `on`.
- `deploy-vault.html`: rehearses whole plans on Metis with a read-only call (`contracts/LiveCheck.sol`), then deploys from a browser wallet.
