import { sha256Hex, compareHash } from "./card.js";

const statusEl = document.getElementById("status");
const hashEl = document.getElementById("live-hash");
const publishedEl = document.getElementById("published-hash");
const matchEl = document.getElementById("match");
const inputEl = document.getElementById("expected");
const checkBtn = document.getElementById("check");
const resetBtn = document.getElementById("reset");
const nameEl = document.getElementById("card-name");
const descEl = document.getElementById("card-desc");
const skillsEl = document.getElementById("card-skills");
const badgeEl = document.getElementById("badge-status");

let cardBytes = null;
let published = null;

function setMatch(ok, text) {
  matchEl.textContent = text;
  matchEl.className = ok ? "ok" : "bad";
}

async function load() {
  const [cardRes, hashRes] = await Promise.all([
    fetch("./agent-card.json"),
    fetch("./data/card-hash.json"),
  ]);
  if (!cardRes.ok) throw new Error("could not load the Agent Card");
  cardBytes = await cardRes.arrayBuffer();
  published = await hashRes.json();
  const card = JSON.parse(new TextDecoder().decode(cardBytes));
  nameEl.textContent = card.name;
  descEl.textContent = card.description;
  skillsEl.replaceChildren();
  for (const skill of card.skills || []) {
    const li = document.createElement("li");
    const strong = document.createElement("strong");
    strong.textContent = skill.name;
    li.append(strong, document.createTextNode(" — " + skill.description));
    skillsEl.append(li);
  }
  const badge = card.capabilities && card.capabilities.extensions && card.capabilities.extensions[0];
  const pending = !badge || badge.params.status === "not-registered" || !badge.params.tokenAddress;
  badgeEl.textContent = pending
    ? "The badge block is in the card, but on-chain coordinates are empty. This agent is not registered yet, and it does not claim a verified-human badge."
    : "A token address is present in the card. Confirm it on the testnet registry and on CCDExplorer before treating the badge as live.";
  const live = await sha256Hex(cardBytes);
  hashEl.textContent = live;
  publishedEl.textContent = published.sha256;
  inputEl.value = published.sha256;
  const same = live === published.sha256;
  statusEl.textContent = same
    ? "The hosted card matches the published SHA-256 in this repository. The hash is not yet stored on the Concordium registry."
    : "The hosted card no longer matches the published SHA-256. Re-run the CLI and update docs/data/card-hash.json.";
  setMatch(same, same ? "Match" : "Mismatch");
}

checkBtn.addEventListener("click", async () => {
  if (!cardBytes) return;
  try {
    const live = await sha256Hex(cardBytes);
    const result = compareHash(live, inputEl.value);
    hashEl.textContent = result.sha256;
    setMatch(result.match, result.match ? "Match" : "Mismatch");
  } catch (err) {
    setMatch(false, err.message);
  }
});

resetBtn.addEventListener("click", () => {
  if (published) inputEl.value = published.sha256;
  checkBtn.click();
});

load().catch((err) => {
  statusEl.textContent = err.message;
  setMatch(false, "Could not load the card");
});
