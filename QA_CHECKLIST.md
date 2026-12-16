# V2.1.2 review and validation checklist

## Prior V2.0 baseline checks (not all rerun in V2.1)

The prior V2.0 review reported 68 Chromium assertions passed using its release HTML, CSS and JavaScript inlined into a test page. Browser navigation to both localhost and an intercepted HTTPS test origin was blocked by the environment. Storage, microphone and speech recognition events were simulated. Download contents were checked through generated Blob payloads, not a real filesystem download. This is not hosted QA or accessibility certification.

Coverage:

- All five primary pages and the browser user manual initialized; no observed JavaScript runtime errors.
- Primary pages had no horizontal page overflow at 320, 390, 768 and 1440 CSS pixels.
- Shared 40-competency, 11-track and 120-base-question data; filtering and exact/general AI prompts.
- Unscored motivation, blank-answer prevention, question-variant isolation, edit invalidation, stale prompt blocking, AI score parsing, stage and full-mock completion, duplicate prevention and progress rendering.
- Simulated persistence, backup payload, import restoration and invalid backup rejection.
- Scorecard evidence requirement, score invalidation, candidate change protection, private pack loading and escaped markup, CSV formula neutralization.
- Simulated recording, transcription, recognition restart, audio element creation, track stop on stage navigation and isolation of late speech callbacks.
- Relative HTML resource links resolved to files in the release directory. Text scan found no institution-specific branding strings in the release files.

## V2.1 checks completed

Chromium tests using inlined release HTML, CSS and JavaScript and a simulated localStorage object passed for the following workflows. File and HTTPS navigation were blocked by the environment. No page errors were observed during these tests.

- Homepage and practice page initialization; desktop and mobile preview rendering.
- Quick practice: typed answer, four review selections, rating, save, session summary and retry.
- Saved draft restoration using a new page with the simulated storage snapshot.
- Five-question focused session, previous/skip navigation, Interview mode hiding metrics until review.
- Optional AI score extraction using a synthetic response, and rating invalidation after answer edits.
- Full mock: exactly one visible question, previous/next, Interview mode, stage rating/save and edit invalidation.
- Quick practice backup rejection and replacement import using test JSON.
- Prep playbook question library links and scorecard/FAQ initialization.
- No horizontal overflow on the mobile practice and mock views tested.

Not rerun in V2.1: exhaustive baseline regression tests, actual microphone capture, actual browser persistence, real clipboard/download behavior, external AI service behavior, formal accessibility testing and real user outcome validation. The new quick/focused recording implementation requires live microphone testing; full mock and quick/focused progress are intentionally separate.

## V2.1.1 release checks

152 targeted static and Chromium assertions passed for V2.1.1: local relative links, canonical URLs, attribution, all seven page initializations, visible footers, 320px overflow checks, practice and playbook prompt attribution, scorecard text/CSV attribution and formula protection, print footer visibility, mock coach summary, JSON backup schema and release metadata, and practice draft preservation. All five JavaScript files passed Node syntax checks. No runtime errors were observed during these checks. Browser file navigation was blocked; tests used inlined release resources, simulated localStorage and clipboard, and captured Blob contents. Actual hosted deployment, live recording, real downloads, clipboard permissions, full regression and formal accessibility tests remain pending. Prior V2.0 and V2.1 checks are historical, not new regression results.

## Hosted peer review gates (not yet verified)

- [ ] Confirm rights to reuse supplied definitions and question bank; confirm approved review audience and distribution location.
- [ ] Back up original repo and export any existing practice records; preserve legally required notices.
- [ ] Deploy all 19 files to the new `interview-competency` repository or a staging location; verify all navigation and help links.
- [ ] Check microphone permission allow/deny, natural pauses, long answers, stop, playback, recognition failure and navigation while requesting permission.
- [ ] Verify typed fallback in browsers without speech recognition. Test Chrome, Edge, Safari and Firefox on desktop/mobile as applicable.
- [ ] Verify local storage across reloads, browser restarts, private browsing and quota failures; verify actual file download and re-import.
- [ ] Test real AI prompts with several providers; check score parsing, missing scores, contradictory scores, source labeling and stale feedback warnings.
- [ ] Confirm all four stages, different variants and peer scorecard exports with representative tracks.
- [ ] Test private packs with authorized sample data only; verify no private question text appears in text, CSV or printed output.
- [ ] Test keyboard-only navigation, screen reader announcements, contrast, zoom, focus and touch targets. Target WCAG 2.2 AA; no compliance claim yet.
- [ ] Have peer reviewers assess usefulness, usability, rubric fairness and clarity. Validate the rubric with human coaches before making any effectiveness claim.
- [ ] Resolve critical defects before broader distribution. A public GitHub Pages URL is not a private review environment.

## Scope boundaries

This is a competency interview practice and review toolkit. It is not a validated hiring assessment, does not implement an independent CARL story bank, and does not modify the existing TMAY tool or live repository. The new scoring rubric and storage keys deliberately do not migrate old scores. Legacy branded downloads are not included or linked; if they remain in the existing public repository, they remain accessible until separately archived or removed with authorization.

---

**Career Studio | Competency Interview Toolkit V2.1.2**  
Created by Cory Burk · © 2026 Cory Burk  
https://coryjburk.github.io/interview-competency/  
For career development and interview preparation. Coaching scores are not validated hiring assessments.

## V2.1.2 reliability release

- Confirm the correct `.gitignore` and `.nojekyll` filenames; prior browser uploads may have renamed them to `download` and `download (1)`.
- Force storage writes to fail: a persistent warning must remain visible; quick review and mock run messages must not claim persistence. Export in-memory data before leaving.
- Verify manual self/peer scores cannot be labeled AI merely by typing a provider name. Apply a returned response with a recognized score; switch to manual review and confirm the AI label is removed.
- Verify returned feedback cards escape markup and retain the original response. Test missing/duplicate scores and stale prompts.
- Verify Resume practice with and without a stored session.
- Check legacy arbitrary provider labels are separated as unverified.
- Hosted storage, microphone, real AI, cross-browser and accessibility testing remain required.

**Completed V2.1.2 checks:** 59 targeted Chromium assertions passed using inlined resources, simulated localStorage and injected query parameters for resume. Tested seven page initializations, horizontal overflow at 320/390/1440px, save failure/recovery, resume, self/peer/AI labels, duplicate score rejection, escaped feedback, and mock/scorecard warnings. No observed JavaScript runtime errors. All five JavaScript files passed syntax checks. Relative HTML resources and seven versioned footers were verified. Localhost navigation was blocked; no hosted or live microphone test was performed.
