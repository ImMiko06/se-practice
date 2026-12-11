# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Yelemes Meyirzhan
**Group:** Monday 16:00–19:00 (group code not confirmed)
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

**Starting point:** new (new project; the main branch has no personal-site application to copy).



> **CP1 draft for student review:** This baseline and privacy plan are proposed from the assignment and repository context. Confirm the public content, facts, and choices before CP2. No personal site content is launched by this checkpoint.

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Codex in this workspace; whether this account was on a free plan is not visible to the assistant and needs student confirmation |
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
| Create sitemap, responsive wireframes, and diagrams | NFR-01–NFR-03 | must | 1 | draft created; student review pending |
| Build the static three-language portfolio | FR-01–FR-08 | must | 2 | local prototype and cleanup committed; content review pending |
| Run test suite and accessibility/security checks | NFR-01–NFR-07 | must | 2 | local source checks run; mobile, classmate and hosted checks pending |
| Deploy to free HTTPS host and verify release | NFR-04–NFR-05 | should | 2 | not started; no hosting account or URL |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked* is optional.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | e5d33d2 | Public-content preferences requested | Draft requirements and privacy inventory started; student review required |
| CP2 Design | 2026-12-11 | 55b89a0 | — | Draft sitemap, wireframes and Mermaid diagrams; proposed decisions require student approval |
| CP3 Prototype | 2026-12-11 | 99446b3 | — | First one-file AI output committed unchanged; later cleanup is separate |
| CP4 Quality | 2026-12-11 | 5ff8683 | — | Local code, source checks and draft report committed; student review and external checks remain incomplete |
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
| Name | public | Student explicitly approved public use of their name for this site |
| Education | public, limited | Student approved education details in principle; exact program/major was not supplied and is not claimed |
| Smart Campus coursework | public, limited | Public repository confirms a room-availability coursework project; student should confirm the description and preferred source link |
| Achievements, previous school, hobbies, future plans | omitted | No facts supplied; no claims invented |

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

**First usable output, committed unchanged:** `99446b3` (one-file first draft; follow-up cleanup still required)

Reconstructed prompt for context (not preserved verbatim; it must not be presented as an exact prompt transcript):

```text
Create the first usable output for my unique, one-page personal portfolio in the existing `tsis-01/site/` folder. Use semantic HTML, responsive CSS and vanilla JavaScript with no paid services or external assets. Publish only the approved name Yelemes Meyirzhan, the fact that I study at KBTU, and one coursework project already present in my public se-practice repository: Smart Campus room availability. Do not invent my major, achievements, hobbies, previous school, plans, or contact details. Do not publish student ID, phone, address, grades, documents, secrets, or other people's content. The page must have Kazakh, Russian and English text, accessible language controls that preserve the current section, keyboard-friendly mobile navigation, a privacy note, and original CSS artwork instead of a portrait. Keep the project source link, use no visitor-data collection, and make no claims of deployment or testing. Keep all source in one initial HTML file so this exact first version can be committed unchanged; later cleanup can split the code. Flag all translations as needing owner review.
```

### 5.2 Clean-up of the generated code

The first output is preserved unchanged at `99446b3`. After that checkpoint I inspected the HTML and split layout, translations, and interaction logic into separate files. Searches covered placeholder/credential patterns and the source contains no package dependencies.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | No unused package or unrelated script found; the single-file CSS/JS was separated into maintained assets after the preserved first-output commit. |
| Placeholder text | No Lorem ipsum or fake name; the “more projects” card is an explicit empty state, not a claimed project. Student should confirm whether to keep it. |
| Fabricated claims | No award, major, hobby, school or career claim; KBTU student/coursework descriptions still need the student's final fact check. |
| Exposed secrets | No credentials or student ID found in `site/`; the test suite scans for the known student ID and phone-shaped strings. |
| Unnecessary packages | None: static HTML/CSS/JS, no package manager or runtime dependency. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| About navigation | navigation | Мен туралы | Обо мне | About |
| Work navigation | navigation | Жобалар | Проекты | Selected work |
| Contact navigation | navigation | Байланыс | Контакты | Contact |
| Mobile menu control | button | Мәзір | Меню | Menu |
| Language control name | button | Тілді таңдаңыз | Выберите язык | Choose language |
| Unsupported language message | validation | Таңдалған тіл қолжетімді емес. | Выбранный язык недоступен. | The selected language is not available. |
| Page title metadata | metadata | Yelemes Meyirzhan — Қазақша портфолио | Yelemes Meyirzhan — Портфолио на русском языке | Yelemes Meyirzhan — Student portfolio |
| Page description metadata | metadata | KBTU-де оқу және таңдаулы жобалар туралы | Учёба в KBTU и избранные проекты | Study at KBTU and selected coursework |
| Privacy note | content | Бұл сайтта студенттік ID, телефон, мекенжай, бағалар немесе жеке құжаттар жоқ. | На сайте нет студенческого ID, телефона, домашнего адреса, оценок или личных документов. | This site avoids student IDs, phone numbers, home addresses, grades, and personal documents. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Codex drafted the locale text and a key-parity test passed; the student has not reviewed fluency or meaning yet. |
| How the switch keeps the visitor on the same page | It changes text and `lang` in place without assigning `location`; a local Edge switch kept the `#work` URL. |
| `lang` attribute per language | `kk`, `ru`, `en`; updated from the selected locale. |
| UTF-8 and Kazakh letters checked on the deployed site | Source files decode as UTF-8 and Kazakh/Cyrillic text rendered locally; deployed-site and full alphabet check remain undone. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-01, T-15 | PASS |
| AC-02 | FR-03, FR-04 | T-02, T-05, T-16 | PASS |
| AC-03 | FR-03, FR-04 | T-02, T-05, T-16 | PASS |
| AC-04 | FR-03, FR-04 | T-02, T-05, T-16 | PASS |
| AC-05 | NFR-01 | T-17 | FAIL |
| AC-06 | FR-07, FR-08 | T-19 | FAIL |

