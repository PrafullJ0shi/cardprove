# Register on the Concordium testnet

Official guide: https://docs.concordium.com/en/mainnet/how-to/integrations/agent-registry.html
Testnet registry: https://testnet-agent-registry.concordium.com/
Test CCD (once per account): `curl -X PUT https://wallet-proxy.testnet.concordium.com/v0/testnetGTUDrop/<Base58Address>`

## Values to paste

- agent_uri: `https://prafullj0shi.github.io/cardprove/agent-card.json`
- metadata_hash_hex: run `node src/cli.js hash docs/agent-card.json` and use the printed hex. It must match `docs/data/card-hash.json`.
- Hosted bytes must be exactly the committed file. Do not pretty-print the card in transit.

## After a successful mint

1. Save `token_id`, the transaction hash, and the CCDExplorer URL in `docs/data/card-hash.json`.
2. Update the badge block and `registrations` in `docs/agent-card.json`.
3. Re-run the hash command, update `docs/data/card-hash.json`, commit, and wait for GitHub Pages to serve the new bytes.
4. Call `build_set_agent_uri` with the new hash so the on-chain `metadata_hash` still matches.

Do not spend personal funds. Use only test CCD.
