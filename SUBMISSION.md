# GenLayer Portal — Builder > Projects: ProcurementDesk (pipeline minggu ke-3, slot reset Senin 28 Dec 2026 06:59 WIB)

Paket siap salin format Project Explorer terbukti (WarrantyDesk/MilestoneDesk/AppealDesk/PermitDesk). 20-4.000 PTS, poin bukan tunai, penerimaan tidak terjamin. Form TIDAK menyimpan isian bila back ditekan — jangan back di tengah form. Cek My submissions dulu; jangan submit sebelum slot reset.

## LANGKAH PARENT SEBELUM SUBMIT (repo unik — PAT tidak bisa buat repo)
1. Buat repo GitHub BARU via browser: `Pras454/procurement-desk` (publik, kosong, tanpa README awal).
2. Jalankan `cd ~/workspace/genlayer/project6 && python3 push-to-github.py` (root repo baru, termasuk index.html + logo.png).
3. Verifikasi https://github.com/Pras454/procurement-desk HTTP 200.
JANGAN pakai root Pras454.github.io sebagai Evidence/GitHub (duplikat ditolak); subfolder pras454.github.io/procurement-desk/ hanya Website live + hosting evidence JSON.

## Urutan isi dari atas
1. Application Date: biarkan.
2. **01 Identity — Choose logo**: upload `logo.png` paket ini (512x512 PNG, 9861 byte, syarat 128-2048 px maks 2 MB — lolos).
3. **Project Name**: Field 1. **Primary Tag**: Dispute Resolution (terbukti ada di dropdown live). **Tag 1**: Evidence Assessment. **Tag 2**: Oracle Verification (bila opsi persis tidak ada, ambil topik terdekat).
4. **02 One-liner**: Field 2. **03 Description**: Field 3. **04 Demo URL**: KOSONGKAN.
5. **05 How-to**: Step 01 Field 4-5, Add another step, Step 02 Field 6-7, Add another step, Step 03 Field 8-9.
6. **06 Expected verification outcome**: Field 10. **Contract Link 1**: Field 11.
7. **07 Website**: Field 12. **GitHub**: Field 13.
8. **Evidence wajib GitHub Repository**: Add Evidence, tempel Field 14. Hapus kotak evidence kosong tambahan. Bila form menolak: STOP, screenshot pesan persis.
9. Captcha, Submit contribution sekali, screenshot hasil. Jangan submit ulang.

## Field 1 — Project Name (15 karakter)
```
ProcurementDesk
```

## Field 2 — One-liner (163 karakter)
```
ProcurementDesk: supplier-bid verdicts judged on-chain — validators fetch public rules and evidence and agree award_contract / shortlist_bid / reject_bid on-chain.
```

## Field 3 — Description (828 karakter)
```
ProcurementDesk is a web app for supplier-bid verdicts judged on-chain on GenLayer. Rules are published as a public page; a bid is opened with a label, rules URL and type, an evidence page is attached, and GenLayer validators fetch both pages and judge them with an LLM under consensus, recording award_contract / shortlist_bid / reject_bid / inconclusive on-chain. The live app shows bids read directly from Studionet, explains the workflow, and generates an evidence JSON plus create_bid arguments. New work: BidEvaluationJudge contract (Studionet 61999, 0xE9d439ACBd6Cb5c5ffFe1b28197cc8B10AA38454) with a deterministic award_percent view, and this frontend, distinct from our earlier Desk projects and standalone Intelligent Contracts. Verified live with 5 asserted PASS cases (see repo test output). AI assistance disclosed.
```

## Field 4 — How-to step 1 heading (17 karakter)
```
Open the live app
```

## Field 5 — How-to step 1 instruction (159 karakter)
```
Open https://pras454.github.io/procurement-desk/ . Read the workflow and the live bid list loaded from Studionet. No wallet, key or funds are needed to review.
```

## Field 6 — How-to step 2 heading (18 karakter)
```
Check the contract
```

## Field 7 — How-to step 2 instruction (178 karakter)
```
Open the Contract Link (GenLayer Explorer) for BidEvaluationJudge on Studionet 61999 and confirm the contract address and its transactions, including the verified live test bids.
```

