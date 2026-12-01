#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const { sha256Hex, verifyBytes } = require("./card");

function usage() {
  process.stderr.write(
    "Usage:\n  node src/cli.js hash <file>\n  node src/cli.js verify <file> <expected-sha256>\n"
  );
  process.exit(2);
}

const [cmd, file, expected] = process.argv.slice(2);
if (!cmd || !file) usage();
const bytes = fs.readFileSync(file);

if (cmd === "hash") {
  process.stdout.write(sha256Hex(bytes) + "\n");
  process.exit(0);
}
if (cmd === "verify") {
  if (!expected) usage();
  const result = verifyBytes(bytes, expected);
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  process.exit(result.match ? 0 : 1);
}
usage();
