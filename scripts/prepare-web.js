const fs = require("fs");
const path = require("path");

const dist = path.join(__dirname, "..", "dist");
const indexPath = path.join(dist, "index.html");
if (!fs.existsSync(indexPath)) {
  throw new Error("dist/index.html bulunamadı.");
}

const pwaHead = `
    <meta name="theme-color" content="#1F4E79" />
    <meta name="description" content="Üniversite ders, ödev ve sınav takip uygulaması" />
    <link rel="manifest" href="/studymate/manifest.json" />
    <link rel="apple-touch-icon" href="/studymate/studymate-192.png" />
    <script>
      if ("serviceWorker" in navigator) {
        window.addEventListener("load", function () {
          navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(function () {});
        });
      }
    </script>`;

let html = fs.readFileSync(indexPath, "utf8");
if (!html.includes('rel="manifest"')) {
  html = html.replace("</head>", `${pwaHead}\n  </head>`);
}
fs.writeFileSync(indexPath, html);
fs.writeFileSync(path.join(dist, "404.html"), html);
