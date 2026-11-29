# SIS #05 — Report

**Name:** Yelemes Meyirzhan  
**Group:** Monday 16:00-19:00  
**Date:** 29 November 2026

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker — a local demonstration of room booking decisions and explanations. |
| Language and stack | TypeScript, React, Vite, Vitest, npm. |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus; copied from the Week 11 app as-is in the baseline commit. All SIS 05 worksheets, findings and decisions are new. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `0b6dea0` |
| Assistant (tool) | ChatGPT in Codex desktop. |
| Exact model (with its version, or `not displayed`) | GPT-6 (Codex). |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Windows laptop, PowerShell terminal. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html`, `project/src/main.tsx`; mounts the React application. |
| Modules | `project/src/App.tsx` renders the form and feedback; `project/src/booking.ts` makes deterministic availability decisions; `project/src/explain.ts` validates a mock explanation, applies a timeout and falls back. |
| Dependencies (and where they are declared) | `project/package.json`; exact dependency tree in `project/package-lock.json`. React, TypeScript, Vite, Vitest. |
| Tests | `project/src/booking.test.ts` and `project/src/explain.test.ts`; baseline was 32 tests. |
| Build / run scripts | `project/package.json`: `npm test`, `npm run build`, `npm run dev`; no lint script. |

### 2.2 Commands

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm test` | test | yes | pass | Baseline 32/32, after changes 33/33. |
| `npm run build` | build | yes | pass | TypeScript compile and Vite production build passed at baseline and after changes. |
| `npm run lint` | lint | no | missing | `package.json` has no `lint` script; npm reported “Missing script: lint”. |
| `npm ci` | run | yes | pass | Installed the committed lockfile; npm reported 6 audit vulnerabilities. |

### 2.3 Baseline output

The real output of the baseline test run (at `0b6dea0`, after `npm ci`):

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/sis-05/project

 ✓ src/booking.test.ts (20 tests) 17ms
 ✓ src/explain.test.ts (12 tests) 31ms

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  07:09:34
   Duration  1.68s (transform 173ms, setup 0ms, collect 534ms, tests 48ms, environment 0ms, prepare 1.28s)
