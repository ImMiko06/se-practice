# SIS #06 — Report

**Name:** Yelemes Meyirzhan
**Group:** Monday 16:00–19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Smart Campus Room Availability Checker — checks fictional Room A-101 requests against fixed bookings. |
| The feature (one line) | Decide availability for one start time and duration, return a reason and message, and preserve bookings. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | `cf2a0b6` (Week 12 app copied unchanged). |
| Code-based stack (language, framework) | TypeScript, React, Vite, Vitest. |
| Low-code platform and plan | Google Sheets, free personal account; use of the earlier sheet approved by student. |
| Assistant (tool) | ChatGPT in Codex desktop. |
| Exact model (with its version, or `not displayed`) | GPT-6. |
| Environment (OS, browser, editor, runtime versions) | Windows 11, Microsoft Edge, VS Code, Node v24.13.1, Python 3.13.0. |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The user is a student choosing a study room for a short, fictional booking. Before submitting a request, they need a clear answer about whether Room A-101 can be used for a proposed start time and duration. The feature checks a same-day request against the room's fixed fictional bookings B1 (10:00–11:00) and B2 (14:00–15:00). It accepts the current time, the requested start, a whole-minute duration, and whether the room is blocked. It returns an availability decision, a stable reason code, and a readable message. The two versions will use the same inputs, rules, sample bookings, and expected outputs.

The scope is one room and one deterministic decision. It includes future-time validation, positive integer duration, a 120-minute maximum, a same-day end no later than 24:00, blocked-room handling, interval overlap, and the adjacent interval that ends exactly when B2 begins. Requests above 120 minutes should be reported as too long even when that duration would also cross midnight; ordinary durations that cross midnight are invalid. Repeating a check must leave B1 and B2 unchanged. The code side uses the existing React/TypeScript app, while the low-code side will reproduce the same contract in Google Sheets using the existing free sheet. The feature does not create accounts, persist new bookings, send data to a server, process real student records, or integrate with campus room systems. All room and booking data are fictional. The application does not promise that an actual room is available.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A future, valid request with no block or overlap returns available and a clear message. | normal | T1 |
| AC2 | A free request for exactly 120 minutes is accepted; 120 is the inclusive maximum. | boundary | T2 |
| AC3 | Any whole duration above 120 returns too_long, names the entered duration and limit, and gives a next step before same-day-end validation. | boundary | T3 and T8 |
| AC4 | A request that overlaps B1 returns overlap; a request touching an interval boundary is allowed. | failure | T7 |
| AC5 | Malformed time, zero duration, or a valid-length request crossing 24:00 returns invalid_time with useful feedback. | invalid input | T4, T5 |
| AC6 | A blocked room returns room_blocked; repeated checks do not change B1/B2. | failure | T6 and T9 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | start and now: HH:MM same-day 00:00–23:59; durationMinutes: positive integer; roomBlocked: boolean; fixed Room A-101 bookings B1 10:00–11:00 and B2 14:00–15:00. |
| Outputs | isAvailable boolean, reasonCode in invalid_time, past_time, too_long, room_blocked, overlap, available, and a text message. |
| Rules | Validate time and positive whole duration; reject starts at/before now; durations >120 are too_long; ordinary requests ending after 24:00 are invalid_time; blocked room is unavailable; half-open intervals overlap iff start < booking.end and end > booking.start. No booking is added. |
| Error feedback | Each rejection has a stable reason code and an actionable message; too-long feedback includes the entered duration, 120-minute limit and a corrective next step. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | now=09:00, start=11:30, duration=60, blocked=false | available; Room A-101 available. |
| 2 | now=09:00, start=11:30, duration=120, blocked=false | available; exact limit accepted. |
| 3 | now=09:00, start=11:30, duration=121, blocked=false | too_long; names 121 and 120 and advises a next step. |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `src/validation.ts` | Parses HH:MM and checks that duration is a positive whole number. |
| Core logic | `src/booking.ts` | Applies reason precedence, maximum duration, same-day end, block and half-open overlap rules. |
| User-facing output | `src/App.tsx` | React form collects inputs and displays a text result plus fixed bookings. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
npm ci
npm test
npm run build
npm run dev
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-demo.jpg` shows the local Vite app with the valid 11:30–12:30 request and unchanged B1/B2. `evidence/code-121-feedback.jpg` shows the real UI rejecting 121 minutes with the entered duration, limit and next step. Both were captured from the running local app.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | I asked Codex to help complete SIS 06 from the supplied contract and existing Week 12 app. | It informed the requirements, implementation, tests and disclosure; I checked the results against the handout and actual runs. |
| 2 | decision | I kept the fictional A-101 feature and added T9 for the blocked-room rule. | T1–T8 were committed before either build; T9 was added later to cover AC6 explicitly. |
| 3 | edit | I corrected the Google Sheets formulas to use semicolon argument separators. | The first formula entry showed `#ERROR!`; after the locale correction all visible reason codes and outputs recalculated. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets — user-provided Smart Campus spreadsheet, new `SIS 06` tab. |
| Plan (`free` and its name) | Free Google account. |
| Built-in AI used? (`no` / `yes`: what it generated) | No. |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `sis06-results.csv` — exported calculated values; formulas remain in the live sheet. |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Columns C–F: current time, request start, integer duration and blocked flag; each test row uses the same values as §5. |
| Rules | Reason formula applies invalid duration, past start, >120 minutes, end-after-24:00, blocked room, then overlap, in that order. |
| Outputs | Column G returns a boolean; H gives the stable reason code; I gives readable feedback. |
| Sample data | Fixed source B1 10:00–11:00 and B2 14:00–15:00 is shown in column J and is not changed by formulas. |
| Expressions | Google Sheets IF/OR/AND/TIMEVALUE formulas in H4:I12; formulas use `;` separators for this sheet's locale. The 121-minute message includes the submitted duration, 120-minute limit and corrective step. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Google Sheets uses locale-specific formula argument separators; the first comma-separated formula showed `#ERROR!`. | Re-entered the same rules with semicolon separators and checked all nine displayed outputs. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

