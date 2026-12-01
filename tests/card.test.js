"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { sha256Hex, parseCard, verifyBytes } = require("../src/card");
const { handleVerify } = require("../src/seller");

const root = path.join(__dirname, "..");
const cardPath = path.join(root, "docs/agent-card.json");
const hashPath = path.join(root, "docs/data/card-hash.json");

describe("cardprove", () => {
  it("hashes the hosted Agent Card to the published digest", () => {
    const bytes = fs.readFileSync(cardPath);
    const published = JSON.parse(fs.readFileSync(hashPath, "utf8"));
    const digest = sha256Hex(bytes);
    assert.equal(digest, published.sha256);
    assert.equal(bytes.length, published.bytes);
    const card = parseCard(bytes);
    assert.equal(card.name, "cardprove");
    assert.equal(card.type, "https://eips.ethereum.org/EIPS/eip-8004#registration-v1");
    assert.equal(card.x402Support, true);
    assert.equal(card.registrations.length, 0);
    const badge = card.capabilities.extensions[0];
    assert.equal(badge.uri, "https://docs.concordium.com/a2a-extensions/concordium-badge/v1");
    assert.equal(badge.params.status, "not-registered");
    assert.equal(badge.params.tokenAddress, "");
  });

  it("accepts a matching hash and rejects a mismatch or a broken card", () => {
    const bytes = fs.readFileSync(cardPath);
    const digest = sha256Hex(bytes);
    const ok = verifyBytes(bytes, digest.toUpperCase());
    assert.equal(ok.match, true);
    const bad = verifyBytes(bytes, "0".repeat(64));
    assert.equal(bad.match, false);
    assert.throws(() => verifyBytes(bytes, "abc"), /64 hex/);
    assert.throws(() => parseCard(Buffer.from("{")), /not valid JSON/);
    assert.throws(
      () => parseCard(Buffer.from('{"type":"https://eips.ethereum.org/EIPS/eip-8004#registration-v1","name":"","description":"x"}')),
      /name/
    );
  });

  it("charges a mock x402 payment before running a verify", () => {
    const bytes = fs.readFileSync(cardPath);
    const expected = sha256Hex(bytes);
    const body = { cardBase64: bytes.toString("base64"), expectedSha256: expected };
    const unpaid = handleVerify({}, body);
    assert.equal(unpaid.status, 402);
    assert.equal(unpaid.body.x402, true);
    const paid = handleVerify({ "payment-signature": "mock:ok" }, body);
    assert.equal(paid.status, 200);
    assert.equal(paid.body.paid, "mock");
    assert.equal(paid.body.result.match, true);
    const missing = handleVerify({ "payment-signature": "mock:ok" }, {});
    assert.equal(missing.status, 400);
  });
});
