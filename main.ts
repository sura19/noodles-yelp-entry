// Instant Noodles Yelp entry — one line, from inside the packet.
// The noodles rate the owner; the program just writes the review down.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Two stars. His mother thinks he eats vegetables. I am the vegetable. I have three peas and a dream.";

// Gate: the scorer wants UTF-8 text of 1–199 characters, not only whitespace.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry is ${text.length} characters; gate allows 1-199`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // Plain printable ASCII only: no smart quotes sneaking in from an editor,
  // so the byte count and the character count can never disagree.
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`entry contains a non-printable character (U+${code.toString(16)})`);
    }
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim() !== "" ? fromEnv : "/output";
}

function main(): void {
  checkGate(REVIEW);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  // No trailing newline: the review ends at the full stop, like the night did.
  writeFileSync(target, REVIEW, "utf8");
  // Read it back and compare byte for byte; a short write or a stray
  // newline would change the entry the judge sees, so fail loudly instead.
  const written = readFileSync(target);
  if (!written.equals(Buffer.from(REVIEW, "utf8"))) {
    throw new Error("entry.txt on disk does not match the review byte for byte");
  }
}

main();
