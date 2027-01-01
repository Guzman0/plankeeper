// Compiles PlanVault and LiveCheck into artifact-vault.js. Needs solc 0.8.24: npm install solc@0.8.24
const fs = require("fs"), path = require("path"), solc = require("solc"), at = f => path.join(__dirname, f);
const src = Object.fromEntries(["PlanVault.sol", "LiveCheck.sol"].map(f => [f, { content: fs.readFileSync(at(f), "utf8") }]));
const out = JSON.parse(solc.compile(JSON.stringify({ language: "Solidity", sources: src, settings: { evmVersion: "london", optimizer: { enabled: true, runs: 200 }, outputSelection: { "*": { "*": ["abi", "evm.bytecode.object"] } } } })));
for (const e of out.errors || []) { console.log(e.formattedMessage); if (e.severity === "error") process.exit(1); }
const v = out.contracts["PlanVault.sol"].PlanVault, c = out.contracts["LiveCheck.sol"].LiveCheck;
fs.writeFileSync(at("../artifact-vault.js"), "window.VAULT_ARTIFACT = " + JSON.stringify({ abi: v.abi, bytecode: "0x" + v.evm.bytecode.object, check: "0x" + c.evm.bytecode.object }) + ";\n");
console.log("vault", v.evm.bytecode.object.length / 2, "check", c.evm.bytecode.object.length / 2);
