# AI Usage Disclosure — Week 12

AI use was expected for this assignment. ChatGPT in Codex desktop (GPT-6/Codex) inspected the provided project and assignment, implemented the code-based contract, updated tests and documentation, and summarized real test/build outputs. After the student chose Google Sheets, ChatGPT also generated an importable XLSX formula-table template and documented its formulas. The file has not been imported into or tested in Google Sheets, and the student still needs to verify the target builder, complete the personal reflection in `lab-report.md` §10, and review the submitted changes.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT in Codex desktop | GPT-6 (Codex) | Code build assistance, tests, report/checklist and comparison analysis; created an XLSX formula-table template for later Google Sheets import. | `app/src/App.tsx`, `app/src/booking.ts`, `app/src/booking.test.ts` (restored unchanged from baseline), `app/src/contract.test.ts`, `app/src/index.css`, `app/src/validation.ts`, `lab-report.md`, `AI_USAGE.md`, `submission.yml`, `lowcode/README.md`, `lowcode/google-sheets-availability-template.xlsx` |
| Low-code builder assistant | Not used | Google Sheets was selected but not configured; no builder AI was used. | None |
| ChatGPT in Codex desktop | GPT-6 (Codex) | Comparison of available evidence using the deck's comparison prompt; no low-code evidence was available. | No project files from the comparison step |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no; the student still needs to review the diffs.

**The contract and T1–T8's expected results were committed before either build:** yes; commit `48e95b7` precedes the code build commit.

**No booking rule was changed to make one build pass:** yes; the code follows the fixed rule order and interval predicate.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes; the code verdicts are from Vitest and all low-code cases are NOT RUN.

**I tested only my own builds and my own account in §8:** yes; no third-party build or account was tested.

**I labelled every claim in §9.3 after checking it myself:** no; the assistant performed the checks and the student must verify them.

**I used another assistant as well:** no.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** no; test and audit output excerpts are summarized or formatted rather than verbatim full transcripts.

**Anything I accepted from the AI without fully understanding it:** the compatibility adapter in `app/src/booking.ts`; review its conversion from the Week 11 minute-based explanation tests to the Week 12 start-plus-duration contract before submission.

Signed: Yelemes Meyirzhan  
Date: 2026-12-06
