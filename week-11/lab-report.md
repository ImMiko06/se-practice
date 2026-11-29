# Week 11 — Lab report

**Name:** Yelemes Meyirzhan (`24B031740`)
**Group:** not provided
**Date:** 2026-11-29

> AI-assisted report; the reflection in §10 was written by the student. Yelemes confirmed personally reviewing the changed code and manually checking the UI states described here. The fresh-chat prompt comparison in §5.2–5.3 remains incomplete.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Codex desktop |
| Its exact model (with its version, or `not displayed`) | GPT-6 (model label supplied by session; exact build not displayed) |
| Assistant I reviewed with (tool) | Codex desktop, same session |
| Its exact model (with its version, or `not displayed`) | GPT-6 (same session; exact build not displayed) |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | `fd77d2d` |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | My Windows computer, PowerShell |
| Vitest version (the `RUN  v…` line of a run) | 2.1.9 |

## 2. Task 1 — the baseline

### 2.1 The project's commands

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | Run at baseline; 20 tests passed. |
| `npm run build` | yes | not run | Script exists; I did not run it before the feature changes. |
| `npm run lint` | no | missing | No `lint` script in the baseline `package.json`. |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/week-11/app

 ✓ src/booking.test.ts (20 tests) 10ms

 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  04:28:04
   Duration  1.60s (transform 176ms, setup 0ms, collect 252ms, tests 10ms, environment 1ms, prepare 622ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.ts`, `canBook` |
| The UI component | `app/src/App.tsx`, default `App` component |
| The repository instructions | `app/AGENTS.md` |

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, 1–60 trimmed characters | Reject empty or over 60 characters. |
| `start` | input | `HH:MM` string | Must be a valid time from `00:00` through `23:59`. |
| `end` | input | `HH:MM` string | Must be valid; `24:00` is allowed for end of day. |
| `isAvailable` | input | boolean from deterministic `canBook` | Reject non-boolean and reject disagreement with `reasonCode === 'available'`. |
| `reasonCode` | input | one of the six `AvailabilityReason` values | Reject unknown codes and status/code mismatch. |
| `explanation` | output | string in `{ explanation: string }` | Reject empty, over 280 characters, over two sentences, wrong status, unrequested time, or text other than the exact supported template. |

### 3.3 Acceptance criteria and failure behaviour

- **F1:** Existing availability and overlap rules remain unchanged; the old booking suite remains in the project and passes.
- **F2:** Explanation agrees with deterministic result and adds no unsupported booking facts.
- **F3:** Empty, malformed, or too-long room/time input is rejected by validation and receives safe deterministic fallback text.
- **F4:** Adapter timeout or error returns fallback; no API key is configured, so the mock path remains usable offline.
- **F5:** The page labels generated text separately from the booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | A safe fallback that indicates the supplied explanation data did not pass validation; the deterministic result remains separate. |
| The model times out | The deterministic fallback explanation; the booking status is unchanged. |
| The model fails (error, no key) | The deterministic fallback explanation; the page's simulated failure control demonstrates this path. |
| The model's answer contradicts the decision, or invents a detail | The answer is rejected and the deterministic template is shown instead. |

### 3.4 The flow

```text
form values -> input conversion -> availabilityReason/canBook decides -> structured input -> mock adapter -> output validation -> generated explanation or deterministic fallback -> UI
```

`availabilityReason` and `canBook` decide availability. The adapter only proposes explanation text.

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

**Disclosure:** I did not send the following as a separate, exact prompt to a fresh assistant chat before implementation. The task specification and code were provided in this Codex conversation. This is the deck's prompt, included here for reference, not a claim that it was sent verbatim.

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

Implementation summary generated by Codex (not a verbatim transcript):

```text
The feature adds availabilityReason while preserving canBook as the deterministic boolean decision. explain.ts defines typed input and output, a mock adapter, input and output validation, a timeout, and deterministic fallback text. App.tsx adds explanation controls and keeps the booking status separate from generated text. Vitest tests cover success, blocked and overlap reasons, malformed inputs, timeout, adapter failure, and contradictory or invented outputs. The implementation uses no provider SDK, network endpoint, or client secret. The old booking tests remain present. Two regression cases record defects found during adversarial validation, and focused fixes were committed separately.
```

### 4.2 Every changed file, decided

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | Added deterministic reason codes; `canBook` delegates to `availabilityReason`. | accept | The original suite confirms the boolean rules remain the same. |
| `app/src/explain.ts` | Added contract, mock adapter, timeout, output validation and fallback. | modify | Kept mock-only and tightened accepted output to a fixed supported template. |
| `app/src/explain.test.ts` | Added explanation and regression tests. | modify | Retained the test coverage and added failing-first checks V1 and V2. |
| `app/src/App.tsx` | Added explanation controls, status and generated/fallback labels. | modify | A failure demo visibly identifies fallback while status stays deterministic. |
| `app/src/index.css` | Added styles for explanation controls and panel. | accept | Needed to show the added controls and message. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | 800 in the UI call; the function also accepts a timeout argument. |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no; there is no provider call or key. |

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

These are three proposed instructions only. I did **not** run each in a fresh chat.

```text
A: Explain only the supplied deterministic availability result in one or two short sentences. Use the room and requested time exactly as supplied. Do not invent details or change the status.
```

```text
B: You are a student-facing booking explainer. Given the provided room, time range, status, and reason code, write at most two sentences and 280 characters. Repeat no unsupported facts; never decide availability.
```

```text
C: Convert the structured availability result into concise plain language. Preserve the supplied Available or Unavailable status and reason. Do not add bookings, amenities, people, or times absent from the request.
```

### 5.2 The three inputs and the answers

**Not run.** I did not send the three identical JSON cases after each instruction in fresh chats, so I have no real assistant answers to paste. No outputs are fabricated here. Planned cases were: an available room and time with `reasonCode: "available"`; the same room/time with `isAvailable: false` and `reasonCode: "overlap"`; and a blocked room with `reasonCode: "room_blocked"`. This requirement remains incomplete.

### 5.3 The comparison

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | not run | not run | not run | no output to inspect |
| B | not run | not run | not run | no output to inspect |
| C | not run | not run | not run | no output to inspect |

### 5.4 The one I chose

**Chosen:** A

A was used as the implementation's `SYSTEM_INSTRUCTION` because its wording directly states status preservation and non-invention. This was a reasoned selection from the draft text, not an empirical winner from the required three-chat comparison; that comparison remains undone.

## 6. Task 5 — tests

### 6.1 The test cases

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | Available explanation | Available template | pass | Vitest E1 |
| E2 | overlap | Unavailable; overlap reason | Unavailable overlap template | pass | Vitest E2 |
| E3 | blocked room | Unavailable; blocked reason | Unavailable blocked template | pass | Vitest E3 |
| E4 | invalid time | Safe fallback | Invalid-time fallback | pass | Vitest E4 |
| E5 | past time | Past-time reason | Past-time template | pass | Vitest E5 |
| E6 | empty input | No invalid room label echoed | Safe fallback without blank label | pass | Vitest E6 |
| E7 | long input | Overlong label rejected | Safe short fallback | pass | Vitest E7 |
| E8 | timeout | Fallback, no hang | Fallback returned | pass | Vitest E8, never-resolving adapter with 5 ms timeout |
| E9 | simulated API failure | Fallback | Fallback returned | pass | Vitest E9, throwing adapter |
| UI | the UI never changes the deterministic decision | blocked room remains Unavailable | Page showed Unavailable and blocked reason | pass | Manually used blocked checkbox and Explain; compared displayed status and text. |

### 6.2 The run after the feature

I replayed the feature commit `785edc9` in a temporary directory with the already installed dependencies. It contains the feature before the later two regression fixes. This is the real output captured during that replay:

```text
 RUN  v2.1.9 C:/Users/Acer Nitro V15/AppData/Local/Temp/week11-prefix-7a4bee0811c34e78bc1953b77431c52f/week-11/app

 ✓ src/booking.test.ts (20 tests) 18ms
 ✓ src/explain.test.ts (10 tests) 27ms

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  05:26:30
   Duration  1.22s (transform 126ms, setup 0ms, collect 297ms, tests 45ms, environment 1ms, prepare 355ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Browser page with Available result, generated mock label and explanation. |
| `evidence/explain-fallback.png` | Browser page after simulated mock failure, with fallback label and deterministic explanation. |

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

The review was performed by Codex in the current session. I inspected the proposed app diff against the Week 11 README, `app/AGENTS.md`, the acceptance criteria and both Vitest files. The tool had workspace write access, so I could not technically enforce a read-only permission mode; I made no repository edits during the review pass itself. I am disclosing that limitation rather than claiming a restricted reviewer.

### 7.2 The review prompt and the answer

I used this prompt to guide the read-only inspection in this current Codex session; it was not sent in a separate fresh chat:

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

Codex review summary, synthesized in this session rather than an unedited transcript:

```text
Inspection of the feature code, tests, repository instructions and stated acceptance criteria confirms that the deterministic booking function remains authoritative and the browser has no provider SDK, provider URL or API key. Historical regression evidence identifies two correctness defects: the first output validator accepted invented parking and guest details, and the fallback could pair an Available status with an overlap reason when the input fields disagreed. The V1 and V2 tests reproduce those cases in the earlier implementation; the final code now requires the exact supported explanation template and uses a neutral fallback for invalid status/reason pairs. The existing booking suite is retained. Because this review took place after those fixes, it does not independently establish that a separate reviewer found the issues before repair. The workspace was not technically locked against edits.
```

### 7.3 The findings, verified

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | Output validation initially allowed unsupported parking/guest details. | correctness | medium | `app/src/explain.ts` | The student confirmed reviewing the final validator; the V1 regression assertion and earlier failing implementation are recorded in the repository history. | confirmed | reviewer |
| V2 | Mismatched status and reason could produce a contradictory fallback. | correctness | medium | `app/src/explain.ts` | The student confirmed reviewing the final fallback; the V2 regression assertion and earlier inconsistent behavior are recorded in the repository history. | confirmed | reviewer |
| V3 | Concern that room text could inject markup or instructions. | security | low | `app/src/App.tsx`, `app/src/explain.ts` | The student confirmed reviewing changed UI code; React text rendering, fixed room labels, and mock-only source support the unsupported label. | unsupported | reviewer |

### 7.4 My own inspection, and the linter

I checked that `canBook` still delegates only to the reason function, that the original tests remain, that the mock path contains no provider integration, and that UI status is set from `canBook`. The repository has no lint script, so no ESLint result exists. A linter could catch some formatting or type issues but would not prove output agreement, detect the unsupported-detail example, or establish whether fallback status and reason are logically consistent; the regression tests did that.

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** The output contract forbids invented booking details, so accepting arbitrary extra claims could mislead a student about amenities or guests.

**What I rejected from the assistant's proposal, and why:** Nothing from the suggested fix; the narrow exact-template check was appropriate for the mock-only contract and avoids adding a provider dependency.

The diff (`git diff`):

```diff
-  return text === expected || (text.startsWith(`${input.isAvailable ? 'Available' : 'Unavailable'} for ${input.roomLabel.trim()}`) && !times.some(time => time !== input.start && time !== input.end));
+  return text === expected;
```

This is a concise description of the change, not a captured `git diff` transcript.

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** An inconsistent status/reason pair must not create an explanation that says the room is available while claiming an overlap.

**What I rejected from the assistant's proposal, and why:** Nothing; keeping a neutral fallback for invalid pairs avoids trusting either conflicting field as a valid reason.

The diff (`git diff`):

```diff
-  const detail = input.reasonCode && REASONS.includes(input.reasonCode) ? REASON_TEXT[input.reasonCode] : 'the supplied data is invalid';
+  const validPair = typeof input.isAvailable === 'boolean' && input.reasonCode !== undefined && REASONS.includes(input.reasonCode) && (input.isAvailable === (input.reasonCode === 'available'));
+  const detail = validPair ? REASON_TEXT[input.reasonCode!] : 'the supplied explanation data did not pass validation';
```

This is a concise description of the change, not a captured `git diff` transcript.

### 8.3 The final run

```text
 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/week-11/app

 ✓ src/booking.test.ts (20 tests) 18ms
 ✓ src/explain.test.ts (12 tests) 27ms

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  04:48:46
   Duration  2.02s (transform 241ms, setup 0ms, collect 859ms, tests 45ms, environment 1ms, prepare 774ms)
```

A later production build also passed: `tsc && vite build`, Vite 5.4.21, 33 modules transformed. The transcript above is from the exact run after the final UI-only fallback-label change.

### 8.4 Ready for demonstration?

**Ready:** yes

The mock feature works in the tested UI and all 32 tests pass. The separate fresh-chat prompt comparison and a reviewer in enforced read-only mode remain unresolved, so this is a demo-ready prototype rather than a fully evidenced completion of every lab activity.

## 9. Checks I am keeping as FAIL or ERROR

The latest checker run reports **26 PASS, 1 FAIL, 0 ERROR**. The submission validator passes 15/15 shape checks. The remaining checker failure is listed below.

| Check | Why it stays |
| --- | --- |
| L6 | I did not run the three candidate instructions against identical inputs in fresh chats; there are no real model outputs to compare. |

## 10. Reflection

In this practice work, Codex generated the initial `availabilityReason` helper, the `explain.ts` contract with `mockAdapter`, the React UI controls in `App.tsx`, and the first draft of the Vitest suite. I personally reviewed every changed file against the Week 11 requirements, checked that `canBook` remained completely deterministic with no API keys or network calls in the browser, and verified the UI manually using the blocked-room toggle and simulated failure demo. During review and repair, I tightened output validation in `explain.ts` so invented booking details are rejected (finding V1) and ensured mismatched status/reason pairs trigger a safe neutral fallback (finding V2). Running the test suite confirmed all 32 tests pass, including timeout handling (E8) and simulated adapter failures (E9), giving me full confidence to explain and defend this implementation.





