# AI Usage Disclosure — SIS #05

AI use was required by this assignment. ChatGPT in Codex desktop (GPT-6/Codex) assisted with risk review, code and test changes, documentation, and parts of this report. The reflection in `report.md` §10 is the student's own writing.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT in Codex desktop | GPT-6 (Codex) | Candidate risk review, report drafting, regression-test and code changes, AGENTS/README improvements. | `project/src/explain.test.ts`, `project/src/explain.ts`, `project/src/App.tsx`, `project/AGENTS.md`, `project/README.md`, `project/.gitignore`, `report.md`, `AI_USAGE.md` |

**Was the risk review technically enforced as read-only?** No. The prompt instructed the assistant not to edit, and no project files were changed during that review step, but the environment did not enforce read-only permissions.

**Did I personally verify every finding in §5.2?** No. I checked the UI handlers, searched for the unused helper, and ran the dependency audit. The assistant also inspected the project and helped document candidate findings; the report separates observed evidence from limitations.

**Did I review every project diff before accepting the changes?** Yes. I reviewed the diffs before accepting them, as described in my reflection.

**How was `AGENTS.md` provided?** I supplied relevant content in the conversation context; automatic discovery was not verified.

**Are the findings, scores, decisions, and reflection entirely my own work?** No. The assistant proposed candidate risks and helped draft report sections. I checked evidence and made the final decisions. I wrote the reflection in §10 myself, without asking the assistant to draft it.

**Are the outputs in the report unedited terminal transcripts?** No. Test and build results came from real runs, but the report uses excerpts and formatting edits; that distinction is disclosed.

**Does `sis-05/` contain personal data?** Yes. It includes the student's name and student ID as requested submission information. The app uses fictional room data and contains no credentials.

**What should I be ready to explain?** The fallback input validation in `project/src/explain.ts`, the feedback reset handlers in `project/src/App.tsx`, the regression test, and the risk scores and release decision in `report.md`.

Signed: Yelemes Meyirzhan  
Date: 2026-11-29
