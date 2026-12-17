const http = require("http");
const fs = require("fs");
const path = require("path");

const dist = path.resolve(__dirname, "..", "dist");
const port = Number(process.env.PORT || 8090);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
};

http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.startsWith("/studymate/")) pathname = pathname.slice("/studymate".length);
  if (pathname === "/studymate") pathname = "/";
  if (pathname === "/") pathname = "/index.html";

  const dosya = path.resolve(dist, `.${pathname}`);
  if (!dosya.startsWith(dist + path.sep)) {
    response.writeHead(403).end();
    return;
  }

  fs.stat(dosya, (hata, bilgi) => {
    const hedef = !hata && bilgi.isFile() ? dosya : path.join(dist, "index.html");
    fs.readFile(hedef, (okumaHatasi, veri) => {
      if (okumaHatasi) {
        response.writeHead(404).end("Bulunamadı");
        return;
      }
      response.writeHead(200, {
        "Content-Type": mime[path.extname(hedef)] || "application/octet-stream",
        "Cache-Control": "no-cache",
      });
      response.end(veri);
    });
  });
}).listen(port, () => {
  console.log(`StudyMate production preview: http://localhost:${port}/studymate/`);
});
