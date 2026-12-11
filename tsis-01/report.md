# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

**Starting point:** 
ew (new project; the main branch has no personal-site application to copy).



> **CP1 draft for student review:** This baseline and privacy plan are proposed from the assignment and repository context. Confirm the public content, facts, and choices before CP2. No personal site content is launched by this checkpoint.

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | To be selected by the student; free tier only |
| Assistant (tool) | Codex (this planning exchange) |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Proposed: semantic HTML, CSS, vanilla JavaScript; no framework |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | Planned: free InfinityFree subdomain; not created or deployed |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Students, classmates, and early-career software teams who want a concise portfolio |
| User goals | Understand the owner's approved background, see verified project summaries, switch language, and find an approved contact route |
| Scope | One responsive portfolio page with About, selected work, skills/interests only when verified, language switching, privacy note, and an optional professional profile link |
| Constraints | Three complete languages; static site suitable for free hosting; no purchases; no student ID, address, phone, grades, documents, secrets, or unapproved third-party content |
| Risks | Unverified biography, incomplete translations, mobile layout defects, public data overexposure, insecure hosting account, inaccessible controls |
| Exclusions | Login, collection of visitor data, contact form backend, analytics, paid services, and claims not confirmed by the student |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The page shall present an About section containing only facts the student confirms for publication. |
| FR-02 | The page shall provide navigation links to each visible section. |
| FR-03 | The visitor shall be able to select Kazakh, Russian, or English. |
| FR-04 | Changing language shall keep the visitor at the equivalent current section. |
| FR-05 | The page shall show project cards only for projects and descriptions verified by the student. |
| FR-06 | The page shall provide a skills or interests section only with student-confirmed items. |
| FR-07 | The page shall show a professional contact/profile link only after the student approves the destination. |
| FR-08 | The page shall explain what personal details are intentionally not published. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility, privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At viewport widths 360 px, 768 px, and 1440 px, content shall remain readable with no horizontal page overflow. |
| NFR-02 | Usability | The language control and primary navigation shall be visible and usable by keyboard and pointer on every viewport. |
| NFR-03 | Accessibility | All meaningful images shall have descriptive alt text; controls shall have accessible names and visible focus. |
| NFR-04 | Privacy | Source and deployed content shall contain no student ID, phone, address, grades, documents, or unapproved third-party data. |
| NFR-05 | Security | The deployed page shall use HTTPS; no secrets, visitor tracking, or unnecessary form data shall be present. |
| NFR-06 | Performance / maintainability | The static release shall have no runtime framework requirement and translations shall be maintained in one structured locale source per language. |
| NFR-07 | Maintainability | Shared layout and interaction code shall not be duplicated across language versions; changes shall be testable from documented commands. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to understand who owns the portfolio so that I can judge whether it is relevant. |
| US-02 | As a Kazakh-speaking visitor, I want a Kazakh version so that I can read the same information in Kazakh. |
| US-03 | As a Russian-speaking visitor, I want a Russian version so that I can read the same information in Russian. |
| US-04 | As an English-speaking visitor, I want an English version so that I can read the same information in English. |
| US-05 | As a mobile visitor, I want the page to fit my screen so that I can use it without sideways scrolling. |
| US-06 | As a privacy-conscious visitor, I want a clear privacy note and safe contact route so that I know what information is shared. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The page has loaded in any supported language | The visitor opens About | Only student-verified public facts are shown |
| AC-02 | US-02 | The page is open in another language | The visitor selects Қазақша | The same section is shown with Kazakh text and `lang=kk` |
| AC-03 | US-03 | The page is open in another language | The visitor selects Русский | The same section is shown with Russian text and `lang=ru` |
| AC-04 | US-04 | The page is open in another language | The visitor selects English | The same section is shown with English text and `lang=en` |
| AC-05 | US-05 | The page is viewed at a 360 px viewport | The visitor reads and navigates the page | No horizontal page overflow occurs and controls remain operable |
| AC-06 | US-06 | The visitor opens the privacy/contact section | The visitor follows the displayed contact route | The privacy note is visible and any link opens only the approved professional destination |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Confirm public facts and privacy choices | FR-01, FR-05–FR-08; AC-01, AC-06 | must | 1 | awaiting student review |
| Freeze requirements and multilingual content inventory | FR-01–FR-08; AC-01–AC-06 | must | 1 | draft for review |
| Create sitemap, responsive wireframes, and diagrams | NFR-01–NFR-03 | must | 1 | not started |
| Build the static three-language portfolio | FR-01–FR-08 | must | 2 | not started |
| Run test suite and accessibility/security checks | NFR-01–NFR-07 | must | 2 | not started |
| Deploy to free HTTPS host and verify release | NFR-04–NFR-05 | should | 2 | not started |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked* is optional.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | ae0330d | Public-content preferences requested | Draft requirements and privacy inventory started; student review required |
| CP2 Design | 2026-12-11 | 55b89a0 | — | Draft sitemap, wireframes and Mermaid diagrams; proposed decisions require student approval |
| CP3 Prototype | pending | pending | — | Not started |
| CP4 Quality | pending | pending | — | Not started |
| CP5 Launch | pending | pending | — | Not started |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| About text | pending | pending | pending | Student is owner; facts not yet supplied/approved | No publication until student confirms wording |
| Project summaries | pending | pending | pending | Student is owner; projects and claims not yet selected | No publication until verified |
| Skills/interests | pending | pending | pending | Student is owner; details not yet supplied | No publication until student confirms |
| Privacy statement | planned | planned | planned | Written for this site; owner is student | Original text; review before release |
| Icons/photographs | n/a | n/a | n/a | None selected for CP1 | None used; third-party images require permission/licence review |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Student ID | private | Course handout explicitly forbids publishing it; keep only in submission metadata |
| Home address | omitted | Not needed for a portfolio and creates personal safety risk |
| Phone number | omitted | Unnecessary exposure; prefer an approved professional link |
| Grades and documents | omitted | Not needed for portfolio and prohibited by the brief |
| Name, education, and project history | private pending approval | Publish only specific facts the student verifies and explicitly approves |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Identifying or sensitive details could be exposed publicly | Exclude prohibited data; hold biography for student approval; review source and URL before launch |
| Copyright | An image, icon, font, or project description could be reused without permission | Prefer original text and CSS; record each asset source and licence; do not use other people's photos without permission |
| False claims | Generated biography could state an unearned skill, award, or project | Include no achievement or project claim until checked against student-provided evidence |
| Bias in generated text | Wording could stereotype or misrepresent the student | Review all generated biography and translations; remove unsupported assumptions |
| Account security | Hosting account access could be exposed or misused | Keep passwords and tokens out of Git; enable account protections; use HTTPS and the host's official file manager |