The sheet calculates results with real spreadsheet formulas; it is not a typed or mocked test result. A binary export was not downloaded for this run; `lowcode/README.md` links to the configuration. The check uses fixed same-day booking data and does not persist bookings.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 09:00; 11:30; 60; not blocked | available | available; Room A-101 is available for the requested time. | PASS | TRUE / available; Room A-101 is available. | PASS |
| T2 | boundary | 09:00; 11:30; 120; not blocked | available at inclusive max | available; Room A-101 is available for the requested time. | PASS | TRUE / available; Room A-101 is available. | PASS |
| T3 | boundary | 09:00; 11:30; 121; not blocked | too_long; message names entered 121, limit 120, next step | too_long; “The requested 121-minute booking exceeds the 120-minute limit. Choose a shorter duration and try again.” | PASS | FALSE / too_long; same dynamic 121-minute guidance. | PASS |
| T4 | invalid | 09:00; 11:30; 0; not blocked | invalid_time with feedback | invalid_time; asks for valid time and positive whole-minute duration ending by 24:00. | PASS | FALSE / invalid_time; asks for valid time and positive whole-minute duration ending by 24:00. | PASS |
| T5 | invalid | 09:00; 23:30; 60; not blocked | invalid_time because end crosses 24:00 | invalid_time; same-day end validation message. | PASS | FALSE / invalid_time; same-day end validation message. | PASS |
| T6 | repeated | Submit T1 twice; compare B1/B2 before and after | both available; B1/B2 unchanged | T1 and T6 both available; repeated checks leave frozen BOOKINGS B1/B2 unchanged. | PASS | T1 and T6 formulas both return TRUE; fixed booking source still lists B1 and B2. | PASS |
| T7 | error | 09:00; 10:30; 60; not blocked | overlap with B1, clear error message | overlap; “The requested time overlaps an existing booking.” | PASS | FALSE / overlap; “The request overlaps an existing booking.” | PASS |
| T8 | error | 09:00; 23:00; 121; not blocked | too_long despite crossing 24:00; same as T3 guidance | too_long; dynamic 121-minute guidance, before same-day end rejection. | PASS | FALSE / too_long; dynamic 121-minute guidance. | PASS |
| T9 | error | 09:00; 11:30; 60; blocked | room_blocked; unavailable | room_blocked; “Room A-101 is blocked.” | PASS | FALSE / room_blocked; “Room A-101 is blocked.” | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

