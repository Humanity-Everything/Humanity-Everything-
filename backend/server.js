

"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 3000;
const homepage = path.join(__dirname, "..", "index.html");

const server = http.createServer((req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ error: "Method not allowed" }));
  }

  const url = (req.url || "/").split("?")[0];

  if (url === "/health") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8"
    });
    return res.end(JSON.stringify({ status: "ok" }));
  }

  if (url === "/api/status") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8"
    });
    return res.end(JSON.stringify({
      name: "LifeGuard AI",
      status: "prototype",
      privacy: "No personal data is collected or stored by this server"
    }));
  }

  if (url === "/" || url === "/index.html") {
    return fs.readFile(homepage, (err, html) => {
      if (err) {
        res.writeHead(500);
        return res.end("Homepage could not be loaded");
      }

      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
      });
      res.end(html);
    });
  }

  res.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8"
  });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("LifeGuard AI server running on port " + PORT);
});
