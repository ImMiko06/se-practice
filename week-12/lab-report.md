# Week 12 — Lab report

**Name:** Yelemes Meyirzhan
**Group:** Monday 16:00-19:00
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 49a39fd |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Google Sheets selected after the student confirmed access; no sheet/form was created yet. |
| Assistant (tool) | ChatGPT in Codex desktop |
| Its exact model (with its version, or `not displayed`) | GPT-6 (Codex) |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 49a39fd (frozen baseline commit) |
| The availability function (file and name) | `app/src/booking.ts`: `availabilityReason` and `canBook` |
| The booking data the page holds now | Room A-101 has B1 10:00-11:00; no B2. Room B-204 has no bookings. Current time defaults to 09:00. The request uses start 11:00 and end 12:00. |
| The behaviour I expect, in one sentence | The unchanged Week 11 page decides availability for a selected room and start/end time using its current bookings and blocked flag. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
Command: npm test (from week-12/app/), run before changing the application.

> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v2.1.9 C:/Users/Acer Nitro V15/se-practice/week-12/app

 ✓ src/booking.test.ts (20 tests) 16ms
 ✓ src/explain.test.ts (12 tests) 15ms

 Test Files  2 passed (2)
      Tests  32 passed (32)
   Start at  22:52:59
   Duration  3.26s (transform 166ms, setup 0ms, collect 386ms, tests 31ms, environment 0ms, prepare 2.95s)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

Not captured: browser automation stopped before I could save a real baseline screenshot. No screenshot is claimed as evidence.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to enter a future start time and whole-minute duration for fictional Room A-101, so that I can receive a clear availability decision without changing its fixed bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` and `now` inputs; `past_time` result. | Planned equivalent time fields and reason; not built. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` input; `invalid_time` or `too_long`. | Planned number field and same codes; not built. |
| SC3 | Overlapping bookings are unavailable. | Fixed B1/B2 list and interval rule; `overlap`. | Planned fixed data and same rule; not built. |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox; `room_blocked`. | Planned checkbox and same code; not built. |
| SC5 | Display a clear decision without changing existing bookings. | Show availability, code and message; immutable fixed bookings. | Planned three outputs and fixed data; not built. |
| SC6 | Invalid input receives understandable feedback. | Validate inputs and show reason/message as text. | Planned validation message and reason; not built. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | `HH:MM`, same day | HTML time input | Planned time control; not built |
| `durationMinutes` | whole minutes | Number input, integer step | Planned number control; not built |
| `roomBlocked` | yes / no | Checkbox | Planned checkbox; not built |
| `now` | `HH:MM`, input default 09:00 | HTML time input | Planned time control; not built |
| `bookings` | fixed B1 10:00-11:00 and B2 14:00-15:00, unchanged | Fixed Room A-101 data | Planned fixed builder data; not built |
| `isAvailable` | boolean | Available / Unavailable output | Planned result field; not built |
| `reasonCode` | one of six contract codes | Decision output | Planned result field; not built |
| `message` | clear sentence | Plain-text UI message | Planned text output; not built |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/validation.ts`: `parseTime`, `hasValidTimeAndDuration` | Checks `HH:MM`, whole positive duration, and end no later than 24:00. |
| Availability calculation | `app/src/booking.ts`: `checkAvailability` | Applies the contract reasons in order and checks immutable B1/B2 intervals. |
| UI display | `app/src/App.tsx`: `App` | Collects the four inputs and renders the decision, reason code and message as text. |

### 4.2 How to run it

```text
From `week-12/app/`: `npm ci`, `npm test`, `npm run build`. Run the dev page with `npm run dev`.
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local React + TypeScript + Vite application in week-12/app. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

