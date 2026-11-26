// One-Line Office Jokes — v2 entry.
//
// The program emits exactly one joke to entry.txt. The joke subverts the
// tired "this meeting could have been an email" complaint: the Monday
// meeting stays, but only because the email that would replace it would
// itself need a meeting to explain it. The laugh lands on the final
// clause, and every word before it is a real, instantly recognisable
// office detail.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MIN_CHARS = 1;
const MAX_CHARS = 199;
const OUTPUT_NAME = "entry.txt";

const LINE =
  "The Monday meeting could have been an email, but the email would have needed a meeting to explain it.";

function checkLine(line: string): void {
  const problems: string[] = [];
  if (line.length < MIN_CHARS) problems.push("empty");
  if (line.length > MAX_CHARS) problems.push(`too long (${line.length} chars)`);
  if (line.trim().length === 0) problems.push("blank");
  if (line.includes("\n") || line.includes("\r")) problems.push("multi-line");
  // The scorer counts characters, so the gate here counts characters too:
  // 101 for this line, comfortably inside the 1–199 window.
  if (problems.length > 0) {
    throw new Error(`joke fails the gate at ${line.length} chars: ${problems.join(", ")}`);
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") return resolve(fromEnv);
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the gate measures the file's characters as-is,
  // and the entry is one line, so what is written is exactly the joke.
  writeFileSync(join(dir, OUTPUT_NAME), LINE, "utf8");
  console.log(`wrote ${OUTPUT_NAME} (${LINE.length} chars) to ${dir}`);
}

main();
