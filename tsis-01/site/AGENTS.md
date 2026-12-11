# Agent instructions for the portfolio

## Scope
Maintain the static personal portfolio in this folder. Do not invent biography, education details, achievements, interests, project claims, or contact information. The student approves public facts and all translations.

## Commands
Run locally with `python -m http.server 8000` from `site/`. Run the repository checks from `tsis-01/` using `python tests/check_tsis.py` and `python tests/validate_submission.py`.

## Conventions
Use semantic HTML, responsive CSS, and vanilla JavaScript. Keep translations in `assets/js/locales.js` and shared behavior in `assets/js/app.js`. Keep styles in `assets/css/style.css`. Do not add dependencies unless needed and approved. Preserve accessible names, visible focus, `lang`, and UTF-8. Never add secrets, student IDs, phone numbers, home addresses, grades, personal documents, or unapproved third-party material.

## Acceptance criteria
1. Every essential label and content item exists in kk, ru and en.
2. Language changes update visible text, accessible names, metadata and `html lang` without losing the current section.
3. Mobile navigation is keyboard accessible and exposes `aria-expanded` correctly.
4. At 360 px, the page has no horizontal overflow.
5. No contact form or analytics collect visitor data; external links use safe `rel` attributes.
6. Every code change is tested and observed results are recorded without inventing PASS results.
