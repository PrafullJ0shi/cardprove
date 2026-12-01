# Results

- `node --test tests/card.test.js` reports 3 passed, 0 failed (run on 1 December 2026).
- SHA-256 of `docs/agent-card.json` (exact file bytes, 3266 bytes, trailing newline included):

      2989bd081ea883d7d4a380cbb84f5090776979d36c1437fa69c64d306b1b18ba

- The digest is also stored in `docs/data/card-hash.json`. Re-run `node src/cli.js hash docs/agent-card.json` after any card edit.
- The Agent Card is hosted (once GitHub Pages is built) at https://prafullj0shi.github.io/cardprove/agent-card.json
- On-chain `metadata_hash`, `token_id`, and a CCDExplorer link are not yet available. They will be written here after a free testnet registration.