```

### 2.4 Weaknesses and missing checks

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Feedback did not clear when the room selection or blocked checkbox changed, so the displayed decision could describe old inputs. | Fact: `project/src/App.tsx` before the fix lines 98 and 106 changed state without calling `clearFeedback`; both now clear it. | fact |
| 2 | Invalid explanation input could echo arbitrarily long start/end strings in its fallback. | Fact: `project/src/explain.ts` baseline fallback appended both strings without validation; the `R2` test reproduced a 5080-character result from a 5000-character start. | fact |
| 3 | The private `isValidRequest` helper duplicated interval validation but was never called. | Fact: `project/src/booking.ts` lines 19–22 define it; `rg isValidRequest project/src` found only its definition. | fact |
| 4 | The package audit reports unresolved advisories; available automated fix requires major upgrades. | Fact: `npm audit --json`: 6 total (3 moderate, 1 high, 2 critical); suggested Vite 8.4.0 and Vitest 5.1.2 major updates. | fact |
| 5 | There is no configured lint script or CI workflow in this project copy. | Fact: `package.json` scripts omit lint; no workflow directory is present under `project/`. | fact |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Invalid, past, overlong and blocked requests remain unavailable. | `npm test`, booking reason tests. |
| AC2 | Overlapping bookings are rejected and endpoint-touching bookings are allowed. | `npm test`, booking overlap tests. |
| AC3 | Explanation output cannot change the deterministic booking decision. | `npm test`, `explain.test.ts` contract tests. |
| AC4 | Invalid, slow or failed explanation adapters return bounded deterministic fallback text. | `npm test`, `R2` regression and adapter fallback tests. |
| AC5 | The app builds and UI feedback is cleared when decision inputs change. | `npm run build`; inspect the event handlers in `src/App.tsx`. A DOM interaction test is not configured. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Improved after baseline; the baseline copy was retained in commit `0b6dea0`. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | I provided the relevant instructions in the task context; automatic discovery by this desktop session is not verified. |

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | `project/AGENTS.md`, “Purpose” heading |
| Architecture | “Architecture” heading |
| Setup | “Setup” heading |
| Safe commands | “Safe commands” heading; lint explicitly marked not configured |
| Coding conventions | “Coding conventions” heading |
| Test expectations | “Test expectations” heading |
| Forbidden actions | “Forbidden actions” heading, including secrets, production deploys, destructive commands, and unreviewed dependency changes |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

`project/src/booking.ts` has a private `isValidRequest` function at lines 19–22 that duplicates
part of the validation in `availabilityReason` at lines 36–40. It has no call sites. A future edit
could update one copy and leave the other stale, while the unused helper suggests a second validation
path that does not actually exist. This is a small duplication rather than a need for an extensible
family of algorithms.

### 4.2 The pattern I evaluated

I evaluated Strategy for the duplicated request validation. Strategy would extract validators behind
a shared interface and select one at runtime. This code has one deterministic policy and no alternate
booking policies, so there is no real strategy choice to make. Introducing an interface and dispatch
would add files and indirection without removing the underlying single source of truth problem.

### 4.3 My decision, before and after

**Decision:** not warranted

The baseline had `isValidRequest` plus `availabilityReason`; after this decision the code was left
unchanged because adding Strategy would make this small module longer without a use case. The later
mitigations address separate confirmed defects and do not implement a pattern. The risk review found
this unused helper as a maintainability observation; removing it was considered but not needed for
the two scoped risk mitigations.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/sis-05/project

 ✓ src/booking.test.ts (20 tests) 6ms
 ✓ src/explain.test.ts (13 tests) 26ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  07:16:08
   Duration  924ms (transform 101ms, setup 0ms, collect 216ms, tests 32ms, environment 0ms, prepare 296ms)

> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 33 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.43 kB │ gzip:  0.29 kB
dist/assets/index-C8ZFojkS.css    0.94 kB │ gzip:  0.45 kB
dist/assets/index-CIAInbzR.js   148.66 kB │ gzip: 47.99 kB
✓ built in 1.05s
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

I inspected the committed project sources and package metadata without editing project files during
the review step. I asked for candidate risks, then independently checked each claim against code or
command output. The later edits are tracked in separate commits; the review itself did not patch the
project.

What you sent, exactly:

```text
Review the supplied Smart Campus project as a read-only reviewer. Do not modify, edit, write, or change any files. Do not invent test results. Inspect the booking, explanation, UI, tests, package manifest, and agent instructions. Propose at least five candidate risks across correctness, maintainability, security, dependency, and agent operations. For each, give the file or command evidence to verify and mark uncertainty clearly. Do not claim a risk is confirmed until evidence is shown.
```

The answer, pasted unedited:

```text
Candidate risks to verify:
1. Correctness: the UI may retain an old availability result after room or blocked-state input changes; inspect the input handlers in App.tsx and reproduce the state transition.
2. Security/input handling: fallback explanations may echo malformed or oversized time strings; inspect fallback construction and test a long invalid value.
3. Maintainability: booking.ts appears to contain a validation helper separate from the decision path; search for call sites and compare validation conditions.
4. Dependency: npm audit may report advisories in the pinned toolchain; run npm audit and inspect whether fixes require major upgrades.
5. Agent operations: AGENTS.md may omit explicit prohibitions or safe-command details; compare it with the required topics and forbidden actions.
These are candidates, not findings. I have not run commands or changed files. Verify each claim and do not report any test or audit result until you run it.
```

### 5.2 The findings, investigated

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Old feedback could remain after room or blocked changes. | correctness | Opened baseline `src/App.tsx` handlers. | confirmed | Both handlers updated state without `clearFeedback`; fixed in R1 commit. |
| 2 | Fallback could include malformed oversized times. | security | Opened baseline `src/explain.ts`; ran a targeted Vitest case. | confirmed | Regression returned 5080 characters for a 5000-character malformed start before fix. |
| 3 | Booking validator helper was unused and overlapped decision checks. | maintainability | Searched `src/booking.ts` and call sites. | confirmed | `isValidRequest` appeared only at its definition; `availabilityReason` repeats validation. |
| 4 | Locked package set includes advisories. | dependency | Ran `npm audit --json`. | confirmed | 6 advisories: 3 moderate, 1 high, 2 critical; tool indicates major updates for fixes. |
| 5 | Agent guidance omitted some required safety topics and explicit command limits. | agent operations | Compared baseline `AGENTS.md` with the seven-topic/four-prohibition checklist. | confirmed | Original file lacked distinct headings and did not explicitly prohibit destructive commands or unreviewed dependency changes; improved after baseline. |

---

## 6. Task 5 — risk register

### 6.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Input change leaves old feedback → user reads an outdated decision → booking choice may be wrong. | `project/src/App.tsx` | Baseline room and blocked handlers did not clear result or explanation. | confirmed | 2 | 3 | 6 | Clear feedback on both input changes. | Student | Review handlers and test manually in a configured browser/UI harness. |
| R2 | security | Fallback concatenates unvalidated strings → malformed or huge input is echoed → output bound and display safety fail. | `project/src/explain.ts` | `R2` regression produced a 5080-character fallback before fix. | confirmed | 2 | 2 | 4 | Include times only when they match the accepted time formats. | Student | `npm test -- --run src/explain.test.ts -t R2`; assert <=280 and no oversized string. |
| R3 | dependency | Pinned tool versions have advisories → vulnerable toolchain remains → developer environment/build risk. | `project/package-lock.json` | `npm audit --json` reports 6 advisories; fixes indicate major version updates. | confirmed | 2 | 3 | 6 | Review advisories and upgrade in a separate tested change; do not run automatic fix. | Student | Review npm audit output and test any approved dependency update. |
| R4 | maintainability | Unused duplicated validation remains → future edits diverge → behavior becomes harder to reason about. | `project/src/booking.ts` | `isValidRequest` has no call site; decision function repeats checks. | confirmed | 2 | 2 | 4 | Remove helper or centralize validation in a separately reviewed refactor. | Student | Search call sites and run booking tests after a focused cleanup. |
| R5 | agent operations | Missing CI/lint evidence → agent change may bypass continuous checks → regressions reach review unnoticed. | `missing: CI workflow and lint script` | Project has no `.github/workflows` and package scripts contain no lint command. | confirmed | 2 | 2 | 4 | Add reviewed CI and lint in a future task. | Student | Inspect workflow and run configured checks on a test branch. |

### 6.2 The top two for action

1. **R1** — score 6: stale UI feedback can display a prior availability decision after the user changes a decision input; the exact handlers were confirmed in the baseline source.
2. **R3** — score 6: the audit reports two critical and one high advisory among six; the upgrade path is a major change, so it needs deliberate review. R3 was not one of the two code mitigations in this task; the release remains conditional.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/package.json` has `test`; `npm test` passes. |
| 1b | Lint or type check | yes | `npm run build` runs `tsc`; no lint script. |
| 1c | Build or run from a clean copy | yes | `npm ci` from lockfile followed by `npm run build` succeeds. |
| 1d | Pinned dependencies | yes | `package-lock.json` pins the dependency graph. |
| 2a | README accurate | yes | `project/README.md` commands match existing npm scripts. |
| 2b | Reproducible setup | yes | Node 18+, npm ci, test/build/dev steps documented. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | Updated `project/AGENTS.md` lists commands and prohibited operations. |
| 3a | CI | no | No workflow under project copy; no CI evidence. |
| 3b | Logging an agent can read | yes | Vitest, TypeScript and Vite print command failures and summaries to terminal; no structured app log. |
| 3c | Security safeguards | yes | Input validation in `src/explain.ts`, audit command identified advisories, and agent rules prohibit secrets. Dependency issues remain unresolved. |
| 3d | Review gate before merge | yes | `AGENTS.md` requires human review and approval for dependency changes and external deployment. |

