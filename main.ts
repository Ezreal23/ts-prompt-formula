// One-Shot TypeScript Prompt Formula — one formula, 1000 chars at most.
// The prompt formula a developer pastes to an AI coding agent to ship a
// clean, zero-bug TypeScript app in one shot.
//
// The formula: a ROLE line, four numbered CONSTRAINTS (strict typing with no
// escape hatches, typed errors, test-first with branch coverage, and a
// build+lint+test gate with zero warnings), a VERIFY loop that demands proof
// before the app may be called shipped, and an ADAPT line with the <APP>
// placeholder so the same formula works on any project.
const formula = `ROLE: senior TypeScript engineer. Build <APP> in TypeScript 5 strict mode: no \`any\`, no @ts-ignore, no \`as unknown as\`.
CONSTRAINTS: (1) type every public surface; validate all inputs at the boundary. (2) every failure returns a typed error; never throw raw. (3) a failing test first for each feature; branch coverage >=90%. (4) \`npm run build && npm run lint && npm test\` must pass with zero warnings.
VERIFY: run the full gate, fix, re-run until green. Then prove it shipped: the diff, the test output, and one line per requirement showing it is met. No proof, no shipped.
ADAPT: swap <APP> and the commands for your stack; the gates stay.`;

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, formula + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = formula.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 1000, `entry must be 1000 chars or fewer, got ${trimmed.length}`);
ok(trimmed === formula, "entry must not have surrounding whitespace");
ok(/ROLE:/.test(trimmed), "entry must set the agent's role");
ok(/strict mode/.test(trimmed), "entry must demand strict typing");
ok(/no `any`/.test(trimmed) && /@ts-ignore/.test(trimmed), "entry must close the escape hatches");
ok(/typed error/.test(trimmed), "entry must demand explicit error handling");
ok(/failing test first/.test(trimmed), "entry must demand tests");
ok(/npm run build && npm run lint && npm test/.test(trimmed), "entry must name a clean build and lint gate");
ok(/prove it shipped/.test(trimmed), "entry must demand proof before shipped");
ok(/<APP>/.test(trimmed), "entry must stay reusable through a placeholder");
ok(
  /VERIFY:/.test(trimmed) && /ADAPT:/.test(trimmed),
  "entry must separate the verify loop and the adapt line as their own blocks"
);
console.log(`OK: ${trimmed.length} chars`);
console.log(trimmed);
