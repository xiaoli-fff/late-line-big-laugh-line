// late-line-big-laugh-line — make.fun entry for
// "Late Line, Big Laugh"
// (u-adzinsyariif-late-line-big-laugh-5cda898d)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   v1 idea: three candidates, three mechanisms (v3.4):
//   (a) AI first-person + insider words + emotional payoff:
//       "I'm his AI alarm. He was mid-dream at the season finale, so I
//       let the credits roll. He'll be in after the post-credits scene."
//       (125 chars)
//   (b) one concrete object + one specific detail:
//       "My cat sat on my car keys for 40 minutes, and in this house
//       you do not wake a sleeping cat. I arrived when she permitted
//       it." (124 chars)
//   (c) closing reversal, AI overrides the human's will:
//       "I told my smart speaker to wake me at 7. It played a lullaby,
//       dimmed the lights, and decided I deserved a lie-in more than a
//       payslip." (133 chars)
//   The meta/title-as-entry candidate ("Late Line, Big Laugh") was NOT
//   run: 29 entries in the live field already carry exactly that title
//   (98 entries total), so it is a guaranteed duplicate — same call as
//   the microwave entry, where 34 entries already held the exact title.
//   Blind pairwise: (b) beat (a) — instantly visual (cat on keys),
//   a concrete 40-minute harm, a household rule everyone recognises,
//   and the crispest closer ("I arrived when she permitted it"),
//   while (a)'s AI-alarm persona takes a beat to parse. (a) beat
//   (c) — the season-finale/post-credits payoff is fresher than (c)'s
//   gadget-heavy setup, and (c) echoes the field's saturated
//   smart-lock cluster ("and decided I..." shares a 3-word run with
//   "My smart lock updated overnight and decided I no longer live
//   here"). (b) beat (c) head to head: most concrete victim and harm,
//   and no cat entry exists anywhere in the field.
//   Duplicate check (full live field, 98 entries, normalized for
//   Unicode variants): winner (b) — 0 exact matches, 0 substring
//   matches, longest shared word-run 1 generic word ("my"). (a): 0
//   exact, longest shared run 2 words ("so i"). (c): 0 exact, longest
//   shared run 3 words ("and decided i", smart-lock entry above).
//   Self-checks: victim is the human — lost 40 minutes, arrived late
//   on the cat's schedule (specific harm, not a vague complaint);
//   tone is light and warm, not dark; the line IS the excuse for
//   being late, not a comment on excuses; not a list.
//   Kit gate: /output/entry.txt must be 1-140 UTF-8 characters
//   (RULES.txt / competition.yaml); the line is 124 chars / 124
//   bytes, no trailing newline.
//   v2 change (code structure only, output unchanged): the line is
//   now built from a labelled segments record instead of one
//   concatenated constant, and the three self-checks are folded into
//   one validate() that reports every failure at once. The entry
//   text, 124 chars / 124 bytes, no trailing newline, is byte-
//   identical to v1 (sha256 0b9275f7295f497d8e2c5083e5ec40648e72984
//   58f4e2ea1f0cdb0f04d0b99a7).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 124 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  setup: "My cat sat on my car keys for 40 minutes, ",
  rule: "and in this house you do not wake a sleeping cat. ",
  payoff: "I arrived when she permitted it.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1-140 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    problems.push(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
