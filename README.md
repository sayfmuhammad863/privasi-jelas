# PrivasiJelas — Transparent vs Shielded, Explained by Simulation

An interactive educational simulator for the AnomaPay track ("Onchain Privacy
Made Easy") of the BNB Privacy Hackathon. It teaches Indonesian users the core
privacy contrast behind AnomaPay with a hands-on, three-step scenario.

**Honest status: simulation only.** There is no wallet connection, no onchain
transaction, and no real AnomaPay integration or usage claim. The shielded-pool
model follows the official AnomaPay documentation
(https://docs.anoma.net/anoma-pay-introduction): the pool total is public,
ownership inside the pool is private, and gas can be abstracted into the
payment itself.

## What it shows

- Step 1 — transparent transfer: outsiders see sender, recipient, amount, and
  every balance.
- Step 2 — shielding into the pool: outsiders see only the pool total grow.
- Step 3 — shielded transfer: outsiders see neither parties nor amount; the
  pool total does not change. Each participant sees only their own balance.
- A pre-send checklist and a plain-language glossary (Indonesian UI).

## Run

Open `index.html` in a browser (static, no build, no dependencies), or serve
the folder with any static host.

## Test

```sh
npm test   # node --test, 4 tests
```

Tests cover: transparent history fully public; shielding hides ownership while
pool total stays public; shielded transfer hides parties/amount and preserves
pool total; overspending rejected in both modes.

## Roadmap

- Visual note/commitment animation inside the pool.
- English toggle.
- If official AnomaPay testnet access opens without capital/KYC, link out to
  it — never custody user funds here.

Pitch video: `video/privasi-jelas-pitch.mp4` (120s, 1280x720, silent slides, honest simulation label).