Read-only review of the unchanged code snapshot at commit `e5514b6`; I ran it after fixing two cases, then checked its baseline claims against that committed snapshot and the tests. No source file changed during the review; `git status --short sis-06/code` was empty before and after it.

What you sent, exactly:

```text
Review only the baseline code at commit e5514b6: code/src/validation.ts, booking.ts, App.tsx and existing tests. This is read-only. Do not edit files or run commands. Review correctness, security, maintainability, testing and failure handling. Return five candidate claims with file locations and observable impact. Do not suggest or apply fixes.
```

The answer, pasted unedited:

```text
1. Correctness: the too_long response is generic. booking.ts has a fixed “at most 120 minutes” message, so a 121-minute request does not say what duration was entered or how to correct it.
2. Correctness: validation.ts checks whether start + duration ends by 24:00 before booking.ts checks whether duration exceeds 120. A 121-minute request near midnight can therefore receive invalid_time instead of the contract's too_long reason.
3. Candidate claim: exactly 120 minutes may be rejected. I cannot confirm this from the condition: booking.ts rejects only durationMinutes > 120, so 120 appears accepted if the interval is otherwise free.
4. Candidate claim: checkAvailability mutates BOOKINGS. The implementation reads bookings with .some and has no write to the array; this claim is not supported by the reviewed files.
5. Candidate claim: user-facing messages are inserted as raw HTML. App.tsx renders result.message as a React text child, and no raw HTML insertion is visible. This claim is not supported by the reviewed code.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | too_long omitted entered value and correction step | failure handling | Baseline `code/src/booking.ts`; T3 against baseline | confirmed | T3 failed because baseline `code/src/booking.ts` returned only “A booking can last at most 120 minutes”; assertions for 121 and next step failed. Fixed in `6802369`. |
| 2 | day-end validation masked too_long near midnight | correctness | Baseline `code/src/validation.ts` and `code/src/booking.ts`; T8 against baseline | confirmed | T8 failed: baseline `code/src/booking.ts` returned `invalid_time`, not `too_long`; fixed in `85b5cce`. |
| 3 | exactly 120 minutes is rejected | testing | Checked strict `durationMinutes > 120`; ran T2 | unsupported | T2 is available in both implementations. |
| 4 | availability checking mutates fixed bookings | maintainability | Read `checkAvailability`; repeated T6 and compared `BOOKINGS` | unsupported | Function only calls `.some`; T6 confirms B1/B2 unchanged. |
| 5 | dynamic feedback is inserted as raw HTML (XSS) | security | Searched `innerHTML`, `outerHTML`, `eval`, `dangerouslySetInnerHTML`; inspected JSX | unsupported | No raw HTML sink found; React renders `{result.message}` as text. |

### 6.3 The first fix

**Finding:** #1.

**What I changed, and why:**

I replaced the static feedback with text that includes the requested duration, the 120-minute limit and a next step.

The diff (`git diff`), or `not feasible` and why:

```text
@@ booking.ts
- too_long: 'A booking can last at most 120 minutes.'
+ too_long: 'The requested booking exceeds the 120-minute limit.'
@@ checkAvailability
- if (input.durationMinutes > 120) return { ..., message: messages.too_long };
+ if (input.durationMinutes > 120) return { ..., message: `The requested ${input.durationMinutes}-minute booking exceeds the 120-minute limit. Choose a shorter duration and try again.` };
```

The re-test (the real output, or the T-cases run again and their results):

```text
After the first fix, T3 passed and T8 still failed as expected. Final `npm test`: 4 files and 53 tests passed; `npm run build` succeeded. `evidence/code-121-feedback.jpg` is a real UI capture of the corrected response.
```

### 6.4 The second fix

**Finding:** #2.

**What I changed, and why:**

I moved day-end validation out of generic input validation and placed it after the >120 check. This keeps ordinary requests past 24:00 invalid while returning too_long first for over-limit requests.

The diff (`git diff`), or `not feasible` and why:

```text
@@ validation.ts
- return start + input.durationMinutes <= 24 * 60;
+ return true; // after valid times and positive whole duration are checked
@@ booking.ts
+ if (start + input.durationMinutes > 24 * 60) return invalid_time; // after the >120 check
```

The re-test (the real output, or the T-cases run again and their results):

```text
After the precedence fix, `npm test -- --run src/sis06.test.ts` reported 8 passed (8). After adding T9, the full suite reported 4 files and 53 tests passed. T5 is still invalid_time; T8 is too_long.
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional room availability result, fixed B1/B2 schedule, source code and the Google Sheet formulas. |
| Trust boundaries | User-entered times and duration enter local React validation; the signed-in Google account hosts a separate spreadsheet; no campus system is connected. |
| Attack surfaces | Time/number/checkbox inputs, rendered feedback, package dependencies, and spreadsheet access/sharing. |
| Likely misuse | A user could misread a local example as a real reservation, enter invalid values, or expose the spreadsheet through overly broad sharing. No bookings are actually reserved. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Read `validation.ts`, `booking.ts`, `App.tsx`; ran zero, over-limit and day-end cases. | ok | Positive whole duration, parsed HH:MM, boolean checkbox, stable error codes; browser UI displays the 121-minute feedback. |
| Injection or XSS | Searched own source for `innerHTML`, `outerHTML`, `eval`, `dangerouslySetInnerHTML`; inspected React text binding. | ok | No unsafe sink found; `result.message` is a text child. Did not send a script payload to a service. |
| Permissions | Inspected local app and Google Sheet access UI. | issue | Local app uses no account permissions. Sheet is in the student's Google account; share state was not independently verified, so link access should be checked before grading. |
| Public sharing | Looked at the sheet's share/access control without changing it. | issue | The UI showed access controls but did not expose an unambiguous audience setting in the captured view; I cannot claim it is private or public. |
| Secrets | Searched `sis-06/` for key/token patterns and checked code for network calls. | ok | No secrets or network call in app source; fictional times and booking IDs only. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static source inspection for unsafe DOM sinks, evaluation and network use. | Searched `sis-06/code/src` for `innerHTML`, `outerHTML`, `eval(`, `dangerouslySetInnerHTML`, `fetch(`; inspected `App.tsx`. | No match found; dynamic result uses React text rendering. |
| DAST | Run the app and supply boundary/hostile values to observe runtime behavior. | Opened own local app; submitted 121 minutes and ran zero-duration/day-end cases in Vitest. | 121 returned `too_long` with actionable message; zero and same-day overflow returned `invalid_time`; no external target tested. No literal script payload was submitted. |
| SCA | Inspect third-party dependency advisories. | `npm audit` and `npm audit --omit=dev` in `code/`. | Full audit: 6 vulnerabilities (3 moderate, 1 high, 2 critical) in development/test tooling; production-only audit: 0. Do not run `npm audit fix --force` because it proposes breaking major upgrades. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

