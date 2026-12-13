// Your Fridge Light Saw Everything at 3 A.M. — make.fun entry.
//
// The brief asks for four beats inside 160 characters, spoken
// by the fridge light: a concrete leftover, the excuse mumbled
// mid-bite, who gets blamed at breakfast, and a turn in the
// final clause. The judge brief weighs a funny fridge-light
// line first, then specificity of leftover, excuse, and blame.
//
// Angles considered and dropped:
// - Cold pizza eaten over the sink: vivid, but it is the
//   leftover every entrant reaches for first.
// - A named birthday cake with one slice missing: strong
//   evidence, yet the blame beat then writes itself too
//   obviously toward whoever had the birthday.
// - The light threatening to tell: a stock witness joke, and
//   it spends the final clause on a threat instead of a turn.
//
// The kept line uses half a sister's tiramisu eaten from the
// dish, because "half" is the crime scene: nobody takes half
// by accident. "Just evening it out" is the exact mumbled
// logic of someone levelling a dessert so the theft looks
// tidy. Dad takes the breakfast blame, which is unfair in a
// recognisable household way. The turn makes the light deny
// complicity: it provided the illumination for the crime, so
// calling itself "not your accomplice" reframes its whole
// night of watching as unwilling participation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 3 a.m. you ate half your sister's tiramisu from the dish, " +
  "whispering 'just evening it out,' blamed Dad at breakfast — " +
  "I'm the light, not your accomplice.";

// Gate: UTF-8 text, 1 to 160 characters, not only white space,
// exactly one line.
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry line is ${chars} chars, gate is 1-160`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be one non-blank line");
}
// Every required beat must survive any future edit: the hour,
// the leftover, the excuse, the breakfast blame, and the turn.
for (const beat of [
  "3 a.m.",
  "half your sister's tiramisu",
  "just evening it out",
  "blamed Dad at breakfast",
  "not your accomplice",
]) {
  if (!line.includes(beat)) {
    throw new Error(`entry line lost its beat: ${beat}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
// Report the headroom as well as the counts: the line was
// kept a few characters under the gate on purpose, and a
// future edit that quietly eats that margin should be visible
// in the run output rather than failing at the scorer.
console.log(
  `${chars} characters, ${Buffer.byteLength(line, "utf8")} bytes, ` +
    `${160 - chars} under the gate`,
);