### 3.4 Contact method

No contact detail is approved yet. Proposed option: link to the student's GitHub profile only after the student confirms it is the preferred public contact route; otherwise omit contact links. No phone, home address, or private email will be added.

---
## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home / Portfolio
├── About (approved short biography and education)
├── Selected work (verified project cards)
└── Contact and privacy note (approved professional link only)
Language switch: kk / ru / en, available on the page header
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `wireframe-desktop.svg` |
| Mobile | `wireframe-mobile.svg` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `language-switch-sequence.mmd` |
| Structure | component | `portfolio-components.mmd` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Single static page with header/navigation, About, selected work, contact/privacy footer; locale dictionaries are separated from markup. |
| Navigation | In-page anchors with a mobile menu that can be used by keyboard and pointer. |
| Language switching | One selector swaps locale strings, document `lang`, and metadata while retaining the current section. |
| Storage | Static files only; no visitor data, cookies, database, analytics, or form submissions. Language preference may use localStorage only if implemented and tested; otherwise it remains in memory. |

### 4.4 Design decisions

These are assistant-proposed choices and must be reviewed by the student before CP2 is accepted.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One static page with section anchors | Separate HTML page per section | Simpler free static hosting and same-section language switching; page may become long |
| 2 | Locale dictionaries plus a language selector | Duplicate page markup per language | Avoids duplicated layout; requires careful translation-key completeness |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | Proposed original HTML, CSS and JS only | No third-party component planned |

---
## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->





