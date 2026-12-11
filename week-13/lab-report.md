# Week 13 — Lab report

**Name:** Yelemes Meyirzhan
**Group:** Monday 16:00–19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 8d1a9c0 |
| Stack (language, framework, test runner) | TypeScript, React, Vitest |
| Test command | `npm test` |
| My GitHub username | ImMiko06 |
| My reviewer's GitHub username (reviews my PR) | pending real classmate review |
| The classmate whose PR I review (GitHub username) | pending real classmate PR |
| AI chat for Parts 7–8 (tool) | ChatGPT in Codex desktop |
| Its exact model (with its version, or `not displayed`) | GPT-6 |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` (Node.js 18 or newer) |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*`, `node_modules/`, `dist/`, `.vite/`, `coverage/` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:1:.env  week-13/app/.env
week-13/app/.gitignore:3:node_modules/  week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/week-13/app

 ✓ src/booking.test.ts (20 tests) 15ms
 ✓ src/contract.test.ts (12 tests) 8ms
 ✓ src/explain.test.ts (12 tests) 13ms

 Test Files  3 passed (3)
      Tests  44 passed (44)
   Start at  10:24:15
   Duration  2.11s (transform 322ms, setup 0ms, collect 733ms, tests 36ms, environment 3ms, prepare 3.32s)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #12 | #13 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | At 11:30 + 121 min, the checker returns `too_long` with a generic message. | No test pinned both the code and the C3 message. |
| Expected behaviour | Keep `too_long`; mention 121 and the 120-minute cap and advise choosing 120 or less. | Test C3's code and message and ensure C2 remains `available`. |
| Acceptance criteria | AC2: duration is > 0 and <= 120 minutes; AC6: invalid inputs show understandable feedback. | C3 checks the message and `too_long`; C2 remains `available` at 120. |
| Owner (assignee) | ImMiko06 | ImMiko06 |
| Labels | bug | enhancement |
| Status (board column or open / closed) | open | open |
| Linked to | linked by #13 | Related to #12; both referenced in PR #14 |

### 3.2 The board

The GitHub issue list contains #12 and #13, both open and assigned to ImMiko06. #12 has the `bug` label; #13 has the `enhancement` label. I have not captured `evidence/issues.png` yet.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at baseline `8d1a9c0` |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| `c061703` | `test: pin 121-minute feedback (#13)` | #13 |
| `b565770` | `Improve long-duration feedback (#12)` | #12 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/contract.test.ts` | Added C3 exact-message assertion and C2 boundary assertion. | #13 |
| `src/booking.ts` | Changed the `too_long` message to include the entered duration and next step; reason code unchanged. | #12 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | `A booking can last at most 120 minutes.` |
| After (branch) | `121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.` |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time`: Enter a valid start time and a positive whole-minute duration that ends by 24:00. | `invalid_time`: Enter a valid start time and a positive whole-minute duration that ends by 24:00. | PASS |
| C2 | 11:30, 120 min | `available` | `available`: Room A-101 is available for the requested time. | `available`: Room A-101 is available for the requested time. | PASS |
| C3 | 11:30, 121 min | `too_long`, new message | `too_long`: A booking can last at most 120 minutes. | `too_long`: 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap`: The requested time overlaps an existing booking. | `overlap`: The requested time overlaps an existing booking. | PASS |
| C5 | 11:30, 60 min, blocked=yes | `room_blocked` | `room_blocked`: Room A-101 is blocked. | `room_blocked`: Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | `available`: Room A-101 is available for the requested time. | `available`: Room A-101 is available for the requested time. | PASS |
| C7 | run C1–C6 | `unchanged` | `unchanged`: B1 10:00–11:00 and B2 14:00–15:00. | `unchanged`: B1 10:00–11:00 and B2 14:00–15:00. | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

`src/contract.test.ts`, `C3: 121 minutes is too_long and explains the limit and next step`; `C2` also asserts the 120-minute boundary.

The test command and its **real** output on the branch:

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/week-13/app

 ✓ src/booking.test.ts (20 tests) 11ms
 ✓ src/contract.test.ts (14 tests) 11ms
 ✓ src/explain.test.ts (12 tests) 33ms

 Test Files  3 passed (3)
      Tests  46 passed (46)
   Start at  10:27:33
   Duration  1.03s (transform 211ms, setup 0ms, collect 621ms, tests 55ms, environment 1ms, prepare 611ms)
```

### 5.3 Before and after

The reason-code and message observations above came from the Vitest case matrix on baseline and the feature code. `evidence/before.png` and `evidence/after.png` have not yet been captured, so visual browser evidence is missing.

### 5.4 Regression test before the implementation

The test-only commit was run before the fix. C3 failed against the old message:

```text
 FAIL  src/contract.test.ts > Smart Campus Week 12 contract > C3: 121 minutes is too_long and explains the limit and next step
AssertionError: expected 'A booking can last at most 120 minute…' to be '121 minutes is too long: a booking ca…'
Expected: "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less."
Received: "A booking can last at most 120 minutes."
 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 45 passed (46)
```

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/ImMiko06/se-practice/pull/14 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Improve 121-minute duration feedback |
| Issues linked | #12 and #13 |

The description as it stands on GitHub, pasted:

```text
## Problem
Issue #12 tracks the generic feedback for a 121-minute request. Issue #13 asks for a regression test that pins the reason code and helpful message.

## Changed files
- `week-13/app/src/booking.ts`: return an actionable message containing the entered duration for `too_long`.
- `week-13/app/src/contract.test.ts`: add C3 message and C2 boundary regression tests.