### 7.2 Executed tests

The automated script ran 15 tests on the local static site. T-16 was manually observed in Edge and Chrome, for 16 checks with observed results. T-17 to T-19 were not run; their FAIL rows disclose unmet acceptance checks, not successful executions. The checker counts such FAIL rows in its table metric, so its test totals are not the number of actual executions.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Compare in-page anchor targets with element IDs | Every navigation target exists | All targets exist | PASS | Python, local source |
| T-02 | language switching | Check kk/ru/en controls | Three language controls exist | All three exist | PASS | Python, local source |
| T-03 | language switching | Compare dictionary key sets | Same keys in all locales | Sets match | PASS | Python, local source |
| T-04 | language switching | Check localized validation/status elements | Error message exists in all locales | Status region and 3 translations found | PASS | Python, local source |
| T-05 | language switching | Check `lang`, title and description updates | Metadata follows selected language | Update code found | PASS | Python, local source |
| T-06 | language switching | Ensure locale update does not assign a new URL | Page location remains unchanged | No location assignment found | PASS | Python, local source |
| T-07 | responsive layout | Check small-screen media rule and grid | A narrow layout rule exists | 720 px breakpoint and one-column grid found | PASS (source check only) | Python, local source |
| T-08 | accessibility | Check skip link, focus, menu state and controls | Keyboard-related hooks exist | Source hooks found; manual keyboard audit pending | PASS (source check only) | Python, local source |
| T-09 | links | Inspect external repository link attributes | External link is safe to open | `noopener noreferrer` present | PASS | Python, local source |
| T-10 | forms | Check whether any visitor data form exists | No unnecessary data is collected | No form/input/textarea; no backend | PASS | Python, local source |
| T-11 | accessibility | Inspect image markup and CSS illustration label | No unlabeled image | No `<img>`; CSS artwork has an accessible name | PASS | Python, local source |
| T-12 | error handling | Request page and CSS/JS assets from local server | Files respond successfully | All requested files returned 200 | PASS | Python HTTP server, local |
| T-13 | error handling | Request a missing route | Missing route returns an error | HTTP 404 | PASS | Python HTTP server, local |
| T-14 | privacy/security | Scan site source for ID and phone-shaped strings | Neither is present | No match; unittest passed | PASS | Python, local source |
| T-15 | language switching | Ensure link's decorative arrow survives locale changes | Decorative span remains hidden from assistive tech | Text node is updated separately; `aria-hidden` span retained | PASS | Python, local source |
| T-16 | browser compatibility | Open local page and switch languages in Edge and Chrome | Layout and controls render in both | Both render; RU/KK changed in Edge, EN default in Chrome | PASS | Edge and Chrome, local |
| T-17 | responsive layout | Observe page at 360 px width | No horizontal overflow | Not observed at 360 px | FAIL | Not run; requires phone-width viewport |
| T-18 | deployed-site | Check HTTPS URL in all languages | Public site works over HTTPS | No site deployed or URL provided | FAIL | Not run |
| T-19 | links/contact | Open approved contact method | Contact route is usable | No contact route selected | FAIL | Not run |

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| python tests/test_site.py | 15 static and local HTTP assertions | Ran 15 tests in 0.621s; OK |
| `node --check` | Syntax of `assets/js/app.js` and `assets/js/locales.js` | Both exited 0 with no output |
| python tests/check_tsis.py --json | Course file checks on this draft | 19 PASS, 7 FAIL, 0 ERROR; known FAILs: A1, E1, E2, L4, L11, L14, L15 |
| python tests/validate_submission.py | Submission file shape on this draft | 13 PASS, 1 FAIL; D7 remains because no URL, release commit or launch date exists |

```text
Ran 15 tests in 0.621s
OK
```

### 7.4 Manual user test

