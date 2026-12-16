# Career Studio | Competency Interview Toolkit

**V2.1.2 peer review candidate · Created by Cory Burk · Modern Career Coach**

Prepare evidence, not scripts. A free, account-free, browser-based toolkit for learning about competency interviews, practicing an illustrative four-stage interview, and reviewing answers with a peer or coach. External AI is optional. No application backend, API key, analytics integration, build step or third-party JavaScript dependency is required.

**Release status:** Review candidate, not approved for broad public distribution. This package adapts the supplied previous toolkit; it has not been deployed. Confirm rights to reuse the supplied competency definitions, question bank and other materials before redistribution. Creator attribution is not a legal determination of ownership or a license grant.

## Quick start

- **Resume practice** on the homepage opens the current quick/focused draft, if available. If none exists, the practice setup opens.
- If a persistent storage warning appears, export before leaving. A failed save retains changes only in the current tab; it does not guarantee browser persistence.

- Open `index.html` from the complete extracted folder. The hosted HTTPS version is preferred for microphone and clipboard features.
- Choose **Quick practice** (one question), **Focused practice** (3–5 questions), **Prep playbook**, **Full mock interview**, or **Scorecard**. See [User manual](USER_MANUAL.md) and [FAQ](faq.html).
- Intended deployment: [interview-competency](https://coryjburk.github.io/interview-competency/) after review and approval. The original live version remains unchanged by this package.

## Product scope

| Experience | Purpose |
|---|---|
| Prep playbook | CARL (Challenge, Action, Result, Learning), Tell then Show, illustrative interview stages, evidence anchors, role explorer, searchable practice questions and optional interactive AI prompt |
| Quick / focused practice | One-question workflow, optional interview mode, saved drafts, CARL or situational self-review, optional AI feedback, question-specific progress and recommendations |
| Mock interview | Eleven tracks, four stages, stable question variants, typed answers, optional speech recognition and temporary audio playback, text analytics, self/peer ratings, optional AI prompt and feedback, saved stage/full runs, charts and competency trends |
| Scorecard | Structured peer/reviewer evidence notes, shared four-point anchors, practice priorities, optional private question pack, review flags, text/CSV/print exports |
| Help | FAQ, privacy, limitations and user manual |

A separate CARL story-bank application is intentionally outside this release. The supplied 40 competencies, 120 base questions, 22 screening questions and 24 core-track question overrides are retained for review. Role maps are illustrative; no claim is made that employers use these exact questions or stages.

## Scoring policy

`competency-evidence-v2.0` is the shared rubric in `retired_bank.js`. It measures the evidence in a response, not a person's capability or likelihood of being hired. The four levels are insufficient, developing, strong and exceptional evidence. Motivation is unscored across the mock and scorecard. Hypothetical questions are assessed on reasoning, assumptions and expected outcomes, not invented historical results. Qualitative evidence is acceptable.

The average is `sum(scored values) / (4 × count of scored values) × 100`, rounded to the nearest integer. A 3/4 is 75% of the scale, not a 75% probability of success. Partial averages are explicitly marked. Complete stage/full mock saves require a nonempty answer and score for every selected competency question, with one consistent feedback source. The scorecard requires evidence notes before scoring. Priorities and flags are coaching signals only. There are no automatic advance/decline rules or validated selection thresholds.

## Repository layout

| File | Purpose |
|---|---|
| `index.html` | New toolkit landing page |
| `student_playbook.html` | Candidate preparation |
| `practice.html`, `practice.js` | Quick/focused practice, self-review and individual question progress |
| `mock_interview.html`, `mock.js` | Full mock practice and progress |
| `scorecard.html`, `scorecard.js` | Peer/reviewer scorecard (formerly the root page) |
| `retired_bank.js` | Shared competency definitions, questions, role maps and rubric |
| `common.js`, `style.css`, `favicon.svg` | Shared utilities and brand |
| `faq.html`, `user_manual.html`, `USER_MANUAL.md` | Help and documentation |
| `README.md`, `QA_CHECKLIST.md` | Maintainer guidance and validation |
| `.gitignore`, `.nojekyll` | Private pack exclusion pattern and static Pages configuration |

## Deployment and rollback

**Target repository:** [coryjburk/interview-competency](https://github.com/coryjburk/interview-competency)  
**Expected Pages URL:** [https://coryjburk.github.io/interview-competency/](https://coryjburk.github.io/interview-competency/)

1. Keep the original `competency-interview` repository unchanged. Back up the new repository if it already contains files. Confirm reuse and redistribution permissions before sharing or deploying.
2. Extract the V2.1.2 ZIP. Upload all 19 files at the root of the new repository, replacing the earlier standalone FAQ `index.html` and README. Do not upload the ZIP itself or the enclosing directory. Include `.gitignore` and `.nojekyll` (hidden files may require showing hidden files or using Git). If GitHub shows `download` and `download (1)` from the prior upload, rename them to `.gitignore` and `.nojekyll` respectively, or remove the redundant files after confirming the correctly named versions exist. Never manually upload a private pack.
3. `index.html` is the toolkit homepage; `faq.html` is the FAQ. Do not rename either. Do not copy the old institution-branded documents or private question packs. `.gitignore` is not a security boundary and does not protect web uploads or already tracked files.
4. In Settings > Pages, choose Deploy from a branch, `main`, `/ (root)`, and save. If using a staging branch, test before promoting. Run the hosted QA checklist; roll back the new repo to its saved version if needed.
5. A public Pages URL is not access-controlled. For nonpublic peer testing, distribute the ZIP through an approved restricted channel rather than relying on an unlisted link.

## Data and compatibility

V2.1.2 is a reliability and usability update to V2.1.1. It preserves the rubric, storage keys and backup schema versions, adds persistent storage-failure warnings, separates manual and AI ratings, and adds homepage Resume practice and returned-feedback cards. Prior arbitrary provider labels are retained as Legacy (unverified), not mixed with newly labeled AI results. GitHub Pages project paths under the same hostname share an origin, so localStorage is not isolated by repository path. Export existing data first; other builds using the same keys can share data. The pre-V2 original uses different keys.

V2.0 storage keys retained: `career-studio-competency-mock-v2` and `career-studio-competency-scorecard-v2`. Pre-V2 storage is not read or deleted. V2.1 adds `career-studio-competency-quick-v2.1` for quick/focused drafts and reviews. Existing V2.0 mock and scorecard records retain their original keys and rubric. Legacy backups are **not automatically migrated** because question identities and scoring rules changed. Keep them separately; do not compare legacy scores with V2.0 scores.

Mock state stores track, stage, source, selected variants, answer records, stage feedback and saved runs. Stable question keys are `role|stage|competency|variant` (motivation uses a separate key). Switching variants preserves the original answer under its own key; editing text invalidates its score. AI prompt snapshots are checked before applying returned scores. AI score parsing recognizes lines `Qn: X/4`; review recognized scores; request a corrected AI response for missing scores or use a separately labeled self/peer review. The application cannot verify the provenance or quality of external AI responses.

Mock export format: `{ "tool": "career-studio-competency", "version": 2, "state": {...} }`. Import validates recognized IDs, score ranges, dates, source, rubric and complete run structure; skips invalid entries, rejects files over 10 MB, and requires confirmation before replacing current data. Export contains transcripts and feedback, not audio. Runs are deduplicated on unchanged content. Charts filter by track, stage and source; question difficulty can still vary. The V2.1 mock displays one question at a time, with optional hidden hints and a recommendation from the latest filtered run. The current question cursor resets when the stage or page changes; answers persist.

Quick/focused practice stores one resumable session plus saved question reviews. Backups use `{ "tool": "career-studio-competency-practice", "version": 1, "state": {...} }`; import replaces this store only. Saved reviews require an answer, all four self-review prompts, a rating and a feedback source. Manual ratings are Self review or Peer review. An AI rating requires a returned response with a unique recognized score and a provider/model label. Switching to a manual rating clears the current AI rating. Returned labeled feedback excerpts are displayed alongside the full response. A changed answer clears its current rating and feedback but does not alter previously saved reviews. The dashboard groups by track and competency, filters by source and reports change only for repeat attempts on the same question and rubric. Quick/focused and full mock histories remain separate to avoid misleading cross-mode comparisons. Focused sets of four or five may include related role questions when the selected competency has only three.

Scorecard practice evidence autosaves locally when storage works. Private pack sessions keep evidence and questions in memory only; export before leaving. Changing question source or candidate clears existing evidence after confirmation. CSV cells that could be interpreted as spreadsheet formulas are prefixed with an apostrophe. Private question text is excluded from text/CSV and print views. Review notes may still contain sensitive material.

### Private pack schema

Optional local JSON file, maximum 2 MB:

```json
{
  "competencies": {
    "Instills Trust": {"b1":"Behavioral question", "b2":"Alternate question", "s":"Situational question", "probes":"Optional guidance", "rf":"Optional review signals", "ss":"Optional strong signals"}
  },
  "screens": {"core":["Motivation question"]}
}
```

Only recognized competencies and tracks are accepted; required question strings must be nonempty. Never commit a confidential pack. Use only authorized questions. The scorecard is a practice/review tool; any employment selection use requires independent job-related validation, accessibility, fairness and HR/legal review.

## Privacy and known limitations

No application backend or analytics. Browser speech recognition may transmit audio to the vendor; external AI receives the text the user pastes. Hosting services may process ordinary request metadata. Audio playback is temporary, memory-only, and not exported. Browser data is not encrypted by this application; site data clearing, private browsing, storage limits and eviction may erase it. Avoid confidential information, use aliases, and protect exports. See [FAQ](faq.html).

Speech recognition is browser-dependent and currently configured for English (US). The app attempts recovery after recognition interruptions, stops on navigation/visibility changes, and provides typed fallback. Timing is available only when a recording produced a transcript without a known interruption or manual edit. Word and filler counts are text estimates, not clinical or hiring measures.

## Branding and exports

All seven HTML pages have the same product footer, creator attribution, copyright notice, support links and canonical URLs. Printable pages retain a compact footer. Scorecard text and CSV exports, mock coach summaries and JSON backups carry release attribution; AI prompts request attribution in generated summaries, but external AI output is not guaranteed. CSV uses metadata columns and JSON adds `releaseMetadata` without changing the existing import schema.

## QA and next steps

See [QA checklist](QA_CHECKLIST.md). V2.1.2 targeted inlined Chromium checks cover storage failure, source integrity, returned feedback, resume and page initialization. Hosted microphone and storage behavior remain pending. V2.1.1 passed 152 targeted static and inlined Chromium assertions for links, page initialization, mobile overflow, footers and export attribution; all five JavaScript files passed syntax checks. These checks are not a full regression or hosted test. Prior V2.1 automated Chromium tests used inlined copies of the exact release files and simulated storage because browser navigation was blocked by the review environment. Actual hosted persistence, live microphone capture, clipboard permissions, real external AI outputs, cross-browser behavior and formal accessibility compliance remain unverified. The prior toolkit is not a validated assessment, and the revised rubric requires human calibration.

Next: review this package, verify rights, test on the hosted site with a small authorized peer group, then fix defects. Keep the separate CARL Interview Coach on hold until this toolkit is stable.

---

**Career Studio | Competency Interview Toolkit V2.1.2**  
Created by Cory Burk · © 2026 Cory Burk  
https://coryjburk.github.io/interview-competency/  
For career development and interview preparation. Coaching scores are not validated hiring assessments.