## Test evidence
Before the implementation, C3 failed with the old generic message while 45 other tests passed. After the change, `npm test` passed all 46 tests (3 files); `npm run build` completed successfully. C1–C7 are in the final report after baseline comparison.

## Risks
Only the `too_long` message changes; the reason code, booking rules and fixed bookings remain unchanged. A human classmate review is still required before merge.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | Not yet supplied; no peer reviewer is assigned. |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | No review comment received. | Pending a real review. | no — no change made. |
| 2 | No review comment received. | Pending a real review. | no — no change made. |

**Decision:** not received

The reviewer has not provided a decision or justification.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | Not supplied; I have not reviewed a classmate's PR. |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | No review comment written. | No classmate PR to review. | no |
| 2 | No review comment written. | No classmate PR to review. | no |

**Decision:** not made

I have not reviewed a classmate's PR, so I have no decision or justification to report.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What I sent, exactly (attached evidence/fix.diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

The answer, unedited:

```text
Security reviewer — Low: the entered duration is interpolated into a message. Check that only a numeric duration reaches this output and that the UI does not treat the message as HTML.

Performance reviewer — Low: the new message allocates a string when the request exceeds the limit. Check whether the branch adds repeated work or changes normal available-booking requests.

Test reviewer — Medium: C3 pins the exact message and C2 covers the 120-minute boundary, but the new tests call checkAvailability directly; they do not exercise the rendered form.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | User-entered duration is echoed in the error text; verify output safety. | app/src/booking.ts:30; UI in app/src/App.tsx | low | confirmed | durationMinutes is a number, validation runs before the too_long branch, and React renders the result in a text node. No HTML sink or permission change is in this diff. |
| performance | The long-duration branch now builds an interpolated string. | app/src/booking.ts:30 | low | unsupported | The expression runs once only on too_long; it adds no loop or work to normal requests. No measurable performance regression is shown. |
| tests | The regression tests cover decision logic but not the rendered form. | app/src/contract.test.ts:24-31 | medium | confirmed | The test imports checkAvailability; it asserts C3's exact code/message and C2's boundary, but no UI component is mounted in this test. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Repository files: app/src/booking.ts, app/src/validation.ts, app/src/contract.test.ts, app/src/booking.test.ts. Test command: from app/, run npm test.
```

The answer, unedited:

```text
Create a test-only change on an isolated branch for Issue #13. Use the existing fictional Room A-101 data. Test 11:30 plus 121 minutes for reason code too_long and a message naming the entered 121 minutes, the 120-minute cap, and a next step; also assert C2 at 120 minutes remains available. Do not alter booking logic, bookings, secrets, production services or deployment configuration. Run npm test and return the branch name, focused diff, unedited test output, and a PR description. Stop for human review; do not merge.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #13: add regression tests for C3 message and C2 boundary. |
| Allowed files | week-13/app/src/contract.test.ts; inspect booking.ts, validation.ts, and booking.test.ts read-only. |
| Allowed commands | npm test from week-13/app; git diff --check; inspect Git status and diff. |
| Runtime limit | 10 minutes. |
| Sandbox | Isolated feature branch based on week-13, fictional data only; no production credentials or services. |
| Forbidden | Secrets or real personal data, production access, deployment, editing booking decisions/data, dependency upgrades, direct merge to main or week-13. |
| Must return | Branch, focused diff, unedited test log, and reviewable PR description. |
| Human approval | Repository owner and a classmate reviewer; only the owner merges after all five gates pass. |
| Rollback | Close the PR and discard the isolated branch; no changes reach week-13 unless the owner merges after approval. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | PR #14 names #12 and #13; #13 says Related to #12. |
| Diff is focused; no secrets or unrelated changes | yes | PR #14 changes only booking.ts and contract.test.ts; inspected diff contains no secret or unrelated file. |
| Required tests pass and evidence is visible | no | npm test passes 46/46 and npm run build succeeds, but screenshots and PR review evidence are not captured. |
| Reviewer questions are answered | no | No classmate review comments have been received. |
| Human reviewer approves before merge | no | No classmate reviewer is confirmed; self-approval is prohibited. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | none — not merged |
| Blocker and next step (if NO MERGE) | NO MERGE: no real classmate reviewer / reciprocal PR review, and visual/PR evidence is incomplete. Find a classmate, exchange reviews, capture evidence, rerun checker, then reevaluate the five gates. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 8d1a9c0 week-13: baseline with README and .gitignore
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #12, #13 |
| Branch | fix/duration-feedback |
| Commit IDs | c061703 test for #13; b565770 implementation for #12 |
| Pull request | https://github.com/ImMiko06/se-practice/pull/14, base week-13 |
| Reviewer | none confirmed yet |
| Test result | C1–C7 matrix observed before and after; branch suite 46 passed, 0 failed. |
| Final merge status | NO MERGE; PR #14 remains open pending peer review and evidence. |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | The regression test is on fix/duration-feedback but is not on week-13 because PR #14 has not passed peer review; no direct push bypassed the review gate. |
| A4 | node_modules is present locally from running npm ci; it is ignored and not committed. The checker scans the working tree and reports it. |
| E1–E3 | Real issue-list, before/after UI, and reviewed-PR screenshots are not yet captured. |
| L1 | No classmate reviewer or reciprocal PR URL has been supplied. |
| L7 / L8 | Human review received and review given are incomplete; no names, comments, answers, or decisions have been invented. |
| L11 | The merge gate is NO MERGE; checker expects the exact verdict and a three-line log, which will be recorded after remaining worksheet commits. |
| L13 | The required personal reflection must be written by the student in their own words; it remains blank. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

<!-- This reflection is intentionally left for the student to write in their own words, as required by the handout. -->
