// Runs the PlanVault agent every five minutes. The code is in agent-src/agent.mjs, bundled into agent-src/bundle.mjs.
import { run } from "../../agent-src/bundle.mjs";
export default async () => { await run(); };
export const config = { schedule: "*/5 * * * *" };