## Field 8 — How-to step 3 heading (24 karakter)
```
Try a new bid (optional)
```

## Field 9 — How-to step 3 instruction (225 karakter)
```
In the app, fill the generator to get an evidence JSON and exact create_bid arguments, then submit create_bid, add_evidence and resolve_bid in GenLayer Studio (linked from the app) using public https rules and evidence pages.
```

## Field 10 — Expected verification outcome (312 karakter)
```
The steward sees the live ProcurementDesk app with bids read from Studionet and their verdicts. The Explorer contract link shows BidEvaluationJudge at 0xE9d439ACBd6Cb5c5ffFe1b28197cc8B10AA38454 with matching deploy and resolve transactions, proving the app is backed by a real Intelligent Contract, not a mockup.
```

## Field 11 — Contract Link 1 (87 karakter)
```
https://explorer-studio.genlayer.com/address/0xE9d439ACBd6Cb5c5ffFe1b28197cc8B10AA38454
```

## Field 12 — Website (43 karakter)
```
https://pras454.github.io/procurement-desk/
```

## Field 13 — GitHub (repo baru unik) (43 karakter)
```
https://github.com/Pras454/procurement-desk
```

## Field 14 — Evidence wajib GitHub Repository (root repo baru unik) (43 karakter)
```
https://github.com/Pras454/procurement-desk
```

## Detail pendukung
Contract (Studionet 61999):
0xE9d439ACBd6Cb5c5ffFe1b28197cc8B10AA38454
Deploy tx: 0xe671469456a83ac222b8b2bdd95394ef417c2fc3508e3f0aa5b9cb96f1abf0a6
create_bid tx: 0x12a125c42b7287487101339bec1f81cda30bbd05469e0d43e7e4dfc78076d4ea
create_bid tx: 0xaea0657b3a3f9a2ba34e82756ae838b6ceb96eaa249509b4ba2975b789a866c1
create_bid tx: 0x215befd0404dc342a7057afd1190711653b914c7f19be95f1ce59ad20d8a9422
create_bid tx: 0xf8bf45ce351462c79c000e7662f1a8c5c4f37136d4aad676ab05ba0885a312df
create_bid tx: 0x631a6a83a32a3ad36124242631aae6889674b4faf03e4f6630eb3f4f56e66371
add_evidence tx: 0x9c3a8574b68cfa6857cd98c4bb06af37d677520bd4b7c940ce6120df864b1ed6
add_evidence tx: 0xfd118c31e55da090633c6fb135ab0ee915ea84c62f71f195f5ff038c7bdce9b9
add_evidence tx: 0xd57371b51010e65a28f070cfb1aa037aaf01839946b090443656caaf0b60582d
resolve_bid tx: 0x641ac767b0c268f16cba41eba328858d4ac250bbd3f4dc91e22f4021726fb81f
resolve_bid tx: 0x9462b05a13cd1ac996f571b79dc251498c05ba6a2e5e0c1bd72954b084e461d3
resolve_bid tx: 0x5988e8ac2e55797805e1899b13dcc30f6619b80fbc08b559a4c861f84d83d49f
resolve_bid tx: 0x2f391afeae5651de5948ed9aaf5ba450d5efe38d5849dad0bb439fb3f5f5ab07
cancel_bid tx: 0xdc276f71a0b31457c340c8d7fbb39a80c2d9b105bbeb337223a15f0d0d7c2070
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6
Logo: logo.png 512x512, 9861 byte.
Hasil uji: PASS case0 expected award_contract got award_contract; PASS case1 expected shortlist_bid got shortlist_bid; PASS case2 expected reject_bid got reject_bid; PASS case3 expected inconclusive got inconclusive; PASS case4 expected cancelled got cancelled

Kejujuran karya: produk baru domain supplier-bid verdicts judged on-chain (kontrak BidEvaluationJudge + frontend ProcurementDesk), bukan submit ulang WarrantyDesk/MilestoneDesk/AppealDesk/PermitDesk atau IC standalone. Bukti uji dokumen JSON contoh di repo sendiri, dinyatakan di README. AI assistance disclosed di Description.
