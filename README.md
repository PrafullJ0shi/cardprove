<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.png">
    <img alt="cardprove: prove a hosted Agent Card still matches its SHA-256 hash" src="docs/assets/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-3F4A32"></a>
  <img alt="Node.js 18+" src="https://img.shields.io/badge/node-18%2B-3F4A32">
  <img alt="Agent Card: ERC-8004 + A2A" src="https://img.shields.io/badge/Agent%20Card-ERC--8004%20%2B%20A2A-3F4A32">
  <img alt="Tests: 3 passed" src="https://img.shields.io/badge/node%20--test-3%20passed-3F4A32">
  <img alt="Concordium registry: not yet registered" src="https://img.shields.io/badge/Concordium-not%20yet%20registered-3F4A32">
</p>

# cardprove: verify an AI Agent Card against its SHA-256 hash for the Concordium Agent Registry

**cardprove** checks that a hosted AI Agent Card (ERC-8004 and A2A JSON) still matches the
SHA-256 hash recorded for it. That hash is what the [Concordium](https://www.concordium.com)
Agent Registry stores on-chain as `metadata_hash`, so if the card is edited after registration,
the check fails. cardprove is a Node.js CLI, a browser checker, and a small agent that offers the
same check as a paid call over a mock x402 endpoint. It also publishes its own Agent Card.

**Live demo:** [prafullj0shi.github.io/cardprove](https://prafullj0shi.github.io/cardprove/) ·
**Agent Card:** [agent-card.json](https://prafullj0shi.github.io/cardprove/agent-card.json)

![The cardprove page: the hosted card matches its recorded hash](docs/assets/demo.png)

## What it does

- Hashes the exact bytes of an Agent Card file with SHA-256 and prints the hex digest.
- Compares a card file with an expected digest and reports a match or a mismatch.
- Serves `POST /verify`, which answers HTTP 402 until a payment header is sent, then runs the
  same check (mock x402; nothing is settled).
- Hashes the hosted card in the browser and compares it with
  [docs/data/card-hash.json](docs/data/card-hash.json).

## Why it matters

An agent registry is only as trustworthy as the link between the on-chain record and the
card it points to. Anyone can host a JSON file; a hash check shows whether it is still the file
that was registered.

## Status

Version 0.1.0. What is true today ([full results](docs/RESULTS.md)):

- `npm test` reports **3 passed, 0 failed**: the published digest, a mismatch, a malformed card
  and the mock payment challenge.
- SHA-256 of `docs/agent-card.json` (3,266 bytes, trailing newline included):
  `2989bd081ea883d7d4a380cbb84f5090776979d36c1437fa69c64d306b1b18ba`.
- The card is not yet registered on the Concordium testnet, so it has no token id or
  CCDExplorer link. The "Verified by Concordium" human badge is not claimed.

## Quick start (Windows)

You need [Node.js 18+](https://nodejs.org) and [Git](https://git-scm.com). There are no npm
dependencies. In PowerShell:

```powershell
git clone https://github.com/PrafullJ0shi/cardprove
cd cardprove
node src/cli.js hash docs/agent-card.json
npm start
```

Open http://localhost:8020. The same commands work on macOS and Linux.

## Usage

```powershell
node src/cli.js hash docs/agent-card.json
node src/cli.js verify docs/agent-card.json 2989bd081ea883d7d4a380cbb84f5090776979d36c1437fa69c64d306b1b18ba
```

With `npm start` running, the paid check (mock x402):

```powershell
$card = [Convert]::ToBase64String([IO.File]::ReadAllBytes("docs\agent-card.json"))
$body = @{ cardBase64 = $card; expectedSha256 = "2989bd081ea883d7d4a380cbb84f5090776979d36c1437fa69c64d306b1b18ba" } | ConvertTo-Json
Invoke-WebRequest -Method Post -Uri http://localhost:8020/verify -Body $body -ContentType "application/json" -SkipHttpErrorCheck   # HTTP 402
Invoke-WebRequest -Method Post -Uri http://localhost:8020/verify -Body $body -ContentType "application/json" -Headers @{ "PAYMENT-SIGNATURE" = "mock:ok" }
```

`-SkipHttpErrorCheck` needs PowerShell 7. Registration steps for the Concordium testnet are in
[scripts/register.md](scripts/register.md) and [docs/GOLIVE.md](docs/GOLIVE.md).

## How it works

```mermaid
flowchart LR
  C["agent-card.json<br/>exact bytes"] --> H["SHA-256"]
  H --> V{"equal?"}
  R["Concordium Agent Registry<br/>metadata_hash"] --> V
  V -->|yes| M["match"]
  V -->|no| X["mismatch: card changed"]
```

The card is never reformatted before hashing, because whitespace changes the digest. The
browser uses Web Crypto; the CLI and the seller use Node's `crypto`. Details:
[docs/METHOD.md](docs/METHOD.md).

## Tests

```powershell
npm test
```

Result on 1 December 2026: 3 passed, 0 failed.

## Project structure

```text
src/card.js            hashing and verification
src/cli.js             hash and verify commands
src/seller.js          mock x402 POST /verify
docs/agent-card.json   this agent's ERC-8004 and A2A card
docs/data/card-hash.json  recorded digest
docs/index.html        browser checker
docs/*.md              method, results, roadmap, go-live notes
scripts/register.md    Concordium testnet registration steps
tests/card.test.js     Node test runner suite
```

## Documentation

[Method](docs/METHOD.md) · [Results](docs/RESULTS.md) · [Roadmap](docs/ROADMAP.md) ·
[Go-live notes](docs/GOLIVE.md) · [Changelog](CHANGELOG.md) · [Design notes](DESIGN.md)

## Roadmap

- Register the card on the Concordium testnet Agent Registry and record the token id,
  `metadata_hash` and CCDExplorer link.
- Fill the badge extension and `registrations` array, re-hash, and update the agent URI.
- Replace the mock x402 seller with a testnet payment in test CCD.

## Limits

- Not registered on-chain yet; the page compares with a digest stored in this repository, not
  one read from a Concordium node.
- x402 is a mock. No payment is settled.
- The identity-provider "verified human" badge is a separate step and is not claimed.

## Credits

Fonts: Gabarito, Atkinson Hyperlegible and IBM Plex Mono (SIL Open Font License). This project
was built with AI-assisted coding. Every figure in this README comes from a script in this
repository and can be re-run.

## Licence

MIT. See [LICENSE](LICENSE).
