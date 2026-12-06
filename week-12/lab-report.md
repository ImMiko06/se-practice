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
| Low-code builder | Not selected or built yet |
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
Command: `npm test` (from `week-12/app/`), run before changing the application.

```text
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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Not run: not implemented yet. | NOT RUN | Not run: no low-code build. | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Not run: not implemented yet. | NOT RUN | Not run: no low-code build. | NOT RUN |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | Not run: not implemented yet. | NOT RUN | Not run: no low-code build. | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Not run: not implemented yet. | NOT RUN | Not run: no low-code build. | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | Not run: not implemented yet. | NOT RUN | Not run: no low-code build. | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | Not run: not implemented yet. | NOT RUN | Not run: no low-code build. | NOT RUN |
| T7 | 13:00, 60 min (ends at B2 start) | Available · `available` | Not run: not implemented yet. | NOT RUN | Not run: no low-code build. | NOT RUN |
| T8 | Run T1-T7; inspect bookings | unchanged · `unchanged` | Not run: not implemented yet. | NOT RUN | Not run: no low-code build. | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