### 7.2 The level and the missing evidence

**Level:** 2 (Level 1: 4/4; Level 2: 3/3; Level 3: 3/4 = 75%, below 80%)

**Missing evidence for the next level:** Level 3 needs at least 4 of its 4 rows (80% rounds up to all four); currently 3a is no, so the project remains at Level 2. Add CI running tests and build on every push. Also improve security evidence by resolving the dependency advisories and adding a UI regression check.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I added strict time-format checks in `fallback` and only echo a start/end pair when both are valid.
I kept the change local and did not add a dependency or alter the explanation adapter. No alternate
patch was accepted without review.

The test that fails before the fix (or why a test is not feasible):

```text
> smart-campus-availability@0.0.0 test
> vitest run --run src/explain.test.ts -t R2

 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/sis-05/project

 ❯ src/explain.test.ts (13 tests | 1 failed | 12 skipped) 13ms
   × explanation contract > R2: malformed oversized times are not echoed in the fallback 11ms
     → expected 5080 to be less than or equal to 280

 FAIL  src/explain.test.ts > explanation contract > R2: malformed oversized times are not echoed in the fallback
AssertionError: expected 5080 to be less than or equal to 280
```

The diff (`git diff`):

```diff
-  const times = typeof input.start === 'string' && typeof input.end === 'string'
-    ? ` (${input.start}–${input.end})` : '';
+  const safeStart = typeof input.start === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(input.start);
+  const safeEnd = typeof input.end === 'string' && /^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(input.end);
+  const times = safeStart && safeEnd ? ` (${input.start}–${input.end})` : '';
```