No classmate has tested the site. This required human test is not complete; the checker can incorrectly count a populated “not run” row as a test, so no such row is reported as evidence.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | FAIL / not deployed | No InfinityFree account, subdomain, SSL certificate or public URL has been used |
| Input validation | Limited, local | No data-entry form exists; unsupported language values produce a localized live-region message |
| Secret handling | PASS locally | No credentials are included in `site/`; the tests found no known ID or phone pattern |
| Authentication (`none`, or the threat model) | none | Static portfolio contains no protected content or account feature |
| Graceful failure | PASS locally | Unknown route returns 404; unsupported locale announces a message |
| Backup of source files | PASS | Source is in Git commits on `tsis-01`; no deployment backup exists yet |

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | User supplied the assignment text; the task README was read from `TSIS_01.zip`; draft FR/NFR/AC are in this report |
| Repository map | Existing repository was checked; `main` contained only a root README, so starting point is declared `new`; the extracted folder structure was inspected |
| Constraints | Three languages, free static hosting, no sensitive identifiers, no fabricated biography, no paid services, and no external-person content were included in the implementation prompt |
| Relevant files | `tsis-01/report.md`, `site/index.html`, `site/assets/js/locales.js`, `site/assets/js/app.js`, `site/assets/css/style.css`, and `tests/test_site.py` |

### 8.2 The agentic review

Read-only review prompt used by Codex (no files were edited during the review pass):

```text
Review tsis-01/site/index.html, site/assets/css/style.css, site/assets/js/locales.js, site/assets/js/app.js, site/AGENTS.md, and tests/test_site.py read-only. Check the stated functional requirements, privacy/security, accessibility, maintainability, locale parity, and whether the tests actually prove their claims. Give at least five findings with file/line evidence and label each confirmed, plausible, or unsupported. Do not edit files, do not assume the public site is deployed, and do not treat static source checks as browser or hosted checks.
```

Codex review response summary: confirmed that no data-collection form or contact route is present; confirmed the test suite is mainly static/local and cannot prove deployed/mobile behavior; confirmed locale dictionary keys and no student ID/phone in the source tests; found a confirmed link-translation accessibility issue in the earlier refactor where replacing `textContent` could discard the `aria-hidden` arrow, corrected in `app.js` and covered by T-15. Translation fluency is plausible but cannot be approved by the assistant; student review is still required. No deployment/security claim is made from local checks.

### 8.3 Suggestions and decisions

The following are assistant implementation dispositions; the student's required independent judgement and verification are still pending.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Keep the site static and omit a backend form | accepted | Avoids collecting visitor data before a safe contact route exists | No form in `site/index.html`; T-10 |
| 2 | Keep locale dictionaries separate from layout | accepted | Reduces duplicated markup and makes key parity checkable | `assets/js/locales.js`; T-03 |
| 3 | Use CSS artwork rather than a personal/third-party photo | accepted | Avoids image permission and privacy risks | `.visual` CSS; T-11 |
| 4 | Preserve the decorative external-link arrow when changing text | corrected | `textContent` replacement discarded the hidden span; update text node instead | `assets/js/app.js`; T-15 passed |
| 5 | Add a third-party icon/font dependency for decoration | rejected | It adds a dependency without a user-facing need | `site/README.md` records no reused asset/dependency |

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | Not deployed; no public URL |
| Final commit | Not final; CP4 work in progress |
| Release tag | Not created |
| Launch date | Not launched |
| Hosting limitations | InfinityFree setup and HTTPS certificate not started |
| Known limitations | No 360 px check, no classmate user test, no student-reviewed translations, no approved contact route, and no hosted checks |

### 9.2 Checks on the deployed site

**Result:** `FAIL` — there is no deployed URL. The local Edge/Chrome checks in §7.2 are not deployment evidence.

| Check | Result | Note |
| --- | --- | --- |
| Every language | FAIL | Local versions render; no public URL to verify |
| Every navigation path | FAIL | Local navigation was checked; no hosted paths |
| Every asset (images, fonts, styles) | FAIL | Local assets returned 200; no hosted assets |
| Every form | FAIL | No form by design; no hosted page available |
| Mobile layout | FAIL | No deployed site and no 360 px observation |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | Only one draft exchange is present; the required six phase-specific, complete, student-evaluated exchanges are absent. |
| E1, E2 | There are no real launch screenshots or per-language screenshots. |
| L4 | CP5 launch checkpoint has not happened; no public URL, launch hash, tag, or launch date exists. |
| L11 | No classmate performed the user test. |
| L14 | No public HTTPS URL, release commit or tag exists. |
| L15 | The student's required 400–600-word reflection is not written. |

The machine checker is a file-shape aid, not proof. It cannot establish whether the prompt in section 5.1 is verbatim; it reports L7 PASS based on document shape, but the prompt was reconstructed and is insufficient as exact prompt evidence.

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
