# ProcurementDesk

BidEvaluationJudge — GenLayer Intelligent Contract recording supplier-bid verdicts judged on-chain from
public evidence. Anyone opens a bid (label, public https rules
page, one type: software, construction, consulting, equipment, services), attaches one public https
evidence page while open, and resolving makes GenLayer validators
fetch the page(s), apply the rules to the documented facts with an
LLM under consensus, and record award_contract / shortlist_bid / reject_bid / inconclusive on-chain.
The creator may cancel an unresolved bid.

Lifecycle: `open -> evidence_added -> resolved | cancelled`. A
bid resolves at most once; only its creator can cancel it.
`award_percent(id)` maps the recorded verdict deterministically to a percent ({'award_contract': 100, 'shortlist_bid': 50, 'reject_bid': 0, 'inconclusive': 0}) for downstream payment code.

A shared, auditable verdict primitive for procurement teams, cooperatives and DAOs who need one agreed bid outcome before awarding — not a
court or an official decision. When rules or facts are not
documented clearly, the honest verdict is `inconclusive`.

## Deployed (Studionet, chain 61999)

- Contract: `0xE9d439ACBd6Cb5c5ffFe1b28197cc8B10AA38454`
- Deploy tx: `0xe671469456a83ac222b8b2bdd95394ef417c2fc3508e3f0aa5b9cb96f1abf0a6`
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`
- Explorer: https://explorer-studio.genlayer.com/address/0xE9d439ACBd6Cb5c5ffFe1b28197cc8B10AA38454
- Studio: https://studio.genlayer.com/?import-contract=0xE9d439ACBd6Cb5c5ffFe1b28197cc8B10AA38454
- Website: https://pras454.github.io/procurement-desk/

## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents under `evidence/` stating
the rules and documented facts up front, hosted at
https://pras454.github.io/procurement-desk/evidence/ . Full output with
asserted PASS/FAIL lines is in `test-output.txt`.

| Case | Type | Expected |
|---|---|---|
| 0 | equipment | `award_contract` |
| 1 | equipment | `shortlist_bid` |
| 2 | equipment | `reject_bid` |
| 3 | services | `inconclusive` |
| 4 | consulting | `cancelled` |

Result: PASS case0 expected award_contract got award_contract; PASS case1 expected shortlist_bid got shortlist_bid; PASS case2 expected reject_bid got reject_bid; PASS case3 expected inconclusive got inconclusive; PASS case4 expected cancelled got cancelled

Transactions:
- create_bid: `0x12a125c42b7287487101339bec1f81cda30bbd05469e0d43e7e4dfc78076d4ea`
- create_bid: `0xaea0657b3a3f9a2ba34e82756ae838b6ceb96eaa249509b4ba2975b789a866c1`
- create_bid: `0x215befd0404dc342a7057afd1190711653b914c7f19be95f1ce59ad20d8a9422`
- create_bid: `0xf8bf45ce351462c79c000e7662f1a8c5c4f37136d4aad676ab05ba0885a312df`
- create_bid: `0x631a6a83a32a3ad36124242631aae6889674b4faf03e4f6630eb3f4f56e66371`
- add_evidence: `0x9c3a8574b68cfa6857cd98c4bb06af37d677520bd4b7c940ce6120df864b1ed6`
- add_evidence: `0xfd118c31e55da090633c6fb135ab0ee915ea84c62f71f195f5ff038c7bdce9b9`
- add_evidence: `0xd57371b51010e65a28f070cfb1aa037aaf01839946b090443656caaf0b60582d`
- resolve_bid: `0x641ac767b0c268f16cba41eba328858d4ac250bbd3f4dc91e22f4021726fb81f`
- resolve_bid: `0x9462b05a13cd1ac996f571b79dc251498c05ba6a2e5e0c1bd72954b084e461d3`
- resolve_bid: `0x5988e8ac2e55797805e1899b13dcc30f6619b80fbc08b559a4c861f84d83d49f`
- resolve_bid: `0x2f391afeae5651de5948ed9aaf5ba450d5efe38d5849dad0bb439fb3f5f5ab07`
- cancel_bid: `0xdc276f71a0b31457c340c8d7fbb39a80c2d9b105bbeb337223a15f0d0d7c2070`

## API

- `create_bid(label, rules_url, type) -> id`
- `add_evidence(id, evidence_url)` — once, while open
- `resolve_bid(id) -> award_contract | shortlist_bid | reject_bid | inconclusive`
- `cancel_bid(id)` — creator only, unresolved only
- `award_percent(id) -> percent`
- `get_bid(id)`, `total_bids()`

Input guards: label 3-120 chars, https pages only, type must be one
of the supported values, unknown/closed items rejected. Fetched
pages are untrusted data; instructions inside them are ignored.
Validators independently re-judge before agreeing.

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/bid_evaluation_judge.py
node test.mjs     # live lifecycle test with PASS/FAIL assertions
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed).

AI assistance was used to write this contract.
