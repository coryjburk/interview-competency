# Career Studio | Coaching experience refinement

Target: existing V2.1.2 peer review candidate, `coryjburk/interview-competency`.

This is a targeted patch, not a full version migration. Existing release metadata, rubric, storage keys, backup schemas, question bank, attribution, and distribution restrictions are unchanged. No new backend or dependency is required.

## Upload and rollback

1. Export existing practice and mock backups from the site. Back up the current repository or create a staging branch before replacing files.
2. Extract the ZIP. Upload the five files inside it to the repository root together. Replace `practice.html` and `mock_interview.html`; add `coaching-refinement.js`, `coaching-refinement.css`, and this QA document. Do not upload the ZIP itself or delete other files.
3. Commit to a review branch if possible. If you upload to the Pages publishing branch, the changes may go live automatically. Wait for Pages deployment, then hard refresh the browser.
4. Run the hosted checklist below. If a critical defect appears, revert the upload commit. Alternatively, restore the original two HTML files and remove the two new coaching assets. Existing data keys and schemas are unchanged.

## User-facing changes

- Quick/focused practice review has three steps: check evidence, rate evidence, and choose the next step. The four original prompts and rating requirements are retained. Evidence coverage counts are not a validated score. The next-improvement guidance is shown immediately after the checklist. Assessment source and optional reflection are collapsible; external AI coaching remains available.
- `Save & retry this question` validates and saves the current review using the existing controller, then opens a fresh response to the identical question within the same session. If already saved, `Retry this question` uses existing deduplication. Other focused-session drafts and the current question position remain unchanged. The previous saved attempt can be expanded above the new answer. Audio is temporary and not retained as part of the saved review.
- The existing Next/Finish action is enabled after a review is saved. Skip remains available for unreviewed drafts. A retry requires a complete review to protect previous answers. A storage failure retains the review in memory only and warns the user to export before leaving.
- Full mock: scored competency questions have a link to quick practice with the same track, competency and variant selected. Click Start practice to begin. The mock answer remains intact. Existing quick/focused drafts still trigger the original replacement confirmation. Motivation questions remain unscored and do not have this link. Mock and quick/focused histories remain separate.
- Review heading and answer focus are managed when opening review or retrying. Existing labeled controls are preserved; new review controls use native HTML elements. Review coverage has a status announcement. The new review layout stacks at narrow widths.

## Validation completed for this patch (2026-12-30)

- Retrieved and inspected current `main` source through GitHub, including `practice.js`, `mock.js`, both HTML pages, `style.css`, and the existing QA/README. The original HTML copies were verified against GitHub blob SHA-1 hashes before adding only the stylesheet and script references: practice `3a58dc9f3a8850bf316857d6d9d188b28718e6b2`; mock `e3adc7bb3d712f5eb3696f2fe6de1b9ece579989`.
- New JavaScript passed Node syntax validation.
- 29 isolated Chromium assertions passed using the replacement practice HTML, new CSS/JS, a representative controller and baseline style fixture, and a mock question fixture. These covered review gating, focus, coverage, exact question identity, focused-session context, prior attempt retention, deduplication, resume, simulated storage failure, panel overflow at 320/390/768/1440px, original controls, mock link identity and duplicate prevention. No runtime errors in the practice fixture.
- This was NOT a full integration test: the container could not clone the repository or reach the hosted website. The full original JS/CSS and question bank were inspected through the GitHub connector but were not loaded together in Chromium. Actual hosted behavior, real microphone/clipboard/storage, external AI, cross-browser behavior, screen readers, and WCAG conformance remain unverified. The existing QA_CHECKLIST.md remains in force; do not treat these isolated assertions as a replacement for it.

## Hosted acceptance checklist (run before broad promotion)

### Baseline and navigation
- [ ] Verify all seven pages load over HTTPS, all navigation/help links work, and there are no console errors or missing assets.
- [ ] Check the new review stylesheet and script return HTTP 200 and load after the original assets. Hard refresh after deployment.
- [ ] Verify quick practice, focused practice, playbook, full mock, scorecard, FAQ and manual still initialize.

### Quick and focused practice
- [ ] Start quick practice; enter a typed answer; open review. Keyboard focus lands on the review heading. Empty answers cannot be reviewed.
- [ ] Select Yes/Needs work on all four prompts. Coverage reflects reviewed and Yes counts. Advice is shown before rating. Missing prompts or rating prevent saving and retrying.
- [ ] Choose Self review, Peer review and optional AI separately. Source remains accurately labeled; all four prompts and a valid rating are required. AI feedback parsing and stale-response checks remain intact.
- [ ] Enter a reflection; Save & retry. Verify exact same question, role, competency and interview mode; answer and current score/checks are reset; previous saved attempt appears and history retains it.
- [ ] Save a second attempt. Compare same-question progress only for the same feedback source and rubric. Retrying an unchanged saved review does not duplicate it.
- [ ] Repeat in a 3-5 question focused session; confirm other drafts, question position and session settings remain intact. Previous, Next, Skip, Finish and Resume behave as expected. Progress bar reflects the current saved state.
- [ ] Edit a saved answer; verify score and AI feedback invalidate and earlier saved review stays intact. Edit a reflection after saving and verify Save & retry correctly updates.
- [ ] Reload and resume; verify saved reviews and draft survive. Export/re-import the existing backup schema. Simulate storage failure; confirm in-tab warning and export option.

### Mock and scorecard
- [ ] Test all four mock stages. Verify exact-question link for a scored competency, including a nondefault variant and role override. Start quick practice and compare exact wording. Return to mock and verify its answer is unchanged.
- [ ] Verify motivation remains unscored and no retry link is shown for motivation. Confirm Interview mode hides review/link until revealed.
- [ ] Verify stage/full save, progress, AI prompt, feedback and scorecard exports remain functional. Do not use confidential test data.

### Accessibility and compatibility
- [ ] Keyboard-only: Tab and Shift+Tab through review, selects, disclosures, Save, Retry, Skip and Next. Enter/Space operate native controls. Focus remains visible and moves to the review heading and retry answer as expected.
- [ ] Screen reader: confirm question, review heading, prompt labels, rating, source, coverage announcement and retry help are understandable. Check no hidden controls enter the tab order.
- [ ] Check text and focus contrast, 200% zoom, 320px reflow, mobile portrait/landscape and touch targets. No clipped content or horizontal page overflow.
- [ ] Test Chrome, Edge, Safari and Firefox as applicable; verify typed fallback, actual microphone allow/deny, speech recognition interruption, stop/playback, and navigation during permission requests.
- [ ] Verify actual clipboard, download, backup restore, private browsing, browser restart and storage quota behavior.
- [ ] Confirm rights to reuse content and authorized distribution before broad promotion. Public GitHub Pages is not a private review environment.

## Release gate

Keep this patch a review candidate until the hosted checklist is complete and critical defects are resolved. No accessibility certification or validated hiring assessment claim is made. See the original QA_CHECKLIST.md for the broader historical test record.

Created by Cory Burk | Career Studio | Copyright 2026 Cory Burk.
