"use strict";

const { verifyBytes } = require("./card");

const PRICE = "0.01";
const ASSET = "test-CCD (mock)";

function wantsPayment(headers) {
  const sig = headers["payment-signature"] || headers["PAYMENT-SIGNATURE"] || "";
  return !String(sig).startsWith("mock:ok");
}

function challenge() {
  return {
    status: 402,
    headers: { "WWW-Authenticate": 'Payment realm="cardprove", price="' + PRICE + " " + ASSET + '"' },
    body: {
      x402: true,
      price: PRICE,
      asset: ASSET,
      description: "Pay to run one Agent Card hash check. This seller is a mock: send header PAYMENT-SIGNATURE: mock:ok. It does not settle on Concordium.",
    },
  };
}

function handleVerify(headers, body) {
  if (wantsPayment(headers)) return challenge();
  const cardB64 = body && body.cardBase64;
  const expected = body && body.expectedSha256;
  if (!cardB64 || !expected) {
    return { status: 400, body: { error: "cardBase64 and expectedSha256 are required" } };
  }
  let bytes;
  try {
    bytes = Buffer.from(String(cardB64), "base64");
  } catch {
    return { status: 400, body: { error: "cardBase64 is not valid base64" } };
  }
  try {
    const result = verifyBytes(bytes, expected);
    return { status: 200, body: { paid: "mock", result } };
  } catch (err) {
    return { status: 400, body: { error: err.message } };
  }
}

module.exports = { handleVerify, PRICE, ASSET };
