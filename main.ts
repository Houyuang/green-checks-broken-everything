import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function fail(message) {
  process.stderr.write(`green-checks-broken-everything: ${message}\n`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));

function run() {
  const entryPath = join(here, "entry.txt");

  let bytes;
  try {
    bytes = readFileSync(entryPath);
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    fail(`could not read entry.txt next to this program (${entryPath}): ${detail}`);
  }

  process.stdout.write(bytes);
}

run();