This exact prompt was used as the implementation instruction in this Codex task; no separate assistant service was used.

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I updated App.tsx for start plus duration and explicit outputs; added validation.ts for time and duration validation; updated booking.ts for the fixed ordered contract and B1/B2; kept the Week 11 booking.test.ts unchanged and added contract.test.ts for T1-T8 plus boundary cases; and updated index.css for a narrow layout. The existing explanation adapter tests remain. I ran Vitest and the production build and did not claim browser-based verification.
```

This is a concise description of the assistant's implementation response, not a verbatim transcript.

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/App.tsx` | Replaced end-time UI with start + duration, fixed A-101 control, blocked input, reason and message display. | accept | Matches the required controls and displays output separately from the calculation. |
| `src/booking.ts` | Added fixed B1/B2 and ordered availability result with six codes; retained a Week 11 compatibility adapter for explanation tests. | accept | Tests check the six reasons and the shared interval rule. |
| `src/validation.ts` | Added parsing and validation for time, integer duration, positive duration and end-of-day boundary. | accept | Validation is independently testable and used by booking logic. |
| `src/contract.test.ts` | Added T1-T8 contract coverage and boundary cases while preserving the original Week 11 test suite. | accept | The new contract cases are separate; all original Week 11 tests still run. |
| `src/index.css` | Reworked controls and added a narrow-screen layout. | accept | CSS stacks the fields at widths up to 560px; visual screenshot verification remains outstanding. |

### 4.5 Desktop and narrow screens

The CSS switches to a single-column form below 560px and the page uses a fluid heading and full-width button. `code-desktop.png` and `code-narrow.png` were not captured because browser automation stopped before a screenshot could be saved; responsive appearance is not visually verified.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (selected; no project configured). |
| Plan (must be a free one: say so) | Free personal account access reported by the student; not opened or verified in this session. |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | `lowcode/README.md` documents that no build/export exists. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Not configured; a time input is still required. |
| Duration control | Not configured; a positive whole-minute input is still required. |
| Room-status control | Not configured; blocked yes/no is still required. |
| Current-time control | Not configured; it must be settable to 09:00 for shared tests. |
| Bookings data (where B1 and B2 live) | Not configured; B1/B2 exist only in the code build. |
| Availability workflow (the rules, in order) | Not configured. |
| Expressions or scripts (paste each one) | None; no Google Sheet formulas or AppSheet expressions were created. |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| No form or formula workflow was created in Google Sheets | No substitute was made; the second implementation remains unfinished and its unsupported features were not assessed. |

### 5.4 Incomplete, mocked or simulated

There is no low-code app, so all controls, workflow, tests, security results and screenshots are not run. None are simulated or counted as PASS.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Vitest: available, isAvailable=true. | PASS | Not run: no low-code build. | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Vitest: overlap, isAvailable=false. | PASS | Not run: no low-code build. | NOT RUN |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | Vitest: room_blocked, isAvailable=false. | PASS | Not run: no low-code build. | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Vitest: invalid_time, isAvailable=false. | PASS | Not run: no low-code build. | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | Vitest: too_long, isAvailable=false. | PASS | Not run: no low-code build. | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | Vitest: past_time, isAvailable=false. | PASS | Not run: no low-code build. | NOT RUN |
| T7 | 13:00, 60 min (ends at B2 start) | Available · `available` | Vitest: available, isAvailable=true. | PASS | Not run: no low-code build. | NOT RUN |
| T8 | Run T1-T7; inspect bookings | unchanged · `unchanged` | Vitest confirmed BOOKINGS still equals B1 10:00-11:00 and B2 14:00-15:00 after the seven checks. | PASS | Not run: no low-code build. | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not timed | Not done |
| Implementation | Not timed | Not done |
| Debugging | Not timed | Not done |
| Testing | Not timed | Not done |

The timer was not started at the beginning of the work. I have not reconstructed minute totals after the fact. The low-code build did not take place.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 decision-function tests | 0/8; none were run |
| Unresolved defects (a number) | 0 | 0 |

