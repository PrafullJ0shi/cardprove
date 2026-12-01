# Method

1. Write a combined ERC-8004 and A2A Agent Card as `docs/agent-card.json`. Follow the official field list, including a `capabilities.extensions` entry for the Concordium badge URI. Leave token coordinates empty until a registry mint exists.
2. Hash the file with SHA-256 of the exact UTF-8 bytes, including the trailing newline. Do not reformat the JSON before hashing. Store the digest in `docs/data/card-hash.json`.
3. `src/card.js` parses a card, hashes bytes, and compares an expected digest. `src/cli.js` exposes `hash` and `verify`.
4. `src/seller.js` is a mock x402 seller: a `/verify` call returns HTTP 402 until the header `PAYMENT-SIGNATURE: mock:ok` is sent, then it runs the same check. It does not settle test CCD.
5. The public page loads the hosted card, hashes it in the browser, and compares it to the published digest. It does not call a Concordium node.
6. After a testnet wallet exists, follow `docs/GOLIVE.md` and `scripts/register.md` to register the card, then fill the badge coordinates and re-hash.
