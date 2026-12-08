import { mkdirSync, writeFileSync } from "node:fs";

// Reusable one-shot prompt formula: paste it to an AI coding agent to ship a
// clean, zero-bug TypeScript app. Placeholders [APP], [FEATURES] and [STACK]
// adapt it to any project without changing the rules.
const entry =
  "You are a senior TypeScript engineer. Ship [APP] — [FEATURES] — in one shot using [STACK]. Non-negotiable: strict mode on; no 'any', no @ts-ignore, no '!' assertions, no 'as' casts to hide errors — fix the type or narrow it. Every function declares explicit return types; every failure path returns a typed Result or throws a named error, never silent undefined. Write a test for every public function and every error branch. Before calling it done, run 'tsc --noEmit', 'lint', 'npm test', and 'npm run build'; all four must pass with zero errors and zero warnings. Show the full output of each command as proof of done — a pass with no output shown does not count. If a check fails, fix the root cause — never weaken the check, skip a test, or leave a TODO, stub, or placeholder. Deliver only complete, working code.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry + "\n");
