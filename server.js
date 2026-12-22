const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = path.resolve(__dirname);
const DATA_FILE = path.join(ROOT, "data", "site-content.json");
const UPLOAD_DIR = path.join(ROOT, "assets", "uploads");
const MAX_BODY_BYTES = 15 * 1024 * 1024;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon"
};

const EXT_BY_MIME = {
  png: "png",
  jpeg: "jpg",
  jpg: "jpg",
  webp: "webp",
  gif: "gif",
  "svg+xml": "svg"
};

const sendJson = (res, status, payload) => {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
};

const readJsonBody = (req) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;

    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Payload too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(JSON.parse(raw || "{}"));
      } catch {
        reject(Object.assign(new Error("Invalid JSON body"), { status: 400 }));
      }
    });

    req.on("error", (err) => reject(err));
  });

const handleApi = async (req, res, reqPath) => {
  if (req.method === "GET" && reqPath === "/api/health") {
    return sendJson(res, 200, { ok: true, mode: "local" });
  }

  if (req.method === "GET" && reqPath === "/api/content") {
    if (!fs.existsSync(DATA_FILE)) {
      return sendJson(res, 404, { ok: false, error: "Content file not found" });
    }
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    return res.end(raw);
  }

  if (req.method === "POST" && reqPath === "/api/content") {
    try {
      const data = await readJsonBody(req);
      if (!data || typeof data !== "object" || !data.brand || !data.translations) {
        return sendJson(res, 400, { ok: false, error: "Invalid site content schema" });
      }
      fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
      fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + "\n", "utf8");
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, err.status || 500, { ok: false, error: err.message });
    }
  }

  if (req.method === "POST" && reqPath === "/api/upload") {
    try {
      const { filename = "image", dataUrl = "" } = await readJsonBody(req);
      const match = String(dataUrl).match(/^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,([A-Za-z0-9+/=\s]+)$/i);
      if (!match) {
        return sendJson(res, 400, { ok: false, error: "Format gambar harus PNG, JPG, WEBP, GIF, atau SVG" });
      }

      const ext = EXT_BY_MIME[match[1].toLowerCase()] || "png";
      const baseName = path
        .basename(String(filename), path.extname(String(filename)))
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "upload";

      const outName = `${Date.now()}-${baseName}.${ext}`;
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
      const buffer = Buffer.from(match[2].replace(/\s+/g, ""), "base64");
      fs.writeFileSync(path.join(UPLOAD_DIR, outName), buffer);

      return sendJson(res, 200, { ok: true, url: `assets/uploads/${outName}` });
    } catch (err) {
      return sendJson(res, err.status || 500, { ok: false, error: err.message });
    }
  }

  return sendJson(res, 404, { ok: false, error: "API endpoint not found" });
};

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);

  if (reqPath.startsWith("/api/")) {
    return handleApi(req, res, reqPath);
  }

  const relativePath = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
  let filePath = path.resolve(ROOT, relativePath);

  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("Forbidden");
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("404 Not Found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Portfolio server running at http://localhost:${PORT}/`);
});
