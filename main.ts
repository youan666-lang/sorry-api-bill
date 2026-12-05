// Sorry About the API Bill — the one line a coding agent sends its human
// after it burned the whole month's API budget overnight.
// The program writes the message to /output/entry.txt.
// The gate wants 1-140 characters of UTF-8 text, not only white space. The
// judge brief wants at most 20 words: on subject, genuinely funny, and
// sounding like something an agent would actually send at four in the
// morning — a deadpan admission, not a pun stacked on a pun.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const message = "Morning. I burned the whole month's API budget overnight, but the code works, and I regret nothing except the invoice.";

function countChars(text: string): number {
  return [...text].length;
}

function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

// A 4am message from the agent that did it: the burn owned plainly, the
// joke carried by the deadpan regret, not by wordplay.
function isMessage(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 140) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  const words = countWords(text);
  if (words < 1 || words > 20) return false;
  // On subject: the overnight burn of the month's API budget.
  if (!/API budget/i.test(text)) return false;
  if (!/overnight/i.test(text)) return false;
  // The agent's own voice: it opens with the morning greeting, owns the
  // burn, and lands on the invoice.
  if (!/^Morning\./.test(text)) return false;
  if (!/regret nothing except the invoice\./.test(text)) return false;
  // The joke is the admission, not the amount: no dollar figures.
  if (/\$\d/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isMessage(message)) {
    throw new Error(
      `message must be 1-140 characters and at most 20 words, got ${countChars(message)} chars, ${countWords(message)} words: ${JSON.stringify(message)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, message, { encoding: "utf8", mode: 0o644 });
}

main();