### 8.2 The second mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

The room selector and blocked checkbox now call `clearFeedback()` after updating their state, matching
the time inputs. A targeted automated UI regression test is not feasible in the current project setup:
Vitest is configured without a DOM environment or React Testing Library. I did not add dependencies
without review. I did not claim a manual browser interaction as verified.

The test that fails before the fix (or why a test is not feasible):

```text
Not run: no DOM/UI test environment is configured in package.json. The source-level change was
verified by `npm run build`; interactive behavior still needs a browser check by the student.
```

The diff (`git diff`):

```diff
-          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
+          <select value={roomId} onChange={e => { setRoomId(e.target.value); clearFeedback(); }}>
-        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
+        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => { setBlocked(e.target.checked); clearFeedback(); }} /> Room blocked</label>
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/sis-05/project

 ✓ src/booking.test.ts (20 tests) 10ms
 ✓ src/explain.test.ts (13 tests) 18ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  07:15:28
   Duration  870ms (transform 106ms, setup 0ms, collect 302ms, tests 28ms, environment 0ms, prepare 309ms)

> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 33 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.43 kB │ gzip:  0.29 kB
dist/assets/index-C8ZFojkS.css    0.94 kB │ gzip:  0.45 kB
dist/assets/index-CIAInbzR.js   148.66 kB │ gzip: 47.99 kB
✓ built in 943ms
```

Tests and checks I did not run, and why:

- `npm run lint`: no script exists.
- Browser/UI interaction test: no configured browser automation or DOM test environment; no manual browser check is claimed.
- Dependency upgrade: not run; npm audit indicates remediation requires major upgrades and that change needs separate review.
- Production deployment: not applicable and prohibited by `AGENTS.md`.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | `R2` test passes; malformed times are omitted from fallback; ordinary valid explanation tests remain green. |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | Both changed handlers call `clearFeedback`; build passes, but interactive UI still needs browser verification. |

**Remaining limitations and trade-offs:**

The npm audit issues remain, and the suggested remediation is a major toolchain update that was not
tested. There is no CI workflow, lint script, or DOM-based UI regression suite. R1’s reduced likelihood
is based on the clear-feedback handler change, but without an interaction test the residual risk should
be treated cautiously. The app contains fictional static data and is not production software.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add a regression test for stale UI feedback after changing the selected room. |
| Isolation (branch or worktree) | Separate branch or disposable worktree from `sis-05`; no direct push to main. |
| Allowed files | `project/src/App.tsx`, test files, and test configuration only if approved. |
| Commands | `npm ci`, `npm test`, `npm run build`; do not claim lint. |
| Time limit | 20 minutes; stop and report if setup needs new packages. |
| Prohibited operations | No secrets, production deployment, destructive commands, dependency changes, unrelated files, or weakening acceptance tests. |
| Required artifacts | Change summary, diff, test log, build result, risk notes, and any test limitation. |
| Human approval, failure and rollback | Human reviews diff and logs before commit/merge. On failure, preserve the failing log, do not merge, and revert the isolated branch/worktree changes. |

