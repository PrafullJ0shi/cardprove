# Roadmap

- Register the hosted card on the Concordium testnet Agent Registry once a wallet and free test CCD exist, then record the token id, metadata_hash, and CCDExplorer link.
- Fill the badge extension and `registrations` array, re-hash the card, and call `build_set_agent_uri`.
- Optionally complete the independent identity-provider flow for the verified-human badge. Do not claim it until that flow is finished.
- Optionally link an Ethereum address with CIS-8. Only use a key that is meant for this, never a key that holds personal funds.
- Replace the mock x402 seller with a testnet payment once a test CCD wallet can receive it without spending personal funds.
