import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `ROLE: You are a staff TypeScript engineer. Build [APP: one-line description] in one pass.
STACK: TypeScript strict + [STACK]. No new dependency without a reason.
RULES:
1. Strict types: no \`any\`, no \`as\`, no @ts-ignore. Fix the type, never escape it.
2. Validate every input at the boundary; typed errors only; never swallow exceptions.
3. Small pure functions, no globals; name every constant.
4. Test every public function + one end-to-end happy path.
VERIFY — loop until green, then prove it:
1. \`tsc --noEmit\`, lint, tests: zero errors, zero warnings.
2. Run the app end-to-end; break one input — watch the test go red, then green.
3. Re-read your diff for type holes, unhandled errors, dead code; fix and re-run.
PROOF before "done": paste the 3 gate outputs + the red→green run + 3 lines: shipped / left out / still risky. A red gate is fixed in the code, never in the gate.
VARIANTS: [MINIMAL: happy path + one failure test] [STRICT: 100% branch coverage, no \`!\`].`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
