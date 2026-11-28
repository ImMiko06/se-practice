# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
This disclosure records the actual assistance used. The student remains responsible for checking and explaining the submitted work.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop | GPT-6 (exact build not displayed) | Feature implementation, tests, report drafting and code inspection in this session. | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/explain.test.ts`, `app/src/App.tsx`, `app/src/index.css`, `lab-report.md`, `AI_USAGE.md`, `.gitignore` |
| Separate fresh-chat prompt trials | Not run | Three-prompt comparison required in Task 4 was not performed. | None |
| Separate read-only reviewer | Not used | Current Codex session inspected code but had workspace write access; no independent read-only review is claimed. | None during review pass |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no — the assistant made the code changes; student review/understanding still needs confirmation.

**No API key, token or provider call is anywhere in `app/src/`:** yes, checked in the source; the implementation uses a mock adapter.

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no change afterwards:** no — workspace write access was available, although no files were changed during the review pass.

**I labelled every finding in §7.3 after verifying it myself:** no — this document is an AI-assisted draft and the student must personally inspect and confirm every finding before submission.

**I used another assistant as well:** no.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** no — final test output is a real run, but section 6.2 is explicitly not a pasted transcript and the diffs in §8 are summaries, not raw `git diff` output.

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the assistant:** student confirmation required.

**Anything accepted from AI without fully understanding it:** `explain.ts`, especially strict output validation and reason/status pair checking, must be reviewed and understood by the student.

Signed: Yelemes Meyirzhan (draft disclosure)
Date: 2026-11-29
