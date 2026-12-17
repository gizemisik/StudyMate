const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const dist = path.join(__dirname, "..", "dist");
const indexPath = path.join(dist, "index.html");
const notFoundPath = path.join(dist, "404.html");
if (!fs.existsSync(indexPath)) {
  throw new Error("dist/index.html bulunamadı. Önce npm run predeploy çalıştırın.");
}

const geriYukleme = `<script>
(function(l) {
  if (l.search[1] === '/') {
    var decoded = l.search.slice(1).split('&').map(function(s) {
      return s.replace(/~and~/g, '&');
    }).join('?');
    window.history.replaceState(null, null,
      l.pathname.slice(0, -1) + decoded + l.hash
    );
  }
}(window.location));
</script>`;
const indexHtml = fs.readFileSync(indexPath, "utf8");
fs.writeFileSync(indexPath, indexHtml.replace("</head>", `${geriYukleme}</head>`));

fs.writeFileSync(notFoundPath, `<!doctype html><html><head><meta charset="utf-8"><title>StudyMate</title>
<script>
var segmentCount = 1;
var l = window.location;
l.replace(
  l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
  l.pathname.split('/').slice(0, 1 + segmentCount).join('/') + '/?/' +
  l.pathname.slice(1).split('/').slice(segmentCount).join('/').replace(/&/g, '~and~') +
  (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
  l.hash
);
</script></head><body></body></html>`);

execFileSync("npx", ["gh-pages", "--nojekyll", "-d", "dist"], { stdio: "inherit" });
