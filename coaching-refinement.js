/* Career Studio | Coaching refinement for V2.1.2 | Copyright 2026 Cory Burk.
   Loaded after the existing page controller. Keeps its rubric, data keys and backup schema. */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const make = (tag, attrs = {}, text = '') => {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text) el.textContent = text;
    return el;
  };
  const put = (el, text) => { if (el && el.textContent !== text) el.textContent = text; };
  if (byId('session') && byId('question') && typeof current === 'function' && typeof saveReview === 'function') {
    const originalRender = render;
    const originalUpdate = update;
    function syncReview() {
      const button = byId('retry-current');
      if (!button || !data.session) return;
      const {s, a} = current();
      const reviewed = a.checks.filter(v => v !== null).length;
      const present = a.checks.filter(v => v === true).length;
      put(byId('review-coverage'), `${reviewed} of 4 prompts reviewed; ${present} marked Yes.`);
      put(button, a.saved ? 'Retry this question' : 'Save & retry this question');
      button.disabled = byId('save-review').disabled;
      put(byId('retry-help'), a.saved ? 'Your saved review stays in your history. Start a fresh answer to the same question.' : 'Complete the four prompts and evidence rating to save your review and retry in one step.');
      const pct = Math.round(s.ids.filter(k => s.entries[k]?.saved).length / s.ids.length * 100);
      byId('session-bar').setAttribute('aria-valuenow', String(pct));
      byId('session-bar').firstElementChild.style.width = pct + '%';
      const src = byId('source-summary');
      put(src, `Assessment source: ${a.source}`);
      const next = byId('next');
      next.disabled = !a.saved;
      byId('review').setAttribute('aria-expanded', String(!byId('review-panel').hidden));
    }
    function retryCurrent() {
      const {s, id, a} = current();
      if (byId('save-review').disabled) return;
      // Use the existing validation and deduplication, not a new scoring path.
      if (active) active.discard = true;
      stop();
      saveReview();
      if (!a.saved) return;
      // Do not reset a draft if a valid review was not retained.
      if (!data.runs.some(r => r.id === id && r.text === a.text && r.score === a.score && r.source === a.source)) {
        msg('The previous review could not be retained. Your answer has not been cleared.');
        return;
      }
      if (urls.has(id)) { URL.revokeObjectURL(urls.get(id)); urls.delete(id); }
      pending = null;
      s.entries[id] = entry();
      const ok = persist();
      render();
      msg(ok ? 'Previous review saved. Try the same question again.' : 'Previous review retained in this tab only. Export before leaving.');
      byId('answer').focus();
    }
    function enhancePractice() {
      const panel = byId('review-panel');
      if (!panel || byId('retry-current')) return;
      const {id, a} = current();
      const heading = panel.querySelector('h2');
      heading.id = 'review-heading'; heading.tabIndex = -1;
      heading.textContent = 'Review your answer';
      panel.setAttribute('aria-labelledby', heading.id);
      const intro = heading.nextElementSibling;
      intro.textContent = 'Check the evidence you included. Use the next improvement to make your answer stronger.';
      const checksEl = byId('checks');
      const evidenceTitle = make('h3', {}, '1. Check your evidence');
      checksEl.before(evidenceTitle);
      checksEl.setAttribute('role', 'group');
      evidenceTitle.id = 'evidence-heading';
      checksEl.setAttribute('aria-labelledby', evidenceTitle.id);
      for (const select of [...checksEl.querySelectorAll('select')]) {
        const label = checksEl.querySelector(`label[for="${select.id}"]`);
        const row = make('div', {class:'coaching-check-row'});
        label.before(row); row.append(label, select);
      }
      const coverage = make('p', {id:'review-coverage', class:'note', role:'status'});
      checksEl.after(coverage);
      const adviceEl = byId('advice');
      adviceEl.classList.add('coaching-advice');
      coverage.after(adviceEl);
      const ratingLabel = panel.querySelector('label[for="rating"]');
      ratingLabel.before(make('h3', {}, '2. Rate your evidence'));
      ratingLabel.textContent = 'Evidence rating (required to save)';
      const sourceLabel = panel.querySelector('label[for="source"]');
      const sourceSelect = byId('source');
      const sourceNote = sourceSelect.nextElementSibling;
      const sourceDetails = make('details', {class:'coaching-details'});
      sourceDetails.open = a.source !== 'Self review';
      sourceDetails.append(make('summary', {id:'source-summary'}), sourceLabel, sourceSelect, sourceNote);
      byId('anchor').after(sourceDetails);
      const reflectionLabel = panel.querySelector('label[for="reflection"]');
      const reflection = byId('reflection');
      const reflectionDetails = make('details', {class:'coaching-details'});
      reflectionDetails.open = !!a.reflection;
      reflectionLabel.before(reflectionDetails);
      reflectionDetails.append(make('summary', {}, 'Add a personal improvement note (optional)'), reflectionLabel, reflection);
      const save = byId('save-review');
      const actions = make('div', {class:'actions coaching-actions'});
      const retry = make('button', {type:'button', id:'retry-current', class:'btn', 'aria-describedby':'retry-help'});
      retry.onclick = retryCurrent;
      save.before(make('h3', {}, '3. Choose your next step'), actions);
      actions.append(save, retry);
      const help = make('p', {id:'retry-help', class:'note'});
      actions.after(help);
      const prev = [...data.runs].reverse().find(r => r.id === id && (!a.saved || r.text !== a.text || r.score !== a.score || r.source !== a.source));
      if (prev) {
        const details = make('details', {class:'coaching-details coaching-previous'});
        details.append(make('summary', {}, 'View previous saved attempt'), make('p', {class:'note'}, `Previous evidence rating: ${prev.score}/4 (${prev.source}). Compare ratings only when the feedback source is the same.`), make('pre', {}, prev.text));
        if (prev.reflection) details.append(make('p', {}, `Your previous improvement note: ${prev.reflection}`));
        else details.append(make('p', {}, advice(current().q, prev)));
        const answerLabel = panel.parentElement.querySelector('label[for="answer"]');
        answerLabel.before(details);
      }
      reflection.addEventListener('input', syncReview);
      byId('review').setAttribute('aria-controls', 'review-panel');
      byId('review').addEventListener('click', () => { if (!panel.hidden) heading.focus(); });
      syncReview();
    }
    update = function () { originalUpdate(); syncReview(); };
    render = function () { originalRender(); enhancePractice(); };
    // The original resume button captured the original render function before this script loaded.
    byId('resume').onclick = () => render();
    if (!byId('session').hidden) enhancePractice();
  } else if (byId('questions') && typeof selected === 'function' && typeof answer === 'function') {
    // A full mock is a snapshot of a stage. Practice an identical scored question separately
    // instead of clearing the mock answer or changing its scoring/history model.
    const originalShow = showQuestion;
    function enhanceMock() {
      for (const el of byId('questions').querySelectorAll('[data-id]')) {
        if (el.querySelector('.coaching-mock-link')) continue;
        const q = allQ.get(el.dataset.id);
        if (!q?.comp) continue;
        const review = el.querySelector('.mock-review');
        const group = make('div', {class:'coaching-mock-link'});
        const params = new URLSearchParams({mode:'quick', track:state.role, comp:q.comp, variant:String(q.variant)});
        const link = make('a', {class:'btn', href:'practice.html?' + params.toString()}, 'Practice this exact question again');
        group.append(link, make('p', {class:'note'}, 'Opens quick practice with this question selected. Your mock answer stays unchanged. Quick practice history is separate.'));
        review.append(group);
      }
    }
    showQuestion = function () { originalShow(); enhanceMock(); };
    byId('mock-interview-mode').onchange = () => showQuestion();
    enhanceMock();
  }
})();
