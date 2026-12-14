# Plasmoid X — Copy style guide

Applies to every user-facing word: pages, explainers, labs, nav, footer, buttons,
meta titles and descriptions, alt text, empty and error states, social cards.
Pair with `docs/UI-UX-PLAYBOOK.md` (visual rules) and `AGENTS.md` (scope).

## Voice

- Calm, plain-English teacher talking to an average American adult.
- Short sentences. One idea per sentence. Active voice ("The meter measured…", not "It was measured…").
- Say "this site" or "we" for Plasmoid X. Say "the inventor" or "Malcolm Bendall" for Bendall.
- No hype, no exclamation points, no sales language. No local filler (no Columbus / Ohio lines).
- Slogan is fixed: **New energy, explained simply.**

## Honesty rules

- Measured results come first. Inventor claims come second and are always labeled.
- Never strengthen a claim. Never add a fact that is not already in the site's sources. Exception: an explainer may add a fact only if the page lists the source in its own Sources block and the source was opened and read.
- Model language ("in the inventor's model", "study picture") stays on anything that is not measured.
- Every block on an explainer carries one label: **Measured**, **Inventor claim**, **Outside commentary**, or **Plain definition** (interactive graphics may also use **Seller claim**).

## Page intro pattern

Every page opens with two beats:
1. **What this page is** — one sentence.
2. **Why it matters** — one or two sentences.

## Canonical names

| Use | Not |
|---|---|
| Thunderstorm Generator (first mention on a page: "Malcolm Bendall's Thunderstorm Generator") | Bendall Thunderstorm Generator, Thunderstorm-style hardware, TSG |
| retrofit (the hardware added to an engine) | kit (only when talking about a purchased kit) |
| plasmoid (lowercase) | Plasmoid (mid-sentence) |
| EVO — Exotic Vacuum Occurrence (Strike's term for a plasmoid) | energetic vacuum object |
| the Embry-Riddle test (first mention: "an Embry-Riddle Aeronautical University master's thesis (Master of Systems Engineering, 2026)") | Embry-Riddle meter, Embry-Riddle-style numbers |
| the Embry-Riddle test / thesis test / measurement (never "independent meter": the manufacturer supplied the road-test hardware, so say so where relevant) | independent meter, university meter reading, meter block |
| ionizer → bubbler → resonator (the three parts, in that order) | three beats (except Device/Study lab names) |
| bubbler (plasmoid generator) on first mention | plasmoid generator / bubbler |
| CTR — contra-rotating (spinning in opposite directions) | counter-rotating |
| MSAART — Molten Sea Ark Atomic Reconstruction Technology ("Ark", not "Arc") | |
| PUM — Plasmoid Unification Model | |
| MOE — Model of the Elements | |
| Time's mould (518,400) — keep the British "mould"; it is the inventor's term | Time's mold |
| Strike Foundation (strikefoundation.earth) | Strike, Strike decks (use "Strike Foundation material") |
| Honest numbers (Study section name) | honest-numbers modules |
| Updates (nav label and page title "Updates and corrections") | Errata, Errata & updates |

## Labels (exact text)

- **Measured** — an independent measurement.
- **Inventor claim** — the inventor's or seller's statement or model (including results reported only on a seller's pages: write "reported by the inventor's side").
- **Seller claim** — a number published by the seller (for example the Thunderstorm.tech test-results page), shown as reported and never as measured. Distinct from **Inventor claim**, which covers the inventor's statements and model. Used in the interactive graphics (`src/lib/evidence.ts`); always name the seller's page as the source.
- **Outside commentary** — a critic's, journalist's or reference writer's view. Attribute it by name and date; never repeat personal allegations about a person.
- **Plain definition** — a definition or site note.
- **Lab-measured, seller-commissioned** — a laboratory report we have read, paid for on the seller’s side. Not the university thesis, and not an unread seller table.
- **Ordinary physics** — textbook engine physics that can already explain a reading. Neutral label, not the measured style.
- **Frontier idea** — untested on this device, and not disproven. Neutral label. Do not dismiss it, and do not style it as measured.
- Do not publish figures, tables, or quotations from the ICAT 2026 development test. Describe it in our own words and link the Strike Foundation test-reports page. Do not state an ultraviolet (UV) wavelength.

## Acronyms

Spell out on first use on each page, then use the short form: "carbon monoxide (CO)",
"ultraviolet (UV)", "Exotic Vacuum Occurrence (EVO)". On first mention of Walker Hall’s Embry-Riddle thesis, write "master's thesis (Master of Systems Engineering)". Do not abbreviate that degree as M.S.
Exceptions that need no expansion: FAQ, PDF, US, DIY.

## Numbers

- The two measured numbers, always together and in this form:
  **about 9–10% lower fuel use** (small generator; 9.67%) and **about 34% less carbon monoxide (CO) in an idle test**.
  Where room allows, add: carbon dioxide (CO₂), oxygen and hydrocarbons did not change significantly; the one-vehicle road test was about 8.7%.
- Never write "average emissions" or "−34% emissions" without saying carbon monoxide. The −34% is CO only.
- Use "~" only in tight spaces (chips, tables, social cards): "~9–10% fuel", "~−34% CO".
- Inventor figures: "90% or more" in prose (not "≥90%").
- Use a true minus sign (−) for negative percentages; en dash (–) for ranges (9–10%, Lessons 1–6).
- Commas in big numbers: 518,400; 129,600; 25,920. Degrees: 51.84°.
- Spell out one through nine in prose unless it is a measurement, lesson number, or step.

## Punctuation

- Em dash (—) with spaces for an aside, at most one per sentence.
- Curly quotes and apostrophes (’ “ ”) in copy.
- "vs" without a period in titles; "versus" in body sentences.
- No slash pairs in prose ("ionizer / pre-ionization" → "ionizer (pre-ionization)").
- Sentence case for headings, buttons, and labels.

## Calls to action (exact wording)

| Goal | Button / link text |
|---|---|
| Go to lessons | Start Lesson 1 |
| Go to Device | See how it works |
| Go to explainers | Read the explainers |
| Read one explainer | Read the explainer |
| Contact | Email Derek |
| Install inquiry | Ask about installs |
| Subscribe | Subscribe |

## Nav and titles

Nav label = page H1 short form = meta title start:
Home · Study · Device · Sources · Services · Connect · Explainers · Glossary · FAQ · Updates · Study pack.
