# Plasmoid X — HANDOFF (living)

> **Source of truth for any agent or Grok session.** Update this file at the end of every meaningful session before handing off. Do not rely on chat history — the next Grok will not see it.

**Live site:** https://plasmoidx.com  
**Repo:** https://github.com/watsdr/plasmoidx (`main`)  
**Local checkout (Grok Bot box):** `/workspace/plasmoidx`  
**Owner:** Derek Watson  
**Independent education site** — not Strike Foundation, Strike Energy, or a licensee.

---

## How to hand off (read this first)

| Direction | Do this |
|-----------|---------|
| **Out** (this chat → other Grok) | 1) Refresh this file + `AGENTS.md`. 2) Commit/push if status drifted. 3) Give Derek the paste block from `briefs/PASTE_TO_GROK.md` with **Current task** filled. |
| **In** (other Grok → this chat) | 1) Read `HANDOFF.md` + `AGENTS.md` + latest `git log` / `gh` on `main`. 2) Diff working tree vs last deploy. 3) Continue from **Suggested next** or Derek’s pick. |
| **Derek** | Paste `briefs/PASTE_TO_GROK.md` into grok.com (or any session). Or say “read HANDOFF and continue” in PlasmoidX chat. |

Shared skill (Grok Bot): [Plasmoid X Grok handoff](sand-workflow:plasmoidx-grok-handoff)

## Session hygiene (required)

**After every ship or session end — before switching agents — do all of these:**

1. **Update `HANDOFF.md`** in the same change when possible:
   - Append a short **Session log** entry (date, what shipped, what’s still open)
   - Refresh **What’s live** / Lighthouse notes if scores or routes changed
   - Rewrite **Suggested next** (3–5 concrete options)
   - Note anything **not in git** (credentials live only in Stellar welcome email, pending Derek login steps)
2. **`npm run build`** exit 0; if you deployed, use GitHub Actions (`deploy.yml`) and confirm the workflow succeeded
3. **Commit + push `main`** so grok.com and PlasmoidX share one tree (no “live but uncommitted” gaps)
4. If handing **out** to grok.com: fill `briefs/PASTE_TO_GROK.md` **Current task** and give Derek the paste
5. If handing **in**: read `HANDOFF.md` + `git log -5` first — do not invent status from chat memory
6. Present Derek **5 clickable** next actions after a completed step

### Extra hygiene for Derek
- Prefer tasking via **Current task** in the paste brief (one outcome per session)
- After you do something outside the agents (DNS click, Facebook OG rescrape, password rotate), tell whichever agent is active so it lands in `HANDOFF.md`
- Don’t keep the “real” plan only in iMessage/chat — if it matters, it goes in `HANDOFF.md`
- SFTP password lives only in repo secret `SFTP_PASSWORD` (and password manager); never paste into git or the brief

---

## Stack & deploy (do not invent a new path)

| Item | Truth |
|------|--------|
| Framework | Next.js 14 App Router · TypeScript · Tailwind |
| Export | `output: 'export'` → static **`out/`** (trailingSlash) |
| Hosting | **Namecheap Stellar only** (Derek: no Cloudflare Pages for live) |
| DNS | Namecheap Advanced DNS · A `@` and `www` → `162.213.253.56` |
| Live deploy | **GitHub Actions only** — `.github/workflows/deploy.yml` (manual `workflow_dispatch`). Builds on Actions, uploads with `scripts/sftp-deploy.py` using repo secret **`SFTP_PASSWORD`**. Build gets Search Console token from repo variable **`NEXT_PUBLIC_GSC_VERIFICATION`**. |
| IndexNow | Last workflow step (`continue-on-error`) runs `scripts/indexnow.mjs`: submits every `out/sitemap.xml` URL to `https://api.indexnow.org/indexnow`. Public key file `public/4a148e972e18ed4c8152bde8b0dc014f.txt` (key is public by design, not a secret). `node scripts/indexnow.mjs --dry-run` to preview. |
| Fallback upload | Local SFTP from another machine still works (contents of `out/` → `public_html`). The **Grok Bot box cannot reach SFTP port 21098** — do not try deploy from the box. |
| TLS | Let’s Encrypt / AutoSSL on cPanel (HTTPS verified) |
| Cache | `public/.htaccess` → copied into `out/`: HTML revalidate; `/_next/static/*` 1y immutable; brotli + ETag; `og.png` ~1d |
| Namecheap browser Sign in | Often **blocked** on agent browsers — prefer Actions deploy, not panel login |
| Secrets | **Never put secrets in git.** SFTP password = repo secret only; GSC token = repo variable. |

### Deploy checklist

```bash
# Preferred (live path): GitHub Actions
gh workflow run deploy.yml -R watsdr/plasmoidx
# Or: GitHub → Actions → "Deploy to plasmoidx.com" → Run workflow

# Fallback from a machine that can reach SFTP :21098 (not the Grok Bot box):
cd /workspace/plasmoidx   # or your clone
npm ci                    # if needed
NEXT_PUBLIC_GSC_VERIFICATION=<token> npm run build   # must exit 0; refreshes out/
# SFTP contents of out/ (including .htaccess) → public_html

# Verify: curl -sSI https://plasmoidx.com/ | head
# Optional: lighthouse mobile + desktop on /
```

---

## Brand & UX locks (non-negotiable)

- Slogan: **“New energy, explained simply.”** (keep plain-English variants consistent with live copy)
- Logo: simple **circle + X** only
- Themes: **Daylight Paper** (light default) · **Soft Lift** (dark)
- Playbook: `docs/UI-UX-PLAYBOOK.md` — polished-not-ornamental; **no** glow spam, grain, badge piles
- Plain English; define acronyms on first use
- Honor `prefers-reduced-motion`
- No Columbus/Ohio filler unless Derek asks
- Device art: stay accurate to Bendall / Strike source schematics when showing the Thunderstorm Generator

---

## What’s live (as of 2026-10-11)

