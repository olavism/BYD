// ============================================================================
//  server.js  —  your own backend. No dependencies. Run: node server.js
//  Serves the same contract as the original:
//      GET /api/gen-secret/<6-digits>  ->  JSON array of code strings
//  Also serves the index.html page next to it so everything runs from here.
// ============================================================================

const http = require("http");
const fs = require("fs");
const path = require("path");
const { generateSecret } = require("./secret-algorithm");

const PORT = process.env.PORT || 3000;
const PAGE = path.join(__dirname, "..", "index.html");

const server = http.createServer(async (req, res) => {
  // Open CORS, same as the original (access-control-allow-origin: *)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host}`);

  // --- The API endpoint -----------------------------------------------------
  const match = url.pathname.match(/^\/api\/gen-secret\/(.+)$/);
  if (match) {
    const imei = decodeURIComponent(match[1]);
    const codes = await generateSecret(imei);
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(codes));
  }

  // --- Serve the front-end page --------------------------------------------
  if (url.pathname === "/" || url.pathname === "/index.html") {
    fs.readFile(PAGE, (err, data) => {
      if (err) {
        res.writeHead(500);
        return res.end("index.html not found");
      }
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "not found" }));
});

server.listen(PORT, () => {
  console.log(`Secret Generator running:  http://localhost:${PORT}`);
  console.log(`API endpoint:              http://localhost:${PORT}/api/gen-secret/123456`);
});