### 9.2 Release decision

**Decision:** CONDITIONAL

R2’s regression test failed before the change at 5080 characters and now passes; the complete Vitest
suite passes 33/33 and the production build succeeds. R1’s two input handlers now clear stale feedback,
but the project has no DOM test harness and no manual browser verification is claimed, so that evidence
is weaker. Readiness remains Level 2: 3 of 4 Level 3 rows is 75%, below the 80% threshold; CI is absent.
R3 remains confirmed at score 6 because npm audit reports two critical and one high advisory among
six total, and remediation indicates major toolchain updates. R5 also records missing CI and lint
automation. Keep release conditional until a human reviews the dependency advisories, checks R1 in a
browser or adds UI automation, and adds CI. No production deployment is recommended.

---

## 10. AI reflection

I used ChatGPT in Codex desktop with the GPT-6 (Codex) model on the Smart Campus Room Availability Checker project. I provided the SIS #05 instructions, the repository files in project/, and the relevant AGENTS.md guidance so the assistant could review the codebase and assist with targeted tasks without inventing test runs.

One useful suggestion was identifying the fallback input issue in project/src/explain.ts (risk R2), where an unvalidated time string could be echoed into a 5080-character fallback output instead of staying within 280 characters. A weaker or unverified part of the early review was treating candidate risks and dependency remediation notes as hypotheses before checking them directly. In particular, npm audit indicated advisories requiring major version upgrades to Vite and Vitest, which I chose not to apply automatically without separate review.

I personally checked the handlers in project/src/App.tsx, searched for call sites of isValidRequest in project/src/booking.ts, ran npm audit --json, and reviewed the diffs before accepting changes. Test results directly shaped my decisions: adding and running the failing R2 regression test first confirmed the oversized fallback bug before I constrained time formatting in fallback, whereas the passing booking tests and single-policy code showed that introducing a Strategy pattern in booking.ts was not warranted.

Updating project/AGENTS.md helped keep work aligned with safe commands and prohibited actions such as avoiding unreviewed dependency upgrades, secrets, and production deploys. Next, AGENTS.md and the repository should improve by adding a configured lint script, a CI workflow to reach Level 3 readiness, and a DOM test setup to cover interactive UI state changes.

---

## 11. AI evidence appendix

At least three complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 29 November 2026 |
| Exact model | GPT-6 (Codex) |
| Prompt (summary) | Read SIS 05 instructions, review the Smart Campus repository for candidate risks without editing, and ground claims in files or commands. |
| Output I used | Candidate R1 stale UI feedback, R2 oversized fallback, R3 dependency advisories, R4 duplicate helper, R5 agent-readiness gaps. |
| Problems I found in it | All were candidates until checked; especially dependency remediation and UI behavior needed direct evidence. |
| Changes I made | Classified findings after inspecting handlers/helper/AGENTS and running audit. |
| How I verified it | Source inspection, `rg` call-site search, `npm audit --json`; no project edits during the review step. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 29 November 2026 |
| Exact model | GPT-6 (Codex) |
| Prompt (summary) | Add a targeted regression for the discovered malformed oversized fallback input; show it failing before the fix. |
| Output I used | A Vitest case named `R2` asserting the fallback stays within 280 characters and does not echo a long invalid value. |
| Problems I found in it | The test demonstrated the failure but did not itself fix behavior; the patch still needed review. |
| Changes I made | Added the test, ran it before implementation, then constrained fallback time echo to valid formats. |
| How I verified it | Before: expected 5080 to be <=280 failed. After: targeted case passed; whole suite 33/33 and build passed. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 29 November 2026 |
| Exact model | GPT-6 (Codex) |
| Prompt (summary) | Evaluate Strategy for the unused duplicate booking validator and explain whether it is warranted. |
| Output I used | Strategy is not justified because there is one fixed booking policy and no runtime strategy selection. |
| Problems I found in it | Pattern choice remains a judgment; the code evidence confirms only one policy and the helper has no call site. |
| Changes I made | Recorded a no-pattern decision and documented agent instructions; did not introduce extra abstraction. |
| How I verified it | Re-ran `npm test` (33/33) and `npm run build` after the decision. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

none
