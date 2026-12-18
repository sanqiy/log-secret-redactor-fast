import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const KEY = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD = /\b(?:\d{4}[- ]?){3}\d{4}\b/g; // revision: keep after KEY/EMAIL so card digits inside keys mask first

export function redact(text: string): string {
  return text.replace(KEY, "[KEY]").replace(EMAIL, "[EMAIL]").replace(CARD, "[CARD]");
}

function main(): void {
  let names: string[] = [];
  try {
    names = readdirSync("/input").sort();
  } catch {
    names = [];
  }
  if (names.length > 0) {
    const name = names[0];
    const text = readFileSync(join("/input", name), "utf8");
    const stem = name.endsWith(".in") ? name.slice(0, -3) : name;
    mkdirSync("/output", { recursive: true });
    writeFileSync(join("/output", stem + ".out"), redact(text), "utf8");
  } else {
    const text = readFileSync(0, "utf8");
    process.stdout.write(redact(text));
  }
}

main();
