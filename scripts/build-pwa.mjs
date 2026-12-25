import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";

const builds = {
  landing: {
    directory: new URL("../apps/landing/out/", import.meta.url),
    prefix: "/",
    assetDirectory: "_next/static",
    documents: { "/": "index.html", "/ru/": "ru/index.html" },
    publicFiles: [
      "manifest.webmanifest",
      "ru/manifest.webmanifest",
      "register-pwa.js",
      "hero-background.webp",
      "virtually-icon.svg",
      "favicon.ico",
    ],
  },
  web: {
    directory: new URL("../apps/web/dist/", import.meta.url),
    prefix: "/app/",
    assetDirectory: "assets",
    documents: { "/app/": "index.html" },
    publicFiles: ["manifest.webmanifest", "favicon.ico", "virtually-icon.svg"],
  },
};

const landingRegistration = `if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch((error) => {
    console.warn("Virtually site service worker registration failed", error);
  });
}
`;

async function listAssets(directory, relativePath) {
  const entries = await readdir(new URL(`${relativePath}/`, directory), {
    withFileTypes: true,
  });
  const paths = await Promise.all(
    entries.map((entry) => {
      const path = `${relativePath}/${entry.name}`;

      return entry.isDirectory() ? listAssets(directory, path) : [path];
    }),
  );

  return paths.flat();
}

const target = process.argv[2];

const build = Object.hasOwn(builds, target) ? builds[target] : undefined;

if (build === undefined) {
  throw new Error("Use build-pwa.mjs with landing or web.");
}

if (target === "landing") {
  await writeFile(
    new URL("register-pwa.js", build.directory),
    landingRegistration,
  );
}

const [bundles, icons, worker] = await Promise.all([
  listAssets(build.directory, build.assetDirectory),
  listAssets(build.directory, "icons"),
  readFile(new URL("service-worker.js", import.meta.url), "utf8"),
]);
const paths = [...build.publicFiles, ...bundles, ...icons]
  .filter((path) => !path.endsWith(".map"))
  .sort();
const documents = Object.entries(build.documents);
const assets = paths.map((path) => [`${build.prefix}${path}`, path]);
const version = createHash("sha256").update(worker);

for (const [url, path] of [...documents, ...assets]) {
  version.update(url).update(await readFile(new URL(path, build.directory)));
}

const config = {
  cachePrefix: `virtually-${target}-`,
  version: version.digest("hex").slice(0, 16),
  documents: Object.keys(build.documents),
  assets: assets.map(([url]) => url),
};

await writeFile(
  new URL("sw.js", build.directory),
  `const config = ${JSON.stringify(config)};\n${worker}`,
);
