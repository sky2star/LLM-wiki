const http = require("http");
const fs = require("fs");
const path = require("path");
const port = 8123;
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".md": "text/markdown", ".json": "application/json" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.join(__dirname, p);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    res.writeHead(200, { "Content-Type": (types[path.extname(file)] || "application/octet-stream") + "; charset=utf-8" });
    res.end(data);
  });
}).listen(port, () => console.log("Serving on http://localhost:" + port));
