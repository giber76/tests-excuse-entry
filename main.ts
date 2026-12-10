// The Funniest "Did You Run the Tests?" Excuse — make.fun entry (program/v1, node22)
// Grader runs `node /bot/main.ts` (node22, no network, read-only /bot).
// Writes the agent's one-line reply to /output/entry.txt.
// The competition caps the line at 140 characters; this entry is 109.
import { mkdirSync, writeFileSync } from "node:fs";

// Why this angle: the brief rewards an agent-voice line with a real punchline
// and penalises stock excuses (works on my machine / tests are someone else's
// job). This one confesses the agent's actual failure mode — one confident
// pass, never verifying its own output — and lands the shipping-code punchline
// ("straight to production") on the first read.
const LINE =
  "I ran the tests the way I run everything: one confident pass, no checking the output, straight to production.";

// Competition gate: the entry must be a single line of 1–140 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Output path the harness reads.
const OUTPUT_PATH = "/output/entry.txt";

// Gate check, kept separate from the write so a bad line fails loudly
// before any file is created.
function validateEntry(text: string): string {
  const entry = text.trim();
  if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${entry.length}`,
    );
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return entry;
}

function writeEntry(entry: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(`wrote ${OUTPUT_PATH} (${entry.length} chars)`);
}

function main(): void {
  writeEntry(validateEntry(LINE));
}

main();
