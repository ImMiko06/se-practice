# AGENTS.md — Smart Campus Room Availability Checker

Read this file before changing the project. Follow the approved task and preserve the acceptance
contract. Use fictional room data only; this demo has no campus-system connection.

## Purpose

This React and TypeScript application demonstrates local room-availability decisions and safe,
deterministic explanations for those decisions.

## Architecture

- `src/App.tsx`: React page, inputs, feedback, and presentation.
- `src/booking.ts`: deterministic booking validation and reason codes.
- `src/explain.ts`: validates adapter output, enforces a timeout, and returns a fallback.
- `src/booking.test.ts` and `src/explain.test.ts`: Vitest behavior tests.
- `src/main.tsx`, `index.html`: application entry points.

## Setup

Requires Node.js 18+ and npm. From the project directory, run `npm ci` using the committed lock
file. Start the local app with `npm run dev` and use the URL Vite prints.

## Safe commands

- Install locked dependencies: `npm ci`
- Test: `npm test`
- Build and type-check: `npm run build`
- Run locally: `npm run dev`
- Lint: not configured; do not claim or run a lint command.

## Coding conventions

- Keep booking decisions deterministic and separate from explanatory text.
- Keep TypeScript types explicit and prefer small focused changes.
- Use only fictional sample data; do not add production integrations.
- Do not weaken tests or acceptance behavior to make a check pass.

## Test expectations

Run `npm test` and `npm run build` after code changes. Report failures as they occur. Review the
diff and describe any UI behavior that the automated suite does not cover.

## Forbidden actions

- Never commit secrets, credentials, tokens, or real personal data.
- Never deploy to production or an external service.
- Never run destructive commands (including recursive deletes or resets) without explicit human
  approval and a verified target.
- Never add, remove, or upgrade dependencies without human review and approval.
- Never change acceptance criteria or tests to hide a regression.
