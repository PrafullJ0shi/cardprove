# cardprove — design

## What it is

cardprove is a small agent that proves a hosted Agent Card still matches a SHA-256 hash. That is the check the Concordium registry stores on-chain as `metadata_hash`. The agent also publishes its own combined ERC-8004 and A2A Agent Card, ready to register on the Concordium testnet registry, and it exposes a mock x402 path for a paid verify call.

This is a new agent, not a fork of an earlier project. The same card and verify steps can later be attached to another agent.

## Colour and type

- Paper `#F6F2EA`, ink `#1A1916`, muted `#5E5A52`, line `#D9D3C7`.
- One accent: `#3F4A32`, with a darker companion `#A3B08C` on the dark banner only.
- Display: Gabarito. Body: Atkinson Hyperlegible. At most those two distinctive families. IBM Plex Mono is used only for hashes and addresses.
- No gradients, no glows, no emoji.

## Honesty

- The public page and the CLI compute a SHA-256 of exact card bytes. They do not talk to a Concordium node until a wallet and a testnet registration exist.
- The Agent Card's badge block is present, but on-chain coordinates stay empty until a token is minted. The page labels this as pending, not verified.
- The "Verified by Concordium" human badge is issued by an independent identity provider and is a browser step. This repository does not claim that badge.
- x402 on the demo is a mock. A live testnet payment would need a Concordium account and free test CCD.
- Do not spend personal funds. Test CCD is free. If a faucet asks for a card or a deposit, stop.
