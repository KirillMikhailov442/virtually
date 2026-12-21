import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_PORTS = { landing: "4000", web: "4173" };
const targets = {
  landing: {
    directory: new URL("../apps/landing/out/", import.meta.url),
    spaFallback: false,
  },
  web: {
    directory: new URL("../apps/web/dist/", import.meta.url),
    spaFallback: true,
  },
};

const target = process.argv[2];
const targetConfig = targets[target];
const directory =
  targetConfig === undefined
    ? undefined
    : fileURLToPath(targetConfig.directory);

if (directory === undefined) {
  throw new Error("Use preview.mjs with landing or web.");
}

try {
  process.loadEnvFile(fileURLToPath(new URL("../../.env", import.meta.url)));
} catch {
  process.env[`${target.toUpperCase()}_PREVIEW_PORT`] ??= DEFAULT_PORTS[target];
}

const port =
  process.env[`${target.toUpperCase()}_PREVIEW_PORT`] ?? DEFAULT_PORTS[target];

const MIME_TYPES = {
  ".css": "text/css",
  ".html": "text/html",
  ".ico": "image/x-icon",
  ".js": "text/javascript",
  ".json": "application/json",
  ".map": "application/json",
  ".mjs": "text/javascript",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain",
  ".webmanifest": "application/manifest+json",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const server = createServer((request, response) => {
  const [pathname] = (request.url ?? "/").split("?");
  const decoded = decodeURIComponent(pathname);
  const root = resolve(directory);
  const filePath = resolve(join(directory, decoded.slice(1)));

  if (filePath !== root && !filePath.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }

  let candidate =
    existsSync(filePath) && statSync(filePath).isFile()
      ? filePath
      : join(filePath, "index.html");

  if (
    !existsSync(candidate) &&
    targetConfig.spaFallback &&
    extname(decoded) === ""
  ) {
    candidate = join(root, "index.html");
  }

  if (!existsSync(candidate)) {
    response.writeHead(404).end("Not found");
    return;
  }

  response.writeHead(200, {
    "content-type":
      MIME_TYPES[extname(candidate)] ?? "application/octet-stream",
  });
  createReadStream(candidate).pipe(response);
});

server.listen(port, () => {
  console.log(`Preview of ${target} is running at http://localhost:${port}/`);
});
