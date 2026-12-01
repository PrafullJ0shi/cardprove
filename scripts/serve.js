#!/usr/bin/env node
"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { handleVerify } = require("../src/seller");

const root = path.join(__dirname, "..", "docs");
const port = Number(process.env.PORT || 8020);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
};

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  if (req.method === "POST" && url.pathname === "/verify") {
    let raw = "";
    req.on("data", (c) => { raw += c; if (raw.length > 2_000_000) req.destroy(); });
    req.on("end", () => {
      let body = {};
      try { body = raw ? JSON.parse(raw) : {}; } catch { return send(res, 400, { "content-type": "application/json" }, JSON.stringify({ error: "invalid JSON" })); }
      const out = handleVerify(req.headers, body);
      const headers = Object.assign({ "content-type": "application/json; charset=utf-8" }, out.headers || {});
      send(res, out.status, headers, JSON.stringify(out.body));
    });
    return;
  }
  let rel = decodeURIComponent(url.pathname);
  if (rel === "/") rel = "/index.html";
  const file = path.normalize(path.join(root, rel));
  if (!file.startsWith(root)) return send(res, 403, {}, "forbidden");
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, { "content-type": "text/plain" }, "not found");
    send(res, 200, { "content-type": types[path.extname(file)] || "application/octet-stream" }, data);
  });
});

server.listen(port, "127.0.0.1", () => {
  process.stdout.write("cardprove on http://localhost:" + port + "\n");
});
