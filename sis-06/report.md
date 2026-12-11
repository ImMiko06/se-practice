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
| AC6 | A blocked room returns room_blocked; repeated checks do not change B1/B2. | failure | T6 and T7 |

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
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 09:00; 11:30; 60; not blocked | available | pending | NOT RUN | pending builder run | NOT RUN |
| T2 | boundary | 09:00; 11:30; 120; not blocked | available at inclusive max | pending | NOT RUN | pending builder run | NOT RUN |
| T3 | boundary | 09:00; 11:30; 121; not blocked | too_long; message names entered 121, limit 120, next step | pending | NOT RUN | pending builder run | NOT RUN |
| T4 | invalid | 09:00; 11:30; 0; not blocked | invalid_time with feedback | pending | NOT RUN | pending builder run | NOT RUN |
| T5 | invalid | 09:00; 23:00; 60; not blocked | invalid_time because end crosses 24:00 | pending | NOT RUN | pending builder run | NOT RUN |
| T6 | repeated | Submit T1 twice; compare B1/B2 before and after | both available; B1/B2 unchanged | pending | NOT RUN | pending builder run | NOT RUN |
| T7 | error | 09:00; 10:30; 60; not blocked | overlap with B1, clear error message | pending | NOT RUN | pending builder run | NOT RUN |
| T8 | error | 09:00; 23:00; 121; not blocked | too_long despite crossing 24:00; same as T3 guidance | pending | NOT RUN | pending builder run | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
