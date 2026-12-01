"use strict";

const { createHash } = require("node:crypto");

function sha256Hex(bytes) {
  if (!Buffer.isBuffer(bytes)) bytes = Buffer.from(bytes);
  return createHash("sha256").update(bytes).digest("hex");
}

function parseCard(bytes) {
  const text = Buffer.from(bytes).toString("utf8");
  let card;
  try {
    card = JSON.parse(text);
  } catch {
    throw new Error("card is not valid JSON");
  }
  if (!card || typeof card !== "object" || Array.isArray(card)) {
    throw new Error("card must be a JSON object");
  }
  if (typeof card.name !== "string" || card.name.trim() === "") {
    throw new Error("card is missing a name");
  }
  if (typeof card.description !== "string" || card.description.trim() === "") {
    throw new Error("card is missing a description");
  }
  if (card.type !== "https://eips.ethereum.org/EIPS/eip-8004#registration-v1") {
    throw new Error("card type must be the ERC-8004 registration-v1 URI");
  }
  return card;
}

function verifyBytes(bytes, expectedHex) {
  if (typeof expectedHex !== "string" || !/^[0-9a-fA-F]{64}$/.test(expectedHex.trim())) {
    throw new Error("expected hash must be 64 hex characters");
  }
  const card = parseCard(bytes);
  const actual = sha256Hex(bytes);
  const expected = expectedHex.trim().toLowerCase();
  return {
    name: card.name,
    version: card.version || null,
    bytes: Buffer.from(bytes).length,
    sha256: actual,
    expected,
    match: actual === expected,
  };
}

module.exports = { sha256Hex, parseCard, verifyBytes };
