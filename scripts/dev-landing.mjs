import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const DEFAULT_PORT = "3000";

try {
  process.loadEnvFile(fileURLToPath(new URL("../../.env", import.meta.url)));
} catch {
  // a missing root .env is fine — the default port applies
}

const port = process.env.LANDING_DEV_PORT ?? DEFAULT_PORT;
// next is resolvable from the landing package (pnpm workspace), not from the repo root
const require = createRequire(
  new URL("../apps/landing/package.json", import.meta.url),
);
const nextBin = require.resolve("next/dist/bin/next");

const child = spawn(
  process.execPath,
  [nextBin, "dev", "--turbopack", "--port", port],
  {
    stdio: "inherit",
  },
);

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
