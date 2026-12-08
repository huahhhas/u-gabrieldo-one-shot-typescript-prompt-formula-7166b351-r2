[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/huahhhas/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-r2/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/huahhhas/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-r2/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean,
zero-bug TypeScript app in a single pass. `main.ts` (plain Node 22+, no dependencies)
writes the formula to `/output/entry.txt` (or `$OUTPUT_PATH`).

## The formula

- **Role + placeholders** — staff TypeScript engineer; `[APP]` and `[STACK]` adapt it to any project.
- **Non-negotiable rules** — strict types with no escape hatches (`any` / `as` / `@ts-ignore` banned), every input validated at the boundary with typed errors, small pure functions, tests for every public function plus one end-to-end happy path.
- **Verification loop** — `tsc --noEmit`, lint, and the full test suite must all be green with zero warnings; the agent runs the app end-to-end itself, re-reads its own diff for type holes, unhandled errors and dead code, and re-runs all three gates after every fix. A red gate is fixed in the code, never in the gate.
- **Proof before "done"** — the agent pastes the three gate outputs plus a 3-line summary (shipped / left out / still risky).
- **Variants** — `[MINIMAL]` (happy path + one failure test) and `[STRICT]` (100% branch coverage, no `!` assertions) scale the formula up or down without rewriting it.

## Run

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