These are confirmed behavior defects only: the code unit tests found none; low-code has no build, so its defect status is unknown rather than clean.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Review the Git diff and run Vitest/build. | No builder changes exist to review. |
| How it is exported | Source files and lockfile are in the repository. | No export; no app exists. |
| How it is version-controlled | Git commits on branch `week-12`. | Not version-controlled; no build exists. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Vitest reported 44 tests passed and `npm run build` completed; output is in the terminal for this session. | measured |
| The pure TypeScript decision rule appears easier to diff and review than a future visual workflow, but I have no low-code artifact to compare. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Reviewed `validation.ts` and `App.tsx`: malformed times and nonpositive/noninteger durations are rejected; React renders a fixed message as text. Runtime XSS input was not tried. | ok | n/a | Code inspection only; no low-code app. |
| Permissions and public sharing | Code app is only run on localhost; no authentication or sharing feature is configured. | ok | n/a | No external code deployment; no builder app/account used. |
| Secrets | Searched app source for common key patterns; no matches, `.env` absent. | ok | n/a | No low-code files or secrets exist. |
| Connector access | No external connector or data source in the code app. | n/a | n/a | No connectors configured on either side. |
| Dependency and platform updates (SCA) | Ran `npm audit`; it reported 6 vulnerabilities: 3 moderate, 1 high and 2 critical, in development dependencies. | issue | n/a | Real `npm audit` output; no builder selected to audit. |
| Safe manual runtime checks (DAST) | Did not type `abc`, `-5` or the XSS string into the running page. | n/a | n/a | Browser automation stopped; neither build received manual DAST input. |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 at decision-function level | 0/8; not built or run | T1-T8 Vitest tests pass on the deterministic function; no low-code evidence. |
| Build and repair time | Not measured | Not built | Timer not started; no totals asserted. |
| Customization | TypeScript source can be directly changed | No artifact to assess | Code changes are visible in `app/src`; no builder workflow. |
| Security controls | Static checks found no HTML injection sink; npm audit has six advisories; runtime DAST not run. | Not assessed | `npm audit` output and source search; no low-code app/account. |
| Versioning / portability | Git source and lockfile committed | No export or version history | Git contains code; low-code side does not exist. |
| Ongoing cost | No subscription for local code work | Free personal Google Sheets access was reported by student; no app created | No paid plan or subscription was purchased. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

This prompt was used in this Codex conversation for the comparison below; it was not sent to a separate model.

The answer, unedited:

```text
The evidence is incomplete, so a full comparison would overstate what is known. The code-based build implements the shared start-plus-duration contract in a pure decision function and T1-T8 each pass at the function-test level; 44 Vitest tests passed overall and the production build completed. The UI itself was not manually checked and the required screenshots are missing. The low-code side has no configured project, export, test run, plan or security settings, so its correctness, portability and cost are unsupported. The code source is versioned in Git, while there is no low-code artifact to review. Static code inspection found that output is rendered as React text, but manual injection testing was not performed. `npm audit` found six dependency vulnerabilities (3 moderate, 1 high, 2 critical), so security cannot be summarized as clean. Observable next checks are a real low-code export, T1-T8 runs on both interfaces, screenshots, and manual hostile-input checks on both owned builds.
```

This is the assistant's evidence-based response for the supplied partial evidence, not an external model transcript.

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Code T1-T8 are all green at the decision-function level. | Ran `npm test`; `src/contract.test.ts` passed all T1-T8 assertions. | confirmed |
| Code source is easier to version than a visual builder project. | Checked Git: code files are in commits; no low-code artifact exists, so general portability is not demonstrated. | plausible |
| The code-based app is secure against hostile input. | Reviewed React text rendering and validators, but did not run DAST; npm audit has six advisories. | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

I recommend the code-based implementation provisionally because it is the only build that exists and it passed all eight contract cases in unit tests. The low-code side has 0/8 evaluated, so I cannot claim it is worse or faster. I did not time phases. Security evidence is mixed: static output handling looks appropriate, but `npm audit` found six vulnerabilities and I did not complete runtime injection checks. This recommendation needs a real low-code build and browser review before it can be treated as a comparative result.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | No real baseline screenshot was saved; browser automation stopped before capture. |
| E2 | Desktop and narrow screenshots are missing; the CSS breakpoint was not visually verified. |
| E3 | No low-code app exists to screenshot. |
| L7 | Work-phase timer was not started; I will not invent or reconstruct the minutes. |
| L12 | The required 80-150-word reflection must be written by the student in their own words without assistant drafting. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
