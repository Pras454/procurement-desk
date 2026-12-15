// Live lifecycle test on Studionet. Evidence = small public JSON
// documents hosted under this slug, rules/facts stated up front.
// Expected verdicts are asserted and printed as PASS/FAIL lines.
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/procurement-desk/evidence";
const RULES = `${BASE}/tender-requirements.json`;
const CASES = [{"label": "Office laptops tender Lot 1", "kind": "equipment", "ev": "bid-award.json", "exp": "award_contract"}, {"label": "Office laptops tender Lot 2", "kind": "equipment", "ev": "bid-shortlist.json", "exp": "shortlist_bid"}, {"label": "Office laptops tender Lot 3", "kind": "equipment", "ev": "bid-reject.json", "exp": "reject_bid"}, {"label": "Bid with no document", "kind": "services", "ev": "", "exp": "inconclusive"}, {"label": "Withdrawn consulting bid", "kind": "consulting", "ev": "", "exp": "cancelled"}];
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
const base = Number(await readRetry("total_bids", []));
console.log("total before", base);
for (const c of CASES) await write(addr, "create_bid", [c.label, RULES, c.kind]);
for (let i = 0; i < CASES.length; i++) {
  if (CASES[i].ev) await write(addr, "add_evidence", [base + i, `${BASE}/${CASES[i].ev}`]);
}
for (let i = 0; i < CASES.length; i++) {
  const c = CASES[i];
  if (c.exp === "cancelled") {
    await write(addr, "cancel_bid", [base + i]);
  } else {
    for (let attempt = 0; attempt < 3; attempt++) {
      try { await write(addr, "resolve_bid", [base + i]); }
      catch (e) { console.log("resolve error case" + i, String(e.message || e).slice(0, 160)); }
      const chk = await readRetry("get_bid", [base + i]);
      if (chk.status === "resolved") break;
      console.log("resolve not recorded case" + i + " attempt " + attempt + ", retrying");
    }
  }
  const got = await readRetry("get_bid", [base + i]);
  console.log("case" + i, got);
  const ok = c.exp === "cancelled" ? got.status === "cancelled" : got.verdict === c.exp;
  console.log((ok ? "PASS" : "FAIL") + " case" + i + " expected " + c.exp + " got " + (got.verdict || got.status));
}

for (let i = 0; i < CASES.length - 1; i++) {
  console.log("percent case" + i, await readRetry("award_percent", [base + i]));
}

console.log("total after", await readRetry("total_bids", []));
