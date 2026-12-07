# AI Usage Disclosure — Week 12

AI use was expected for this assignment. ChatGPT in Codex desktop (GPT-6/Codex) inspected the provided project and assignment, implemented the code-based contract, updated tests and documentation, and summarized real test/build outputs. After the student chose Google Sheets, ChatGPT generated an importable XLSX formula-table template and documented its formulas. The student imported it into Google Sheets and supplied the live link and screenshot. Codex used that screenshot to update observed results; it did not inspect the Sheet's formula bar, sharing settings or revision history. For E1–E2, Codex restored the baseline app from commit `49a39fd`, ran the baseline and current app in Chrome, captured the three screenshots, noticed mobile overflow, and made a small CSS correction. The student still needs to complete the personal reflection in `lab-report.md` §10 and review the submitted changes.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT in Codex desktop | GPT-6 (Codex) | Code build assistance, tests, report/checklist and comparison analysis; created an XLSX formula-table template for Google Sheets import; restored the baseline for E1, captured E1–E2 screenshots, and corrected a narrow-screen overflow found during capture. | `app/src/App.tsx`, `app/src/booking.ts`, `app/src/booking.test.ts` (restored unchanged from baseline), `app/src/contract.test.ts`, `app/src/index.css`, `app/src/validation.ts`, `lab-report.md`, `AI_USAGE.md`, `submission.yml`, `lowcode/README.md`, `lowcode/google-sheets-availability-template.xlsx`, `evidence/baseline.png`, `evidence/code-desktop.png`, `evidence/code-narrow.png`, `evidence/lowcode-sheets.png` (student-supplied) |
| Google Sheets built-in AI | Not used | The student imported the spreadsheet; no builder AI was used. | Live Google Sheet linked from `lowcode/README.md` |
| ChatGPT in Codex desktop | GPT-6 (Codex) | Compared the code test output with the student-supplied Google Sheets screenshot using the deck's comparison prompt. | `lab-report.md`, `AI_USAGE.md`, `submission.yml` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no; the student still needs to review the diffs.

**The contract and T1–T8's expected results were committed before either build:** yes; commit `48e95b7` precedes the code build commit.

**No booking rule was changed to make one build pass:** yes; the code follows the fixed rule order and interval predicate.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes; code verdicts are from Vitest and low-code verdicts match the student-supplied Google Sheets screenshot.

**I tested only my own builds and my own account in §8:** yes; no third-party build or account was tested.

**I labelled every claim in §9.3 after checking it myself:** no; Codex checked the supplied screenshot, while the student still needs to review the claims.

**I used another assistant as well:** no.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** no; test and audit output excerpts are summarized or formatted rather than verbatim full transcripts.

**Anything I accepted from the AI without fully understanding it:** the compatibility adapter in `app/src/booking.ts`; review its conversion from the Week 11 minute-based explanation tests to the Week 12 start-plus-duration contract before submission.

Signed: Yelemes Meyirzhan  
Date: 2026-12-06
