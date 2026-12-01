# Go-live plan

This is the short plan requested by the Trusted Agents programme. It is written so a wallet owner can finish the on-chain steps without rewriting the agent.

## Already done, and free

- A combined ERC-8004 and A2A Agent Card is in this repository at `docs/agent-card.json`.
- The SHA-256 of that file is published in `docs/data/card-hash.json`.
- A verifier and a mock x402 path run locally. Tests cover a match, a mismatch, and the payment challenge.
- The public card URL is https://prafullj0shi.github.io/cardprove/agent-card.json

## Needs a browser and a wallet (no personal funds)

1. Install a Concordium wallet and create a **testnet** account. This is a browser or wallet-app step.
2. Request test CCD. In the wallet use Request CCD, or once per account:

       curl -X PUT https://wallet-proxy.testnet.concordium.com/v0/testnetGTUDrop/<Base58Address>

   Test CCD is free. If a faucet asks for a card or a deposit, stop.
3. Open https://testnet-agent-registry.concordium.com/ or use the official MCP tools (`build_register`). Pass:
   - `agent_uri`: https://prafullj0shi.github.io/cardprove/agent-card.json
   - `metadata_hash_hex`: the SHA-256 in `docs/data/card-hash.json`
   - the testnet sender account
4. Sign the payload in the wallet. On success, record the `token_id` and the CCDExplorer transaction link. Commit both into `docs/data/card-hash.json` and `docs/RESULTS.md`.
5. Fill the badge `params` (`tokenAddress`, `owner.account`, verify URL) and the `registrations` array. Re-host the card at the same URL, recompute the hash, and submit `build_set_agent_uri`.
6. Optional: complete the independent identity-provider flow for the verified-human badge. The badge shows that a person is accountable; it does not show who. Do not claim this badge until the issuer has granted it.
7. Optional: replace the mock x402 seller with a testnet payment endpoint once test CCD can move without spending personal funds.

## What would block a live path

A Concordium account cannot be created from this build machine. Until the wallet steps above are done, judges will have a complete card, a published hash, a verifier, and this plan, but no CCDExplorer link.