Codex could read and edit repository files, run npm/Vitest/build/audit commands and start the local Vite server; it also interacted with the user's Google Sheet after the user approved its use. The app has no LLM call, so text entered into its form is not sent to a model. If an assistant later reviews a sheet cell or a copied report, that text becomes untrusted prompt content; no credentials were included.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | not timed | not timed |
| Implementation | not timed | not timed |
| Debugging | not timed | not timed |
| Testing | not timed | not timed |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 9/9 | 9/9 | §5 T1–T9; Vitest `sis06.test.ts` passes, and the sheet formulas display the expected booleans/reasons for each row. |
| Customization | Custom logic and React UI changes are possible. | Formula and cell layout are editable; formula localization required semicolons. | `code/src/booking.ts`, `App.tsx`; live `SIS 06` tab. |
| Maintainability | Validation, booking decisions and UI are separate source files; tests and history are in Git. | Nine formulas are in the sheet; CSV exports calculated values while formulas remain online. | `code/src/validation.ts`, `booking.ts`, `App.tsx`; `lowcode/README.md` and `sis06-results.csv`. |
| Security controls | React text rendering; no app network call; full audit flags dev tooling, production-only audit clean. | Spreadsheet account/share permissions govern access; audience was not independently verified. | SAST search and npm audit outputs in §7; sheet access UI. |
| Portability / versioning | Source, lockfile and tests are versioned in the repository. | Live sheet is tied to the Google account; CSV is a static value snapshot. | Git commits and `lowcode/README.md` URL. |
| Cost | Existing Node/React toolchain; no new paid service. | Free Google account. | `package.json`; sheet account plan; no purchase. |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I select the code-based version. It passed all nine shared cases, including the near-midnight precedence check, and its validation, decision logic, interface and tests are versioned separately. The sheet also passed all nine formula cases and is useful as a quick prototype, but the repeated formulas are harder to review as changes and I did not save an export. The code has a remaining development-tool dependency audit issue, so the selection is conditional on updating those tools.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Baseline T3 gave generic duration feedback; baseline T8 chose invalid_time before too_long. |
| Fixes | Dynamic over-limit guidance; defer day-end validation until after the duration cap. |
| Remaining limitations | One fictional room; no booking persistence; manually supplied `now`; the CSV snapshot does not contain formulas; phase timing not recorded. |
| Residual security risks | Six npm audit findings in development/test dependencies; spreadsheet audience still needs verification. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

