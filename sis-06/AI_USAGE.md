# AI Usage Disclosure — SIS #06

AI use was integral to this work. Codex/ChatGPT (model GPT-6) helped inspect the project, write and revise code and tests, build spreadsheet formulas, prepare report text, and check the submission. I remain responsible for reviewing and defending every change. The exact review prompt and answer are in report §6.1; the usage summaries are in §11.

| Tool | Exact model / plan | Used for | Files or external artifact changed |
| --- | --- | --- | --- |
| ChatGPT in Codex desktop | GPT-6; plan not displayed | Requirements mapping, TypeScript fixes, test cases, read-only baseline review, spreadsheet formula design, report/checker preparation | `sis-06/code/src/booking.ts`, `validation.ts`, `sis06.test.ts`, `code/README.md`, `report.md`, `AI_USAGE.md`, `submission.yml`, `lowcode/sis06-results.csv`, evidence screenshots; added a `SIS 06` tab to the user-approved Google Sheet |

**Low-code platform built-in AI:** Not used.

**The code review ran in a mode where the assistant could not modify files, and `git status` showed no change afterwards:** No isolated read-only mode was available. The prompt prohibited edits, the assistant only inspected the committed baseline during that review, and `git status --short sis-06/code` was empty before and after.

**Every finding in `report.md` §6.2 was labelled after opening code or running a case:** Yes; the two confirmed defects were reproduced with T3 and T8, and the unsupported claims were checked against source/tests.

**The eight required test cases were written before either version was built:** Yes. T1–T8 are in the earlier commit `e5514b6`; supplemental T9 was added later to cover the blocked-room criterion explicitly.

**No simulated or mocked result is counted as PASS:** Yes. Code outcomes come from Vitest/UI runs; low-code outcomes come from Google Sheets formulas and the CSV export.

**Only the student's own application and Google Sheet were tested:** Yes. No campus or third-party system was scanned.

**The acceptance criteria, labels, verdicts, threat model, selection, decision and reflection are the student's own judgement:** The assistant drafted several report sections and the recommendation. The student must review/accept or rewrite that judgement. Section 10 is intentionally blank for the student to write without AI.

**All results are from real runs:** Yes. Result descriptions are concise summaries of the actual Vitest, build, npm audit, browser and spreadsheet outputs; the full raw logs were not copied in every case.

**No real credentials, payment details or real student records are in `sis-06/`:** Yes. The app and bookings use fictional room data. The report contains the student's declared name and student ID as required by the template.

**Anything accepted from AI without fully understanding it:** The student should name any remaining item here after reviewing the TypeScript precedence change and Google Sheets formulas.

Student name on file: Yelemes Meyirzhan  
Student review/signature: required before submission  
Date: 2026-12-11
