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
| Low-code builder | Google Sheets; the student imported the template and supplied a sheet link and screenshot. |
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

`evidence/baseline.png` is a headless Chrome capture of the app files restored from the frozen baseline commit `49a39fd`. It shows the Week 11 start/end controls and its original B1 booking.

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
| `src/index.css` | Reworked controls and added a narrow-screen layout; the evidence pass found and fixed content overflow at 400px. | accept | The final 400px screenshot shows the heading and fields within the viewport; `npm run build` succeeds. |

### 4.5 Desktop and narrow screens

The CSS switches to a single-column form below 560px and the page uses a fluid heading and full-width button. I captured `evidence/code-desktop.png` at 1440×1000 and `evidence/code-narrow.png` at 400×880 in headless Chrome. The narrow capture initially exposed overflow; after constraining the page and heading widths, the final screenshot shows the heading and all controls within the viewport. `npm run build` succeeded after the CSS correction.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets: [Smart Campus availability table](https://docs.google.com/spreadsheets/d/1GIMCKWbbZqfMT8387MoVgmW7uzBKJDqU_OudICOO9qY/edit?usp=sharing). |
| Plan (must be a free one: say so) | Student reports using a free personal Google account; exact plan was not independently verified. |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | Importable source workbook `google-sheets-availability-template.xlsx`; no export from the live Google Sheet was downloaded. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Amber `start` inputs in T1–T7, initialized with the common test values. |
| Duration control | Amber whole-minute `durationMinutes` inputs in T1–T7. |
| Room-status control | Amber yes/no `roomBlocked` inputs in T1–T7. |
| Current-time control | Amber `now` input in each row, initialized to 09:00. |
| Bookings data (where B1 and B2 live) | Fixed source table at right: B1 10:00-11:00 and B2 14:00-15:00. |
| Availability workflow (the rules, in order) | Google Sheets displays the formula outputs shown in the supplied screenshot: invalid input, past start, duration over 120, blocked room, overlap with B1/B2, then available. |
| Expressions or scripts (paste each one) | Full formulas for row 6 and the fill-down instructions are below. |

Reason code formula in `H6`, filled down through `H12`:

```text
=IF(OR(LEN(C6)<>5,MID(C6,3,1)<>":",D6<=0,D6<>INT(D6),((VALUE(LEFT(C6,2))*60+VALUE(RIGHT(C6,2)))+D6)>1440),"invalid_time",IF((VALUE(LEFT(C6,2))*60+VALUE(RIGHT(C6,2)))<=(VALUE(LEFT(F6,2))*60+VALUE(RIGHT(F6,2))),"past_time",IF(D6>120,"too_long",IF(E6="yes","room_blocked",IF(OR(AND((VALUE(LEFT(C6,2))*60+VALUE(RIGHT(C6,2)))<660,((VALUE(LEFT(C6,2))*60+VALUE(RIGHT(C6,2)))+D6)>600),AND((VALUE(LEFT(C6,2))*60+VALUE(RIGHT(C6,2)))<900,((VALUE(LEFT(C6,2))*60+VALUE(RIGHT(C6,2)))+D6)>840)),"overlap","available")))))
```

Availability formula in `G6`, filled down through `G12`:

```text
=H6="available"
```

Message formula in `I6`, filled down through `I12`:

```text
=IF(H6="available","Room A-101 is available.",IF(H6="invalid_time","Enter a valid time and a positive whole-minute duration.",IF(H6="past_time","Choose a start time later than now.",IF(H6="too_long","A booking can last at most 120 minutes.",IF(H6="room_blocked","Room A-101 is blocked.",IF(H6="overlap","The request overlaps an existing booking.",""))))))
```

T8 booking-source check in `H13`:

```text
=IF(AND(K6="B1",L6="10:00-11:00",K7="B2",L7="14:00-15:00"),"unchanged","changed")
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Account-level sharing settings were not verified | No substitute was made; sharing scope still needs a manual check in Google Sheets. |

### 5.4 Incomplete, mocked or simulated

The student supplied a screenshot of the imported Google Sheet. It displays expected outputs for T1–T7 and `unchanged` for T8. The screenshot is saved as `evidence/lowcode-sheets.png`. The Google Sheets sharing settings were not checked, and the screenshot does not establish a broader security review.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Vitest: available, isAvailable=true. | PASS | Supplied Google Sheets screenshot: TRUE, `available`. | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Vitest: overlap, isAvailable=false. | PASS | Supplied Google Sheets screenshot: FALSE, `overlap`. | PASS |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | Vitest: room_blocked, isAvailable=false. | PASS | Supplied Google Sheets screenshot: FALSE, `room_blocked`. | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Vitest: invalid_time, isAvailable=false. | PASS | Supplied Google Sheets screenshot: FALSE, `invalid_time`. | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Vitest: too_long, isAvailable=false. | PASS | Supplied Google Sheets screenshot: FALSE, `too_long`. | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Vitest: past_time, isAvailable=false. | PASS | Supplied Google Sheets screenshot: FALSE, `past_time`. | PASS |
| T7 | 13:00, 60 min (ends at B2 start) | Available · `available` | Vitest: available, isAvailable=true. | PASS | Supplied Google Sheets screenshot: TRUE, `available`. | PASS |
| T8 | Run T1-T7; inspect bookings | unchanged · `unchanged` | Vitest confirmed BOOKINGS still equals B1 10:00-11:00 and B2 14:00-15:00 after the seven checks. | PASS | Supplied Google Sheets screenshot shows `unchanged` and the original B1/B2 intervals. | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not recorded when performed | Not recorded when performed |
| Implementation | Not recorded when performed | Not recorded when performed |
| Debugging | Not recorded when performed | Not recorded when performed |
| Testing | Not recorded when performed | Not recorded when performed |

The timer was not started at the beginning of the work. I have not reconstructed minute totals after the fact.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 decision-function tests | 8/8 shown in the supplied Google Sheets screenshot |
| Unresolved defects (a number) | 0 found by the contract tests | 0 observed in T1-T8; other behavior was not assessed |

These are confirmed behavior defects only. The code tests found none in the tested cases. The supplied screenshot shows no wrong result in T1-T8; it does not establish behavior outside those cases.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Review the Git diff and run Vitest/build. | Inspect sheet cells and visible formula results; formula-level review is limited to the supplied screenshot. |
| How it is exported | Source files and lockfile are in the repository. | A source XLSX template is committed; the live Google Sheet has not been exported. |
| How it is version-controlled | Git commits on branch `week-12`. | The source template is in Git; Google Sheets revision history was not inspected. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Vitest previously reported 44 tests passed; `npm run build` succeeded after the responsive CSS correction. | measured |
| The supplied Google Sheets screenshot displays expected results for T1–T8. | measured |
| Baseline and code screenshots were captured from the baseline commit and the current app at 1440px and 400px viewport widths. | measured |
| The code build is easier to review through Git diffs and unit tests; the live Sheet sharing and revision history still need checking. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Reviewed `validation.ts` and `App.tsx`: malformed times and nonpositive/noninteger durations are rejected; React renders fixed messages as text. Hostile input was not tried. | ok | n/a | Code inspection; the Sheets screenshot verifies only T1-T8 outputs. |
| Permissions and public sharing | Code app is only run on localhost; no authentication or sharing feature is configured. | ok | n/a | Google Sheet link was supplied, but its access scope was not checked. |
| Secrets | Searched app source for common key patterns; no matches, `.env` absent. | ok | n/a | The screenshot shows fictional booking data; the full Drive account was not audited. |
| Connector access | No external connector or data source in the code app. | n/a | n/a | No connectors are needed for the visible spreadsheet tests. |
| Dependency and platform updates (SCA) | Ran `npm audit`; it reported 6 vulnerabilities: 3 moderate, 1 high and 2 critical, in development dependencies. | issue | n/a | `npm audit` output; Google Sheets dependency details were not reviewed. |
| Safe manual runtime checks (DAST) | Did not type `abc`, `-5` or the XSS string into either build. | n/a | n/a | Screenshot covers contract cases only; hostile-input checks were not performed. |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 at decision-function level | 8/8 displayed in Google Sheets | Vitest output and supplied screenshot `evidence/lowcode-sheets.png`. |
| Build and repair time | Not recorded | Not recorded | The original phases were not timed; no totals asserted. |
| Customization | TypeScript source can be directly changed | Table inputs and formulas can be edited in Sheets | Code diff and screenshot; formula editability was not separately demonstrated. |
| Security controls | Static checks found no HTML injection sink; npm audit has six advisories; runtime DAST not run. | Sharing scope and platform controls not reviewed | `npm audit` output; Google Sheet screenshot does not show access settings. |
| Versioning / portability | Git source and lockfile committed | Google Sheet link supplied; revision history and export not checked | Source XLSX is in Git; live Sheet history was not inspected. |
| Ongoing cost | No subscription for local code work | Student reports a free personal Google account; plan not independently verified | Student report; no paid plan or subscription was purchased by Codex. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

This prompt was used in this Codex conversation for the comparison below; it was not sent to a separate model.

The answer, unedited:

```text
The code-based tests pass all eight contract cases at the decision-function level, and the production build completed. The supplied Google Sheets screenshot displays the expected results for T1-T8, so both builds have visible evidence for the common cases. The timer was not started, so I cannot compare build speed. Git contains the code and the XLSX source template; I did not inspect the live Sheet's revision history or download an export. Code inspection found React text rendering and no identified HTML injection sink, but manual hostile-input checks were not run. `npm audit` found six dependency vulnerabilities (3 moderate, 1 high, 2 critical). The Sheet's sharing settings were not checked, so I cannot compare security controls fully. Next I would inspect those settings and try hostile input in both builds.
```

This is the assistant's evidence-based response for the supplied partial evidence, not an external model transcript.

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Code T1-T8 are all green at the decision-function level. | Ran `npm test`; `src/contract.test.ts` passed all T1-T8 assertions. | confirmed |
| Google Sheets displays the expected reason codes for T1-T7 and `unchanged` for T8. | Checked the screenshot supplied by the student at `evidence/lowcode-sheets.png`. | confirmed |
| The Google Sheet has safe public-sharing permissions. | The screenshot does not show sharing settings; I did not open or inspect them. | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

I recommend the code-based implementation for this project because its decision logic is separated in source files, all eight contract cases pass in Vitest, and Git shows the changes for review. Google Sheets also displays the expected T1-T8 results, so it is a working alternative for this fixed table. I did not time either build. The code side has six npm advisories and no hostile-input run. I also did not inspect Google Sheets sharing settings or revision history. The evidence supports the functional comparison, but not a speed or security winner.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L7 | The original work phases were not timed; I will not invent or reconstruct the minutes. |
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