Ready with conditions. Code T1–T9 all pass, the production build succeeds, and the 121-minute UI response is captured. Before treating this as production-ready, update the vulnerable development/test dependency chain without forcing an unreviewed major upgrade, and verify the Google Sheet's share audience. The app is only a fictional local checker and does not create a reservation.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

<!-- Student: write your own 150–200 word reflection here. This section is intentionally left for you because the handout requires it to be written without an assistant. -->

**Next improvement:**

Update the vulnerable development/test dependencies to patched compatible releases and add runtime validation for non-boolean input at the booking boundary.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 2026-12-11 |
| Exact model | GPT-6 |
| Prompt (summary) | User asked for help completing SIS 06 and supplied the requirements; I asked the assistant to work from the existing Smart Campus app and identical contract. |
| Output I used | Requirement map, T1–T8 pre-build cases, TypeScript fix suggestions, sheet formula outline and disclosure draft. |
| Problems I found in it | Initial T5 proposal used 23:00 + 60 minutes, which ends exactly at 24:00 and is valid. The observed baseline test corrected it to 23:30 + 60. |
| Changes I made | Kept T1–T8 in the pre-build commit; added supplemental T9 for blocked-room behavior; corrected T5; updated spreadsheet formulas to the sheet's semicolon locale. |
| Verification sources | `git log`, baseline and final Vitest runs, browser UI, live Google Sheets results, and the downloaded `lowcode/sis06-results.csv`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT in Codex desktop, 2026-12-11 |
| Exact model | GPT-6 |
| Prompt (summary) | Exact read-only baseline review prompt appears in §6.1; assistant was told not to edit or run commands, and to inspect five named areas. |
| Output I used | Two candidate defects: generic too_long feedback and day-end validation masking too_long; three additional claims for independent checking. |
| Problems I found in it | Review was performed after the fixes, against commit `e5514b6`, not before implementation. This timing is disclosed in §6.1; I checked the old snapshot and test evidence rather than presenting it as a pre-fix review. |
| Changes I made | The two fixes were already committed separately as `6802369` and `85b5cce`; the review itself changed no source file. |
| Verification sources | `git show e5514b6`, `git status --short sis-06/code`, tests T2/T3/T6/T8, and final `npm test`. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L13 | I did not time setup, implementation, debugging and testing separately as they happened. I leave the values unmeasured rather than reconstructing guesses. |
| L16 | The handout requires a 150–200 word reflection written by the student without the assistant. It is blank for the student to write. |
