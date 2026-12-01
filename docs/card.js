export function hexFromBuffer(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function sha256Hex(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return hexFromBuffer(digest);
}

export function isSha256Hex(value) {
  return typeof value === "string" && /^[0-9a-fA-F]{64}$/.test(value.trim());
}

export function compareHash(actual, expected) {
  if (!isSha256Hex(expected)) throw new Error("expected hash must be 64 hex characters");
  const a = actual.toLowerCase();
  const e = expected.trim().toLowerCase();
  return { sha256: a, expected: e, match: a === e };
}
