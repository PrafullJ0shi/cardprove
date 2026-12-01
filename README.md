# cardprove

A small agent that proves a hosted Agent Card still matches a SHA-256 hash. That is the check the Concordium Agent Registry stores on-chain as `metadata_hash`.

The agent publishes its own combined [ERC-8004](https://eips.ethereum.org/EIPS/eip-8004) and A2A Agent Card, ready to register on the [Concordium testnet registry](https://testnet-agent-registry.concordium.com/). On-chain coordinates in the card are empty until a token is minted. The independent “Verified by Concordium” human badge is a separate identity-provider step and is not claimed here.

![cardprove](docs/assets/banner-light.png)

**Demo:** https://prafullj0shi.github.io/cardprove/
**Card:** https://prafullj0shi.github.io/cardprove/agent-card.json
**SHA-256 (exact file bytes):** `2989bd081ea883d7d4a380cbb84f5090776979d36c1437fa69c64d306b1b18ba`

## How it works

1. `docs/agent-card.json` is the source of truth. Hash the exact UTF-8 bytes. Do not reformat the file.
2. `node src/cli.js hash docs/agent-card.json` prints the digest. `verify` compares a file to an expected hex string.
3. A mock x402 seller at `POST /verify` returns HTTP 402 until you send `PAYMENT-SIGNATURE: mock:ok`. It then runs the same check. It does not settle test CCD.
4. The public page hashes the hosted card in the browser and compares it to `docs/data/card-hash.json`. It does not talk to a Concordium node.

## How to run

```bash
npm test
node src/cli.js hash docs/agent-card.json
node src/cli.js verify docs/agent-card.json 2989bd081ea883d7d4a380cbb84f5090776979d36c1437fa69c64d306b1b18ba
PORT=8020 npm start
```

Then open http://localhost:8020/

## Tests

`node --test tests/card.test.js` reports 3 passed, 0 failed. The suite checks the published digest, a mismatch, a malformed card, and the mock payment challenge.

## What is still off-chain

Registration mints a CIS-8004 token and stores this hash as `metadata_hash`. That needs a Concordium testnet wallet and a signed transaction. Test CCD is free; if a faucet asks for a card or a deposit, stop. A CCDExplorer link and a filled badge will be added after that step. See [docs/GOLIVE.md](docs/GOLIVE.md) and [scripts/register.md](scripts/register.md).

This project was built with AI-assisted coding. Every figure in this README comes from a script in the repository and can be re-run.

## Licence

MIT. See [LICENSE](LICENSE).