**Update 2027-01-01 (Jan 1, 2027):** [PR #17](https://github.com/watsdr/plasmoidx/pull/17) (search and AI-summary visibility) was merged into `main` as `97a87a4badf10578fa0e483e7ab3390174a147c9` after Derek approved “Merge and deploy PR #17”, and deployed live by deploy.yml [run 53199518377](https://github.com/watsdr/plasmoidx/actions/runs/53199518377) (success; 232 files uploaded, 2 stale `_next` files deleted, under the 50 cap; IndexNow HTTP 200 for 37 URLs). robots.txt now names search and AI crawlers, and `/llms.txt` and `/llms-full.txt` are live. Explainers have TechArticle and BreadcrumbList JSON-LD and an answer-first paragraph.

**Update 2026-12-28:** [PR #16](https://github.com/watsdr/plasmoidx/pull/16) (reading flow, wording, and the two research explainers) was merged into `main` as `98279a9` after Derek approved “Merge and deploy PR #16”, and deployed live by deploy.yml [run 52383994563](https://github.com/watsdr/plasmoidx/actions/runs/52383994563) (success; 230 files uploaded, 35 stale `_next` files pruned, under the 50 cap; IndexNow HTTP 200 for 37 URLs). Live checks: `/`, `/explainers/`, `/explainers/how-could-the-thunderstorm-generator-work/` and `/explainers/why-oxygen-in-the-exhaust-doesnt-mean-its-clean/` all return HTTP 200 with the expected H1, and their visible text matches a local build of `98279a9` (the only difference is the newsletter block, which the Actions build adds from a repo variable). There are now 26 explainer pages under `/explainers/`. Earlier ships since 2026-10-11 include the newsletter signup, security headers (PR #8), and PRs #11, #12 and #13.

Shipped on https://plasmoidx.com (deploy via GitHub Actions → SFTP):

- Everything from the 2026-09-21 baseline: motion splash + Soft Lift; Home scrollytelling; Device / Services / Study / Sources / Learn / Study Pack / Glossary / FAQ; Study command palette (`/` · ⌘K/Ctrl+K) + header Search + FAB; idle-deferred chrome; CTA/nav micro-interactions; OG/Twitter cards; contrast / link-underline a11y
- **GoatCounter** cookieless analytics (site code `plasmoidx`); counts client-side navigation (`no_onload` + `usePathname`, deduped, trailing slash stripped)
- **SEO:** sitemap + robots (generated), per-page canonicals, Organization/WebSite/LearningResource/FAQPage/Article **JSON-LD**
- **Search Console** verified (token via `NEXT_PUBLIC_GSC_VERIFICATION`); sitemap submitted
- **12 explainers** under `/explainers/` with per-page OG images and Related explainers blocks
- Private **`/stats/`** page (noindex) linking GoatCounter + Search Console
- **`.htaccess` tuning:** brotli, ETag, LiteSpeed cache lookup, deflate fallback; HTML revalidate; hashed assets immutable
- **Inline CSS** (`scripts/inline-css.mjs`); lazy Study labs; **WOFF2** font; **Home WebP** image (image weight pass **DONE**)
- Section OG cards at `/og/<section>.png` + explainer cards at `/og/explainers/<slug>.png`

### Lighthouse (live, recent runs)

| Form factor | Perf | A11y | BP | SEO |
|-------------|------|------|----|-----|
| Home mobile | 88–96 | 100 | 100 | 100 |
| Home desktop | 94–100 | 100 | 100 | 100 |
| Study mobile | ~78–100 (varies with host TTFB) | 100 | 100 | 100 |
| Study desktop | ~100 | 100 | 100 | 100 |
| Explainer (e.g. what-is-a-plasmoid) | mobile ~97 / desktop 100 | 100 | 100 | 100 |

Note: Perf swings with Namecheap TTFB/TLS (~200 ms handshake). Prefer two runs if Perf looks wrong. Remaining Home mobile LCP is mostly hero reveal/hydration, not image weight.

---

## Repo hygiene (important)

- `main` was synced with live polish + handoff pack (commits through handoff hygiene). Always `git pull` before starting.
- Still keep HANDOFF updates in the same change as the work when possible.

---

## Open gaps / risks

1. **Facebook Scrape Again for explainers** — per-explainer OG cards are live; Derek needs to force rescrape in the Facebook Sharing Debugger (and optionally X card validator).
2. **Optional Cloudflare CDN** in front of Namecheap for TLS/TTFB — Derek’s decision (not Pages; proxy/CDN only if chosen).
3. **Namecheap Sign in** — still unreliable for agents; prefer GitHub Actions deploy, not panel login.
4. **README drift** — older README may still mention Cloudflare Pages as primary; treat **Actions → SFTP to Namecheap** as the live path (see Deploy section above).
5. Optional: SW/offline shell hardening (image weight pass is done).

---

## Suggested next (Derek picks)

1. **Review the round-2 search draft PR** on `cursor/search-visibility-round2-a839`. Not merged, not deployed. Merge and deploy only if Derek asks.
2. **Manual step for Derek — Google Search Console:** submit `https://plasmoidx.com/sitemap.xml` and request indexing for `/`, `/llms.txt`, and the new explainers after a future deploy.
3. **Manual step for Derek — Bing Webmaster Tools:** verify the site if needed, submit `https://plasmoidx.com/sitemap.xml`, and request indexing.
4. **Review draft PR #14** (https://github.com/watsdr/plasmoidx/pull/14) — contrast-token tests only. Still draft; not merged, not deployed.
5. **GoatCounter read-only API key** — the weekly traffic summary is paused at Derek’s request until he has the key.

---

## Session log (append, newest first)

- **2027-01-01 (Jan 1, 2027, later)** — Round 2 search visibility draft on `cursor/search-visibility-round2-a839`. Not merged, not deployed. Keyword check: DuckDuckGo blocked automated fetches. Bing HTML returned a usable result page for “Malcolm Bendall” (plasmoidx.com `/explainers/who-is-malcolm-bendall/` at position 5) and then unrelated or incomplete pages for the other queries, so those Bing ranks were not treated as real. A separate web search observed plasmoidx.com in the top 5 only for “Thunderstorm Generator test results” (Embry-Riddle page, position 3), “Plasmoid Power” (Embry-Riddle page, position 3), and “protium Bendall” (`/device/`, position 5). Added explainers for the Plasmoid Unification Model, the Element test, and the ICAT test (ICAT described in our own words, no figures). Retitled pages so titles match searcher wording (MSAART, Walker Hall thesis, protium, 518,400, Strike Foundation / Plasmoid Power). Expanded “What is a plasmoid?” with laboratory vs Bendall usage, using only facts already on the site or in the Dec 11 research report. Person JSON-LD on the Bendall page uses only on-site facts. Sitemap now 40 URLs. `npm run lint` and `npm run build` passed. Live Lighthouse mobile before: `/`, what-is-a-plasmoid, `/faq/` all Perf 99 / A11y 100 / SEO 100. Local after on the same three routes: 99–100 / 100 / 100. Internal link check on `out/`: no broken site links; no sitemap orphans. PR #14 is still an open draft.

- **2027-01-01 (Jan 1, 2027)** — [PR #17](https://github.com/watsdr/plasmoidx/pull/17) merged and deployed live, with Derek’s approval (“Merge and deploy PR #17”). The draft was marked ready. A local `npm ci && npm run build` passed, and passed again after a documentation-only commit (`74eed3a`) arrived on the PR. Merged with a merge commit `97a87a4badf10578fa0e483e7ab3390174a147c9`. Deployed from `main` with deploy.yml run 53199518377 (https://github.com/watsdr/plasmoidx/actions/runs/53199518377), conclusion success, finished 4:08 PM ET. Uploaded 232 files and deleted 2 stale `_next` build manifest files from the previous build (under the 50 cap). IndexNow returned HTTP 200 for 37 URLs. Live checks, all HTTP 200 and passed: `/robots.txt` allows GPTBot, ClaudeBot and PerplexityBot (still disallows `/stats/`) and has `Sitemap: https://plasmoidx.com/sitemap.xml`; `/llms.txt` and `/llms-full.txt` serve plain-text site summaries; `/sitemap.xml` is valid XML with 37 URLs, including both Dec 2026 explainers; `/explainers/embry-riddle-thunderstorm-generator-test/` and `/explainers/how-could-the-thunderstorm-generator-work/` contain TechArticle and BreadcrumbList JSON-LD and an answer-first paragraph directly after the H1; `/faq/` contains FAQPage JSON-LD; `/` and `/explainers/` load. No measured numbers or claims changed in this ship beyond what PR #17 already contained. PR #14 is still an open draft. Manual next steps for Derek: submit the sitemap and request indexing in Google Search Console, and do the same in Bing Webmaster Tools. No separate deploy for this handoff update.

- **2027-01-01 (earlier, before merging; historical)** — Search and AI-summary visibility. [PR #17](https://github.com/watsdr/plasmoidx/pull/17), branch `cursor/search-ai-visibility-312a`. Opened as a draft; later marked ready for review. Not merged, not deployed. Live audit: Google, Bing, and DuckDuckGo blocked automated result checks (captcha, bot challenge, or unrelated decoy pages), so rankings were not observed. Live site already had robots.txt, a 37-URL sitemap with lastmod, canonicals, OG/Twitter, and some JSON-LD. `/llms.txt` returned 404. This draft names search and AI crawlers in robots.txt, keeps `/stats/` disallowed, adds per-route sitemap lastmod, adds `/llms.txt` and `/llms-full.txt`, adds TechArticle + BreadcrumbList on explainers, FAQ breadcrumbs, and a short answer-first paragraph on each explainer using only facts already on that page. No measured numbers changed. No UV wavelength added. Derek still needs to merge/deploy if he wants this live, then verify Search Console and Bing Webmaster Tools and request indexing.

- **2026-12-28** — PR #16 merged and deployed live, with Derek’s approval (“Merge and deploy PR #16”). The draft was marked ready, then merged with a merge commit `98279a92253368a3f19e4ebde7d63e8edd150487` (repo style, same as PRs #12 and #13). Deployed from `main` with deploy.yml run 52383994563 (https://github.com/watsdr/plasmoidx/actions/runs/52383994563), conclusion success, finished about 4:00 PM ET. Live: `/` (H1 “Thunderstorm Generator: what was measured, and what is only claimed.”), `/explainers/` (H1 “Explainers: quick answers”), `/explainers/how-could-the-thunderstorm-generator-work/` (H1 “How could the Thunderstorm Generator actually work?”) and `/explainers/why-oxygen-in-the-exhaust-doesnt-mean-its-clean/` (H1 “Why 20% oxygen in the exhaust doesn’t mean it’s clean”) all HTTP 200; visible text matches the `98279a9` build apart from the newsletter block. New OG cards for both explainers return 200. No content or claim changes were made in this ship beyond what PR #16 already contained. PR #14 is still an open draft.

- **2026-12-14** — Same draft PR #16, still not merged and not deployed. Added two explainers from the Dec 11 research report, using only figures in that report: “How could the Thunderstorm Generator actually work?” (measured, ordinary physics, frontier ideas, inventor claim) and “Why 20% oxygen in the exhaust doesn’t mean it’s clean.” Element (UK) rows are now “Lab-measured, seller-commissioned” (zero load; oxygen 10.4% vs 0.15%; CO still about 94% lower after dilution correction; NOx not lower). Hall’s air-line-off arm is about 3% more fuel (36.34 vs 35.27 mL/min) beside the existing 9.67% figure. ICAT (17–18 April 2026, Manesar, paid by Rockpecker) is described in our own words with no copied figures or percentages, and linked to https://www.strikefoundation.earth/test-reports. No UV wavelength added. Contrast tokens unchanged.

- **2026-12-11** — Reading-flow and wording draft (https://github.com/watsdr/plasmoidx/pull/16, branch `cursor/reading-flow-wording-6780`; not merged, not deployed). PRs #12 and #13 are already merged on `main`; this pass does not deploy them. Degree name spelled out as master’s thesis (Master of Systems Engineering). Resonator copy now says outer sphere, middle sphere, and central core, sized 4∶3∶2 (the “tiny central core” line is gone). Flashcard and glossary RFEU path is `259.2 × 500` with the minus kept on the melting point (−259.2 °C). Plasmoid-gun caption notes it is separate from the thesis’s “Vajra” (the retrofit vortex unit). Reading path: Next read on Home, Study, Device, Explainers, and Sources; claims compare leads with measured, solid aurora vs dashed gold. No measured numbers changed. Contrast tokens unchanged (`--border-strong`, `--claimed-label`).

- **2026-11-11** — Image accuracy v3 (DRAFT, branch `cursor/image-accuracy-v3`, stacked on draft PR #12; not merged, not deployed). Checked 28 figures/figure groups against the Hall 2026 thesis (full text), WO2025158126A1 and Thunderstorm.tech test results. Fixed 8: resonator spheres redrawn to 4∶3∶2 with exhaust anticlockwise in the outer cavity, cool stream clockwise in the inner cavity, intake outlet at the exhaust end (NestedSpheres, SiteVisuals, DeviceSystemFlow, DeviceBeats glyphs + lab text); claim chips on SiteVisuals now dashed gold; chart legend "Hatched" → "Dashed-outline"; no stub bar at 0%; old AI rasters dropped from sw.js precache (v17). 4 unverified (Alpha–Omega MeV values, Vajra cone geometry, RFEU sign, MOE 16×8). No measured numbers changed. Report: /workspace/plasmoidx-image-audit/findings.md (not in git).

### 2026-11-09 — Draft only: visual-spec-v2 control borders + measured/claimed style (not merged, not deployed)
- Draft PR https://github.com/watsdr/plasmoidx/pull/12 on `cursor/visual-spec-v2-borders-evidence` (Asset Smith visual-spec-v2). `--border-strong` light `#7e90ad` (≥3:1 on page `#f5f7fb` and field `#ffffff`) / dark `#5a6e90`; `--claimed-label` light `#8a5205` / dark `#facc5a` on 12px claim captions (fig-chip, evidence claim labels/chips). Measured = solid aurora; claimed = dashed fig-gold. No claim wording/numbers changed. No new motion; type-scale + P0–P3 assets still parked. Screenshots: `/workspace/plasmoidx-spec-v2-shots/` (`after2/` for follow-up). **Draft only — not merged. Not deployed.**

### 2026-11-05 — Draft only: Device “Next read” (not merged, not deployed)
- Draft PR https://github.com/watsdr/plasmoidx/pull/11 on `cursor/device-next-read-99b3`. One small “Next read” block at the end of Device main content, before the signup, linking to the existing explainer **Thunderstorm Generator explained** (`/explainers/thunderstorm-generator/`). That page is the plain-English overview of the same three-part unit and already links back to Device. Label is the explainer title from `src/lib/explainers.ts`. No claim wording changed. Not merged. Not deployed.

### 2026-10-26 — Graphics ship: SVG redraw, labels round 2, deterministic builds, chunk cleanup
- **svg-redraw** `869f321`: the 5 AI raster images replaced with inline SVG (`src/components/visuals/SiteVisuals.tsx`). `7ee860f`: round 2 — "Inventor claim · teaching model" chips on inventor graphics/labs (MeV ladder: "Inventor’s figures · not standard nuclear data"), min 12px SVG text on a 390px phone (wide diagrams scroll sideways with a "Swipe sideways ↔" hint), Fuel bars say what they measure and their scale, theme tokens (`--fig-*`, one teal, strokes 1/1.5/2, radii 2–12), CTR/EVO/ATV spelled out, square 512 favicon + apple-touch-icon, labelled OG cards, "Time’s mould" wraps, splash SVG aria-hidden, Offline toast auto-hides/compact on mobile, "/" button no longer covers content. Labels only; no claims or numbers changed. Audit: `/workspace/graphics-audit/` on the box.
- **Merge** `c5e49ea` (svg-redraw → main); **sw v16** `c2819c2` (cache bump, precache apple-touch-icon).
- **Deterministic build** `8d91df0` (merged `0bad44f`). Root cause: Next 14.2.35 merged chunks carried id lists whose order depended on async entry order, so identical sources produced different chunk bytes/hashes and every deploy left stale `_next/static` files (prune counts 65 → 66 → 67 → 95; aborted runs 40329628828, 40331764078, 40332805044). Fix: webpack plugin in `next.config.mjs` sorts merged chunk ids; `generateBuildId` = 12-char git SHA; sitemap `lastModified` = last commit date. Four clean local builds: `out/_next` (94 files) identical.
- **Dry runs** (upload only, no deletes): 40332340551 (pre-fix, 67 stale), 40334665064 and 40335355011 (post-fix, 99 stale each, identical lists, all `_next/static`).
- **Cleanup run 40351654913** (one-time `prune_max_deletes=99`, Derek-approved): success, uploaded 225, **deleted 99** stale files. Live check: /, /device/, /study/ and two explainers 200; all referenced `_next/static` assets 200. Default prune cap stays 50; future deploys should leave only the 2 build-manifest files per commit plus chunks for changed code.
- **Deferred / open:** duplicate diagrams (audit #16, a page-structure change); old `.webp` files kept in `public/`; default theme is still Light (System follows OS only once chosen — one-line change if wanted); Night Shift's draft PR #1 (Dependabot) awaiting Derek.

### 2026-10-21 (late evening) — Three education pages shipped
- Merged `edu-drafts` (8549a7f) into `main` as merge commit 21b9bd0 (no conflicts with modern-polish; content unchanged). Own-reasoning sentences approved by Derek as drafted.
- Live (deploy run 39689546686 succeeded): /explainers/how-to-read-a-fuel-economy-claim/, /explainers/water-injection-in-engines/, /explainers/what-is-carbon-monoxide/ all 200 with correct titles; sitemap.xml now 35 URLs; Modern toggle still present on Home.

### 2026-10-21 (evening) — "Modern" opt-in motion option shipped
- New header toggle **Modern** (desktop pill after Dark/Light/System; sparkle icon on phone; aria-pressed, label "Modern motion effects"). Off by default, saved in localStorage `plasmoidx-modern`, applied as `html[data-modern="on"]` by the pre-paint boot script (no flash).
- Modern gates: theme cross-fade (View Transitions), cross-document page fade (`@view-transition`, injected only when on), CSS scroll-driven reveals (transform-only), reading progress line on explainers.
- Always on: Speculation Rules (prefetch moderate / prerender on press), text-wrap balance/pretty, footer content-visibility, accent-color.
- Default (Modern off) keeps the original gentle script-based reveal; reduced motion = no motion either way. Local Lighthouse a11y 100, color-contrast pass (Home, Device, kit explainer; mobile + desktop).
- Merge commit d665789; deploy run 39688922929 succeeded; live Home + explainer 200, toggle present in layout JS.
- `edu-drafts` (8549a7f) was pending at this point; since merged (see entry above).

### 2026-10-21 (later) — Three answer pages shipped (kit, Joe Rogan episode, Thunderstorm.tech test results)
- Merged `answer-pages` (8474ea5, approved by Derek as drafted, no content edits) into `main` as merge commit 66c436b; deploy run 39619887860 succeeded.
- Live: /explainers/thunderstorm-generator-kit/, /explainers/joe-rogan-randall-carlson-malcolm-bendall/, /explainers/thunderstorm-tech-test-results/ all 200 with correct titles; sitemap.xml now 32 URLs.
- Note: JRE episode dated Nov 10 on site (vs Strike's Nov 11 claim); Carlson quotes are taken from the machine-generated transcript, so verify wording against audio before quoting elsewhere.

### 2026-10-21 — "Is the Thunderstorm Generator a scam?" page shipped
- Merged `scam-page` (merge 858e07b). Deploy run 39594317800 (default cap 50): uploaded 200, deleted 9 stale `_next/static` files, IndexNow HTTP 200 (29 URLs).
- New verdict explainer `/explainers/is-the-thunderstorm-generator-a-scam/`: answer up top, Seller claim blocks (kit $735 + delivery, no warranty, CO warning, per thunderstorm.tech kit page + Feb 2026 assembly PDF), measured thesis figures, Skeptoid commentary, SEC-sourced Empire Energy facts (2008 8-K, 2010 Ex. 99.1, 2019 revocation order), buyer questions, disclosure. FAQ JSON-LD via new `faq` field (rendered as "Quick answers"). New block kind `seller` ("Seller claim").
- Critics page retitled "Thunderstorm Generator critics and supporters, side by side" (deep roundup, links to the verdict page). Home "Is it a scam?" button, Common questions, Device keep-reading now point to the verdict page.
- `scripts/og-images.mjs` slug/title regex fixed (pages with `interactives` were skipped).

### 2026-10-19 (evening) — Interactive graphics shipped
- Merged `interactive-graphics` (merge 97c0567). Deploy run 39353456167 (default cap 50): uploaded 196, deleted 31 stale `_next/static` files, IndexNow HTTP 200 (28 URLs).
- New: Measured vs claimed chart (`src/components/interactive/MeasuredVsClaimed.tsx`) on Home, Embry-Riddle, Does it work; fuel estimator (`FuelEstimator.tsx`, 9.67% / 0–9.67% range, empty defaults) on Does it work; evidence timeline (`src/components/EvidenceTimeline.tsx`, no JS) on Other tests and Critics; Device system-flow lab now shows "Inventor model" / "What's verified" per part.
- All numbers live in `src/lib/evidence.ts`; only add a figure there once it is cited on a page. Explainers place graphics via the `interactives` field in `explainers.ts`.
- STYLE-GUIDE: new **Seller claim** label (numbers published by the seller, e.g. Thunderstorm.tech test results).

### 2026-10-19 — Discovery pass shipped (Home hook, Device labels, Explainers nav, www→apex)
- Merged `discovery-pass` into main (merge 3359dd1). Deploy run 39321290516 (default cap 50): uploaded 195, deleted 27 stale `_next/static` files, IndexNow HTTP 200 (28 URLs).
- Home: title "Thunderstorm Generator: what was measured vs claimed | Plasmoid X"; new meta description; hero leads with the Measured line (mobile: compact line, buttons fit 390×844 and 360×740); buttons Does it work? / Is it a scam? (critics page) / How it's built; Chapter 2 labeled "Inventor model"; new 5-link "Common questions" block.
- Device: Measured box at top, "Inventor model" labels on Chapter 2, the three parts and the ratio panel; "Inventor claim:" on the kindling line; Keep reading links, newsletter signup, TechArticle + breadcrumb JSON-LD.
- Nav: Explainers, Device, Study, Sources, Services, Connect (Home moved to footer; duplicate mobile "Search Study" removed).
- Critics explainer title/H1: "Thunderstorm Generator: scam or not?" (slug unchanged).
- `public/.htaccess`: www.plasmoidx.com → https://plasmoidx.com 301 (path kept). Verified live.
- Next (Derek): Search Console URL Inspection → Request indexing for Home, Device and key explainers; Bing Webmaster.

### 2026-10-17 (afternoon) — Directory listings off, "independent meter" wording softened
- Commit e8bc891, deploy run 39067158255 (prune cap 50): uploaded 195 files, deleted 29 stale files (all `_next/static/`), IndexNow HTTP 200 (28 URLs).
- `public/.htaccess` now has `Options -Indexes`. The host accepted it (no 500s): `/ncsitebuilder/` and `/ncsitebuilder/css/` now return 403 instead of a listing; the empty folders still exist on the server (optional: delete in cPanel File Manager).
- Wording: "independent meter" removed everywhere (Home, Study, Device, Services, Sources, FAQ, claims, glossary, curriculum, companions, Footer, explainers, social cards script, docs). The Embry-Riddle thesis is now described as a master's thesis test, and where relevant the pages say the manufacturer (Plasmoid Power) supplied the road-test hardware. `docs/STYLE-GUIDE.md` canonical-names table updated. Do not reintroduce "independent meter".
- Live checks passed: pages, all 17 explainers 200; `/privacy/` 301 to `/sources/`; sitemap, IndexNow key file 200; page assets 200.
- GoatCounter (code `plasmoidx`) only holds data from 2026-10-10 (UTC); 7 pageviews total through 2026-10-17, one of them the `/__test` setup hit.

### 2026-10-15 (evening) — Batch 2 explainers, CO/fuel figure correction, IndexNow, outside-links plan
- **Merged `explainers-batch-2` into `main`** (merge commit 2dd9134, no force push). Five new explainers: who-is-malcolm-bendall, thunderstorm-generator-critics, other-thunderstorm-generator-tests, can-water-be-a-fuel, strike-foundation-and-thunderstorm-tech. New "Outside commentary" label, Sources block and table support in `ExplainerArticle`; style guide updated.
- **Figure correction (site-wide):** the old "about −34% average emissions" was a carbon monoxide-only result from an idle test (CO₂, oxygen, hydrocarbons not significantly changed). Fixed on Home, Study, Study pack, Device, Sources, Services, FAQ, claims, glossary, curriculum, quiz, explainers, README, docs, social-card script and `docs/SOCIAL-POSTS.md`; new errata entry on `/updates/`. Fuel figures now follow the thesis (9.67% lower fuel-use rate on a small generator; about 8.7% on a one-vehicle road test). Style guide: never write "average emissions" without saying carbon monoxide. Social cards regenerated in `/workspace/plasmoidx-social/` (outside the repo).
- **IndexNow:** `scripts/indexnow.mjs`, public key file `public/4a148e972e18ed4c8152bde8b0dc014f.txt`, last workflow step (`continue-on-error`). First submission (28 URLs) returned HTTP 202 Accepted.
- **Deploy status (updated 2026-10-17):** cleanup run 39066554934 succeeded with `prune_max_deletes=100`: uploaded 195 files, deleted 74 stale files (all `_next/static/`, confirmed from the log), IndexNow HTTP 200. Live checks passed: home, key pages and all 17 explainers 200; `/privacy/` 301 to `/sources/`; sitemap lists the 5 new pages; IndexNow key file reachable; every script/style/image on the other-tests and Device pages returns 200. Earlier history: run 38820393581 (dry run) uploaded the site; run 38821225123 aborted at the cap (74 > 50).
- **Resolved 2026-10-17 (see newest entry):** `Options -Indexes` now returns 403 for `/ncsitebuilder/`. Earlier note: `https://plasmoidx.com/ncsitebuilder/` returned 200 with an empty server directory listing (the empty folder could not be removed by the prune). Fix options: delete the empty folder in cPanel File Manager, or add `Options -Indexes` to `public/.htaccess` (needs a deploy).
- **Written, not acted on:** `docs/OUTSIDE-LINKS-PLAN.md` (13 places, rules, blurbs). Nothing posted or sent.

### 2026-10-15 — Server cleanup of Namecheap leftovers (deployed)
- `scripts/sftp-deploy.py`: explicit allow-list prune for `ncsitebuilder/`, `nc_assets/`, `privacy/`, `parking-page.shtml`, `web.config`, `index.php.namecheap-bak` (dotfiles prunable only inside those folders; root `.htaccess`, `.well-known/`, `cgi-bin/` never). Also removes emptied legacy folders. Untracked the accidentally committed `scripts/__pycache__`.
- `public/.htaccess`: `RedirectMatch 301 ^/privacy/?$ /sources/` (the old privacy page was stale: it said no analytics, and its assets were pruned).
- Dry run 38816678140 listed 130 files (109 legacy + 21 old `_next` chunks). A real run with cap 150 aborted at 151 (the cap works). Real run 38817400908, cap 200: 174 uploaded, 151 deleted (109 legacy + 42 old `_next`).
- Live: all legacy URLs 404, `/privacy/` → 301 → `/sources/`, root `.htaccess` intact (direct fetch 403, redirect and cache rules work), 25 pages (main + 12 explainers) 200, Device `_next` assets 13/13 200, bad URL gives the new 404 page.
- Note: two empty legacy folders (`ncsitebuilder/`, `ncsitebuilder/css/`) could not be removed; they serve nothing. A follow-up dry run shows what is left.

### 2026-10-14 — System-flow redraw + deploy pruning (shipped)
- `DeviceSystemFlow.tsx`: added an Engine box (“intake after carburetor”) under the bubbler. A red “hot exhaust in” arc runs from the engine into the resonator, and a teal “to intake” arc runs from the resonator back to the engine. The viewBox is now 520×250 and the aria-label is updated. Arcs are static and only the existing flow dot animates, so reduced motion is still respected. Render in both themes: `/workspace/system-flow.png`.
- `scripts/sftp-deploy.py` now prunes stale site-output files (see AGENTS.md), with a dry-run log and a 50-deletion cap. Workflow inputs: `prune_dry_run`, `prune_max_deletes`.
- Dry run (run 38561838772): **455** stale files, all old `_next/` build chunks/CSS/manifests, plus 13 `visuals/` files (6 PNG + 6 AVIF + home-problem-solution-800.webp). The cap aborted it, so nothing was uploaded or deleted and the site is unchanged. 109 non-site files were correctly left alone (Namecheap `ncsitebuilder/`, `nc_assets/`, `parking-page.shtml`, `web.config`, `index.php.namecheap-bak`, old `privacy/`).
- **Shipped:** Derek approved the one-time cleanup. Run 38562846897 (`-f prune_max_deletes=500`) succeeded: 174 files uploaded, 455 stale files deleted. Normal deploys use the 50 cap again.
- Live checks: all 25 pages (main pages and 12 explainers) return 200. The 6 old `visuals/*.png` return 404. All 13 `_next` JS/CSS/font assets on /device/ return 200. The system-flow lab chunk serves the new “intake after carburetor” and “hot exhaust in” labels.

### 2026-10-13 — Resonator outlet pipe + last “exhaust feedback” wording + PNG cleanup (deployed)
- cc0b614: all remaining “exhaust feedback” copy is rewritten (`DeviceSystemFlow` aria-label, label, and caption; `DeviceSystemFlowLab`; `DeviceBeatsLab`; `explain.ts`; Device hero alt text). The system-flow arc label now reads “hot exhaust in”.
- `NestedSpheres.tsx`: added an outlet pipe leaving the inner sphere at the lower left (opposite “Exhaust in”), labeled “To intake (after carburetor)”. It is static, so it is reduced-motion safe, and uses theme-aware text classes. The aria-label is updated, and `NestedSpheresLab` has a new “To intake” step. Checked in light and dark themes (`/workspace/nested-spheres.png`).
- Deleted the unused `public/visuals/*.png` (device-nested-spheres, device-system-accurate, device-three-beats, device-vajra-gun, home-problem-solution, services-install). `public/sw.js` still precached 4 of them, so it now precaches the WebP files instead and the cache is bumped to v15. `og/` and social assets are untouched.
- The deploy (run 38373420484) does not delete remote files, so the old PNGs still answer 200 on the server until someone removes them over SFTP. Harmless.
- Live: pages 200, new alt text in the Device HTML, diagram strings in the lazy lab chunk, sw v15. Device mobile Lighthouse 95 / 100 / 100 / 100 (LCP 2.7 s).

### 2026-10-12 (night) — Resonator wording fix + Device/Services/Connect image perf (deployed)
- Wording (6fb618a): fixed the exhaust/carburetor misreading on the Device caption, `NestedSpheres.tsx`, `NestedSpheresLab.tsx`, `content.ts`, `DeviceWalkthrough.tsx` and the resonator explainer. Now: hot exhaust enters one end of the resonator; the cool plasmoid stream leaves the inner sphere by pipe to the engine’s intake, just after the carburetor. Sources: thunderstorm.tech Assembly Instructions (2026-02-18), TSG press release (10/24), Bendall DIY build guide video (2025). The nested-spheres art labels only “Exhaust in” and does not show the outlet pipe; no contradiction, not redrawn.
- Perf (4d4c7e1): Device/Services/Connect visuals swapped from 1280×720 PNGs (up to 1.4 MB) to 960×540 WebP (20–56 KB), matching Home; `priority` on the above-fold Services and Connect image. The PNGs are still in `public/visuals/` but unused.
- Deploy run 38335256628 green. Live Lighthouse medians (3 runs), before → after: mobile Device 71→87, Services 74→87, Connect 77→93; desktop Device 87→91, Services 96→91 (likely run-to-run noise), Connect 96→100. A11y/BP/SEO 100 throughout.

### 2026-10-12 — Shipped: copy cohesion (passes 1–3 + Home)
- Fast-forward merged `copy-cohesion` → `main` at 63deb0a; deployed via `deploy.yml` (run 38317489385, success).
- Home: nav keeps “Home”; hero now says Malcolm Bendall’s Thunderstorm Generator “is designed to use water to form and guide plasmoids … so engines can run cleaner”; Home slash pairs rewritten (the “Press /” keyboard hint is kept). Meta and Open Graph (OG) descriptions already said “aims to”, so unchanged.
- Footer: removed the “Metamorphosis” label (text only, no link).
- Live verified: hero text present, no Metamorphosis; /, /study/, /device/, /faq/, /services/, /glossary/, /connect/, /explainers/, /explainers/what-is-a-plasmoid/ all 200; bad URL returns 404 with the new “We couldn’t find that page” page.

### 2026-10-12 — Copy cohesion pass (branch `copy-cohesion`, not merged, not deployed)
- New `docs/STYLE-GUIDE.md`: voice, canonical names, labels, acronyms, number/dash/quote rules, CTA wording, nav = title rule.
- Applied site-wide: page intros follow "what this page is → why it matters"; H1s and meta titles now match nav labels (e.g. "Sources: method and privacy", "Updates and corrections"); nav "Why" → "Home", footer "Errata" → "Updates", footer headings "Pages" / "Outside sources".
- Terminology: EVO = Exotic Vacuum Occurrence everywhere (dropped "energetic vacuum object"); "Embry-Riddle test" (not "meter"); "Malcolm Bendall’s Thunderstorm Generator" (not "Bendall Thunderstorm Generator" / "Thunderstorm-style"); "about 9–10% lower fuel use on a small generator" and "about 34% less carbon monoxide in an idle test" (never “average emissions”); "90% or more" (not ≥90%); explainer label "Inventor claim".
- Acronyms defined on first use per page (checked with a script over `out/`): M.S., MeV, EVO, CTR, PUM, MOE, ATV, MSAART.
- CTAs unified: Start Lesson 1, See how it works, Read the explainers, Email Derek, Ask about installs.
- Added a plain 404 page (`src/app/not-found.tsx`) + `ErrorDocument 404 /404.html` in `.htaccess`.
- Social cards: 518,400 card now "Plain fact" (arithmetic) + "Claim" (hardware ratios); regenerated `/workspace/plasmoidx-social/`.
- Local Lighthouse A11y/SEO 100 on Home, Study, Device, Services, Glossary, an explainer. Build green.
- Second pass (Study + labs/diagrams): rewrote slash pairs into plain English (e.g. “store / inward” → “stores energy and pulls inward”) in Study page, interactive labs, diagram captions/labels, and their data (`curriculum`, `explain`, `labs`, `content`, `claims`, `companions`, `studyRoutes`). Acronyms (EVO, CTR, UV, Z, IP) expanded on first use where missing. Home hero/nav untouched. Build green; Study has no prose slash pairs left (ad-hoc check over `out/study/index.html`); Study Lighthouse A11y 100.
- Third pass (Device, FAQ, Services, Glossary, Connect): slash pairs rewritten into plain English (e.g. “licensee / authorized dealer / partner” → “licensee, authorized dealer, or partner”); CARB, EPA, Z, H and He, and DC spelled out on first use. Home and nav untouched; “Search /” hint kept. Build green; no slash pairs left in body text on those five built pages; Lighthouse A11y 100 on Device and FAQ.

### 2026-10-11 — Email signup (off by default) + social visuals (not deployed)
- **Signup:** `src/components/NewsletterSignup.tsx` — plain HTML form POST (email field + Subscribe, privacy line), no JS, no cookies, no popup. Renders only when `NEXT_PUBLIC_NEWSLETTER_ACTION` is set at build. Placed after "Keep learning" on every explainer and on Home after Continue learning. Sources → Privacy now has a paragraph on email signup (Buttondown, unsubscribe anytime, no cookies). A11y/BP/SEO 100 locally with the env set.
- **Provider:** Buttondown (free tier, accepts plain form POST to `https://buttondown.com/api/emails/embed-subscribe/<username>`, double opt-in). To go live: Derek creates a Buttondown account, then add repo variable/secret `NEXT_PUBLIC_NEWSLETTER_ACTION` and pass it in `deploy.yml` build env (same way as the GSC var), then deploy.
- **Social visuals:** `node scripts/social-cards.mjs` → `/workspace/plasmoidx-social/<slug>/{square-1080x1080.png, vertical-1080x1920.png, vertical-1080x1920.mp4}` for the top 5 explainers + `contact-sheet.png`. MP4s ~12 s, 4 text frames with fades, no audio. Output is outside the repo.
- Not deployed (awaiting Derek review).

### 2026-10-11 — Synced handoff docs with current state; Grok brief refreshed.
- Rewrote Stack & deploy / Deploy checklist for GitHub Actions-only live deploys (`deploy.yml` + `sftp-deploy.py`, secrets/vars).
- Refreshed What’s live (2026-10-11), Open gaps, Suggested next; moved misplaced 2026-10-10 session entries into newest-first order.
- `briefs/PASTE_TO_GROK.md` + `AGENTS.md` deploy instructions aligned. No site code changes.

### 2026-10-10 (evening) — GoatCounter counts client-side navigations
- Bug: only the first page load was counted; Next.js link clicks don't reload the page, so count.js never saw them.
- Fix (`src/components/Analytics.tsx`): count.js still injected after load + idle, now with `data-goatcounter-settings={"no_onload":true}`; a `usePathname` effect calls `goatcounter.count({ path })` on first load and every route change. Deduped (same path never double-counted), paths normalized without trailing slash (`/study/` → `/study`), queued until the script loads. Still prod-hostname only.
- Verified live in headless Chrome (counter requests intercepted, nothing sent): Home → Study → Explainers produced `/`, `/study`, `/explainers`. Live layout chunk contains `no_onload`; GSC tag present. Commit 7b8e35d deployed.
- Note: older GoatCounter rows use trailing-slash paths (e.g. `/services/`); new rows won't have the slash.

### 2026-10-10 (afternoon) — Explainer share cards, related links, host tuning, social drafts
- **OG:** `npm run og` now also renders `public/og/explainers/<slug>.png` (title card per explainer, read from `src/lib/explainers.ts`). `pageMeta({ ogImage })` wires it; Article JSON-LD image matches. All 12 return 200 live.
- **Related explainers:** `ExplainerArticle` adds a plain "Related explainers" list (3 others not already in Keep learning).
- **.htaccess:** LiteSpeed `CacheLookup` + short HTML cache env, `FileETag MTime Size`, mod_deflate fallback, txt/json/xml revalidate. Brotli + ETag + 304 confirmed live. TTFB (curl, 6-run avg): before / 391 ms, /study/ 402, evo 381 (server wait ~166–190 ms after TLS) → after 362 / 352 / 355 (server wait ~141–156 ms). No `x-litespeed-cache` header: LSCache doesn't engage for plain static files, so the remaining time is host/TLS latency (~210 ms TLS handshake). Bigger wins need a CDN (Cloudflare proxy in front of Namecheap) — Derek's call.
- **Social:** `docs/SOCIAL-POSTS.md` — 5 drafts, not posted.
- Commit 26a9151 deployed; GSC tag still live. Next: Facebook Scrape Again for explainer URLs (new cards).

### 2026-10-10 — Live Lighthouse, OG check, explainer plan
- **Live Lighthouse (before → after fix):** Home mobile Perf 81 → 92, desktop 94 → 95; Study mobile 86 (re-runs vary 78–86), desktop 100; What-is-a-plasmoid mobile 97, desktop 100. Accessibility / Best Practices / SEO 100 everywhere.
- **Fixes (2bf2be6, deployed):** Home problem/solution visual is now WebP 960×540 (491 KB → 11 KB; sw cache v14); the "7" skipped button's accessible name now starts with "7"; Home og:image:alt no longer says "Plasmoid X" twice.
- **Still under 100:** Home mobile LCP (Largest Contentful Paint) ~3.2 s is the hero paragraph's render delay (reveal/hydration) plus ~9 KB render-blocking CSS; Study mobile is a heavy page. Not easy wins — needs a hero-reveal rethink.
- **OG:** og/twitter tags present on /, /study/, /explainers/what-is-a-plasmoid/; `/og/home.png`, `/og/study.png`, `/og/explainers.png` return 200. Facebook scrape API needs an access token → Derek clicks **Scrape Again** at https://developers.facebook.com/tools/debug/.
- **Plan:** `docs/EXPLAINER-PLAN.md` (8 proposed explainers, not built).
- **GoatCounter:** JSON API at `https://plasmoidx.goatcounter.com/api/v0` (Bearer token, 4 req/s). Weekly summary needs Derek to create an API key (user menu → API) with stats read permission, stored as a secret.

### 2026-10-10 — 8 explainers + perf/a11y
- Shipped 8 explainers (see docs/EXPLAINER-PLAN.md) under /explainers/; inline CSS via scripts/inline-css.mjs; Study labs lazy-load near viewport; WOFF2 font; ARIA chip-list fix. Commits 6451f74, 9b68392 (deployed via Actions).
- Live Lighthouse: Study mobile TBT ~230→~40 ms; scores vary 88–100 with host response time. A11y/BP/SEO 100.
- Search Console verified (token in repo variable NEXT_PUBLIC_GSC_VERIFICATION); sitemap submitted. GoatCounter live; weekly summary routine Mondays 8:04 AM ET via box env GOATCOUNTER_API_KEY.
- Open: per-explainer OG images (`npm run og`); Facebook Scrape Again for new pages.

### 2026-10-10 — Deploy via GitHub Actions
- Box can't reach SFTP port 21098 (outbound block). Added manual-only workflow `.github/workflows/deploy.yml` + `scripts/sftp-deploy.py`; SFTP password lives only in repo secret `SFTP_PASSWORD`.
- Deploy: `gh workflow run deploy.yml -R watsdr/plasmoidx` (or Actions tab → Run workflow). First run uploaded 138 files; SEO/analytics/explainers/stats commit ddcd5fb is live.
- Open: verify Google Search Console (meta tag via NEXT_PUBLIC_GSC_VERIFICATION or HTML file) and submit sitemap; re-run live Lighthouse; refresh share cards in Facebook/X debuggers.

### 2026-10-10 — SEO, analytics, explainers, OG cards, /stats/
- **Analytics:** `src/components/Analytics.tsx` injects GoatCounter `count.js` after `load` + idle; only on plasmoidx.com hostnames (local/Lighthouse runs don't count). Code from `NEXT_PUBLIC_GOATCOUNTER_CODE` (default `plasmoidx`). Privacy note added on `/sources/#privacy`.
- **SEO:** `src/app/sitemap.ts` + `src/app/robots.ts` (replaced static `public/sitemap.xml` / `robots.txt`); routes listed in `src/lib/seo.ts` `SITEMAP_ROUTES`. `/stats/` excluded + disallowed; `/learn/` `/contact/` aliases stay noindex and out of sitemap. `pageMeta()` helper gives every page a canonical, unique title/description, OG + Twitter card. Optional `NEXT_PUBLIC_GSC_VERIFICATION` → `<meta name="google-site-verification">`.
- **JSON-LD:** Organization + WebSite on Home; LearningResource on Study; FAQPage on FAQ; Article on each explainer (removed old site-wide block from layout).
- **Explainers (new):** `/explainers/`, `/explainers/what-is-a-plasmoid/`, `/explainers/plasmoid-vs-plasma/`, `/explainers/thunderstorm-generator/`, `/explainers/msaart/` — content in `src/lib/explainers.ts`, each block labeled Measured / Inventor claim / Plain definition. Linked from Study header, footer, and the command palette.
- **OG images:** `npm run og` (`scripts/og-images.mjs`, headless Chrome) → `public/og/<section>.png` 1200×630, committed. Re-run after copy changes; not part of `npm run build`.
- **/stats/:** private noindex page linking GoatCounter + Search Console with plain-English meanings of each number (links, not iframes — GoatCounter embeds need a public dashboard).
- Lab Lighthouse (local `serve`, no prod headers): desktop 100/100/100/100; mobile Home 98–99, Study 95–96 Perf with A11y/BP/SEO 100 — same as pre-change baseline measured the same way, so it's a local-env gap, not a regression. Re-check on live after deploy.
- Not deployed (Derek deploys).

### 2026-09-21 — Ready Grok paste (image weight)
- Filled `briefs/PASTE_TO_GROK.md` **Current task** with Home image weight pass (WebP/AVIF + build + SFTP + HANDOFF update).
- Git sync already on `main` (handoff hygiene commits); next code priority is image weight.

### 2026-09-21 — Standing handoff hygiene confirmed
- Derek confirmed: **HANDOFF.md updates are required** after every Plasmoid X ship or session end.
- Added explicit Session hygiene checklist (agent + Derek). Skill `plasmoidx-grok-handoff` updated to match.

### 2026-09-21 — Handoff process created
- Added `HANDOFF.md`, `AGENTS.md`, `briefs/PASTE_TO_GROK.md`, shared skill `plasmoidx-grok-handoff`.
- Live site already at Lighthouse 100s after A–E polish deploy.

### 2026-09-21 — Motion splash + a11y/perf batches
- Scrollytelling, palette, Search, OG, `.htaccess`, idle-defer, Soft Lift, contrast, nav cues; SFTP redeploys throughout.

### 2026-10-11 (evening) — Newsletter signup live
- Buttondown username `plasmoidx`; repo variable NEXT_PUBLIC_NEWSLETTER_ACTION passed to build in deploy.yml. Signup block live on explainers + Home. Social cards/videos in /workspace/plasmoidx-social (not in repo; regenerate with scripts/social-cards.mjs). Cloudflare setup steps sent to Derek; awaiting "Active".

## Ship note — 2026-10-27
- Shipped b02dcae (theme-dedupe): the default theme now follows System (prefers-color-scheme) for new visitors; duplicate diagrams removed (DeviceBeatsLab gone, a single Alpha–Omega ladder on Study). Deployed via run 40620353977; 13 stale files pruned.
- PR #1 merged (a1f9b43): Dependabot config added.
- PR #2 is still open, waiting for Derek's review. Do not merge it without his approval.

## 2026-10-31 — Security headers shipped
- PR #8 squash-merged as 1511d70; deployed via deploy.yml run 41201064281 (success, default prune limit 50, 2 stale _next files deleted).
- Live: X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy, CSP-Report-Only. /, /device/, /study/ and _next assets 200.
- Next: watch CSP report-only for violations before enforcing.
