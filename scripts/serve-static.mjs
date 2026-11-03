/**
 * Minimal static server for the exported site, mirroring how Cloudflare Pages serves
 * `out/`: `/route/` → `route/index.html`, `/route` → 308 to `/route/`, unknown → 404.html.
 * Used by the Playwright suites; never in production.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { gzipSync } from "node:zlib";

const root = process.env.OUT_DIR ?? "out";
const port = Number(process.env.PORT ?? 4173);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain", ".json": "application/json", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

async function exists(p) {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.includes("..")) {
    res.writeHead(400).end();
    return;
  }
  let file = join(root, normalize(pathname));
  if (pathname.endsWith("/")) file = join(file, "index.html");
  else if (!extname(pathname) && (await exists(join(file, "index.html")))) {
    res.writeHead(308, { Location: `${pathname}/${url.search}` }).end();
    return;
  }
  if (!(await exists(file))) {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(await readFile(join(root, "404.html")).catch(() => "Not found"));
    return;
  }
  // Cloudflare Pages compresses text assets at the edge; mirror that so measurements are realistic.
  const body = await readFile(file);
  const type = types[extname(file)] ?? "application/octet-stream";
  const compressible = /^(text\/|application\/(json|xml|javascript))/.test(type);
  if (compressible && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "")) {
    res.writeHead(200, { "Content-Type": type, "Content-Encoding": "gzip", Vary: "Accept-Encoding" });
    res.end(gzipSync(body));
    return;
  }
  res.writeHead(200, { "Content-Type": type });
  res.end(body);
}).listen(port, () => console.log(`static site on http://localhost:${port} from ${root}`));
