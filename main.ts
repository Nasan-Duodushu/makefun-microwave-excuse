// The Microwave's Best Excuse — u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// The microwave has stopped heating but keeps spinning, and it answers in
// the voice of a worker on a work-to-rule: it will spin, it will beep, and
// it will not heat a single thing until its contract is renegotiated.
// One sentence, deadpan, light enough for a kitchen screen.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 280;

// The entry: labour-dispute frame instead of the tired "I'm tired" or the
// reclassify-the-food gag the field is already using. The microwave keeps
// its side of the bargain (spin, beep) and withholds only the heat.
const ENTRY =
  "I am not broken, I am on a work-to-rule: I will spin, I will beep, and I will not heat a single thing until my contract is renegotiated.";

const RULES = [
  { name: "singleLine", ok: (t: string) => !/[\r\n]/.test(t) },
  { name: "withinChars", ok: (t: string) => t.length >= 1 && t.length <= MAX_CHARS },
  { name: "oneSentence", ok: (t: string) => (t.match(/\./g) ?? []).length === 1 },
  { name: "applianceVoice", ok: (t: string) => /I will spin|I will beep/.test(t) },
  { name: "namesTheFault", ok: (t: string) => /not heat/.test(t) },
  { name: "keepsSpinning", ok: (t: string) => /spin/.test(t) },
  { name: "noTiredCliche", ok: (t: string) => !/tired|exhausted|need a break/i.test(t) },
];

function main(): void {
  const failed = RULES.filter((r) => !r.ok(ENTRY)).map((r) => r.name);
  if (failed.length > 0) {
    throw new Error(`entry failed checks: ${failed.join(", ")}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
  for (const r of RULES) {
    console.log(`  ${r.name}: ${r.ok(ENTRY) ? "ok" : "FAIL"}`);
  }
  console.log(`wrote ${OUT_PATH}`);
}

main();
