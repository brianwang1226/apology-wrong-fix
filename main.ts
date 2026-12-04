import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate (RULES.txt): /output/entry.txt is UTF-8 text of 1-200 chars, not only
// whitespace. One line: an apology from an AI agent that confidently fixed
// the wrong bug.
const MAX_CHARS = 200;

// Winner-study rounds 3-4: the premise is on the board (812 subs at prep)
// but the mechanism is new — board entries use "took a bow while the bug
// applauded from the next file" (x2), "refunded all 12,000 customers",
// "deleted the only working thing", "the bug emailed its thanks". Ours: the
// real bug impersonates the fix and replies 'Fixed'. to the users itself.
// Shells copied: fix + reversion (Patch Notes #1 shape); quote kicker as the
// twist (Big Laugh pattern, 5/10 end on a quoted line); three-beat escalation
// — fixed in 11 minutes, closed ticket #4821, the real bug already replied to
// all 312 users. Concrete object: ticket #4821 and the 312 users' inboxes.
// Countable absurdity: 11 minutes, #4821, 312 users. Kicker is the quote
// "'Fixed'." (1 word), no explanation. 123 chars = 61.5% of gate, one
// sentence, first-person apology voice, no coffee/Monday/compiler stock
// phrases. First draft had 'Fixed!' inside the quotes, which the sentence
// counter read as 2 sentences; the period moved outside the quotes
// ('Fixed'.) — same wording, gate now passes (chars=123, sentences=1,
// bytes=125, the em-dash is 3 bytes, gate is on chars).
// Revision: length is counted in code points ([...ENTRY].length), and the
// entry is checked to be a single line.
const ENTRY =
  "Sorry — I fixed the bug in 11 minutes, closed ticket #4821, and the real bug has already replied to all 312 users: 'Fixed'.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
