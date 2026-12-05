# Agent conventions

Rules for AI coding agents working in this repo.

## Core principles

- **Pure functions in `packages/core`** — no side effects, no React, no DOM. Everything is deterministic: same inputs, same outputs.
- **Every rule needs a test** — if you add or change a pricing rule, case-pack check, or MOQ validation, write a Vitest test for it in `packages/core/src`.
- **No new dependencies without asking** — before adding any npm package, stop and ask the human. This keeps the bundle small and the dependency tree auditable.
- **Small commits with clear messages** — one logical change per commit. Use imperative mood: "add tier calculation stub", not "added stuff".
- **Explain changes in plain language** — the human is a product designer learning front-end engineering. After every non-trivial change, write 2–3 sentences explaining what changed and why.

## Package responsibilities

| Package | What lives here |
|---|---|
| `@sizerun/core` | TypeScript types, pricing engine, rules (no React) |
| `@sizerun/react` | React hooks and components that consume core |
| `apps/demo` | Next.js demo app — static and interactive examples |

## File naming

- Types: `PascalCase` (e.g. `PriceTier`, `VariantStock`)
- Functions: `camelCase` (e.g. `calculatePrice`, `validateMOQ`)
- Test files: `*.test.ts` co-located with source

## What NOT to do

- Don't add logic to `packages/react` that belongs in `packages/core`
- Don't add UI styling opinions to `packages/core` or `packages/react`
- Don't skip tests for rules logic
- Don't use `any` — TypeScript strict mode is enforced
