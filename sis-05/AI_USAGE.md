# AI Usage Disclosure — SIS #05

AI use was required by this assignment. This record names the actual assistant use in this SIS.
AI drafted repository edits and portions of this report; the student must review and understand the
diffs and complete the personal reflection before submitting.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT in Codex desktop | GPT-6 (Codex) | Candidate risk review, report drafting, regression-test and code changes, AGENTS/README improvements. | `sis-05/project/src/explain.test.ts`, `sis-05/project/src/explain.ts`, `sis-05/project/src/App.tsx`, `sis-05/project/AGENTS.md`, `sis-05/project/README.md`, `sis-05/project/.gitignore`, `sis-05/report.md`, `sis-05/AI_USAGE.md` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** no. The review prompt instructed no edits, and no project files were edited
during that review step, but this desktop environment did not enforce a read-only permission mode.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:**
no. The assistant inspected the code and commands; the student should independently confirm these
findings before claiming personal verification.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no. Codex made the
edits in the shared workspace; the student must inspect the commits and understand the diffs before
submission.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
I supplied relevant AGENTS.md content in the conversation context; automatic discovery is not
verified.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no. The assistant proposed and documented the findings, scores and decisions. The
reflection has not been written; it is intentionally left for the student because the brief requires
the student's own words without AI.

**Every output in report.md was pasted from a real run, unedited:** no. The test/build outputs came
from actual terminal runs, but the report contains excerpts and formatting edits; the checker counts
only real-output blocks and this distinction is disclosed.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes. The app
uses fictional room data. The report/declaration contain the student's name and student ID as
requested course-submission information.

**Anything I accepted from the AI without fully understanding it:** The student must review the
changes in `project/src/App.tsx`, `project/src/explain.ts`, `project/src/explain.test.ts`, and the
risk scoring in `report.md` before submission; do not sign as understood until that review is done.

Signed: Yelemes Meyirzhan  
Date: 2026-11-29
