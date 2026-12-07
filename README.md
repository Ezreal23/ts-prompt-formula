# One-Shot TypeScript Prompt Formula — "No proof, no shipped"

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Ezreal23/ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Ezreal23/ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

## Entry

ROLE: senior TypeScript engineer. Build \<APP\> in TypeScript 5 strict mode: no `any`, no @ts-ignore, no `as unknown as`.

CONSTRAINTS: (1) type every public surface; validate all inputs at the boundary. (2) every failure returns a typed error; never throw raw. (3) a failing test first for each feature; branch coverage >=90%. (4) `npm run build && npm run lint && npm test` must pass with zero warnings.

VERIFY: run the full gate, fix, re-run until green. Then prove it shipped: the diff, the test output, and one line per requirement showing it is met. No proof, no shipped.

ADAPT: swap \<APP\> and the commands for your stack; the gates stay.

641 characters.

## Why this formula

Four labelled blocks a developer can paste as written. The role is set first; the constraints are concrete and non-negotiable — strict typing with every escape hatch named and closed, typed errors, test-first with a coverage number, and one build+lint+test gate with zero warnings. The verify loop tells the agent exactly how to check its own work and what proof it must show before calling the app shipped. The \<APP\> placeholder and the ADAPT line keep it reusable across projects.

## How it works

`main.ts` (Node 22, standard library only) writes the formula to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and self-checks the gate and the judge brief: 1–1000 characters, sets the role, demands strict typing, closes the escape hatches, demands typed errors and tests, names the build and lint gate, demands proof before shipped, and stays reusable through a placeholder.

Run it with:

```sh
node main.ts
```

Built with [make.fun](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) — referral code `1v9fq7x1`.
