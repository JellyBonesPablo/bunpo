(() => {
  'use strict';

  // ── Data ──────────────────────────────────────────────────────────────
  const LESSONS = (window.LESSONS || []).slice().sort((a, b) => a.n - b.n);
  const byN = Object.fromEntries(LESSONS.map((l) => [l.n, l]));

  function parseGrammar(txt) {
    const pts = [];
    let cur = null;
    for (let line of txt.split('\n')) {
      line = line.trim();
      if (!line) continue;
      if (line.startsWith('# ')) {
        const [p, m] = line.slice(2).split(' | ');
        cur = { p: p.trim(), m: (m || '').trim(), notes: [], ex: [] };
        pts.push(cur);
      } else if (line.startsWith('> ') && cur) {
        const [jp, en] = line.slice(2).split(' = ');
        cur.ex.push({ jp: jp.trim(), en: (en || '').trim() });
      } else if (cur) cur.notes.push(line);
    }
    return pts;
  }

  function parseExercises(txt, n) {
    return txt.split('\n').map((s) => s.trim()).filter(Boolean).map((line, i) => {
      let note = '';
      const at = line.indexOf(' @ ');
      if (at >= 0) { note = line.slice(at + 3).trim(); line = line.slice(0, at); }
      const f = line.split('|');
      const base = { id: `${n}-${i}`, lesson: n, type: f[0], q: f[1], en: f[2], note };
      if (f[0] === 'c') return { ...base, answer: f[3], options: f.slice(3) };
      if (f[0] === 'o') {
        const tokens = f[1].split('/');
        return { ...base, q: '', tokens, answers: [tokens.join(''), ...(f[3] ? f[3].split(';') : [])] };
      }
      return { ...base, answers: (f[3] || '').split(';') };
    });
  }

  for (const l of LESSONS) {
    l.points = parseGrammar(l.grammar);
    l.exercises = parseExercises(l.ex, l.n);
  }

  // ── State ─────────────────────────────────────────────────────────────
  const KEY = 'bunpo-v1';
  const DEFAULT_SETTINGS = { romaji: true, english: true, count: 15, book: 1, cardsUrl: 'https://jellybonespablo.github.io/nihongo-cards/' };
  const state = (() => {
    let s = {};
    try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* fresh start */ }
    return { progress: s.progress || {}, settings: { ...DEFAULT_SETTINGS, ...(s.settings || {}) }, lastLesson: s.lastLesson || 0 };
  })();
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));

  // ── Helpers ───────────────────────────────────────────────────────────
  const app = document.getElementById('app');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  // Show blanks (＿＿ or （　）) as highlighted gaps.
  const showBlanks = (s) => esc(s).replace(/＿+|（　）/g, '<span class="blank"></span>');

  // Fill the gaps of a question with an answer ("A／B" fills two gaps).
  function fill(q, ans) {
    const parts = ans.split('／');
    let i = 0;
    return q.replace(/＿+|（　）/g, (m) => (i < parts.length ? parts[i++] : m));
  }
  // The sentence part of a question, without hints like （食べます） or (4).
  const sentenceOnly = (s) => s.replace(/（[^）]*）|\([^)]*\)/g, '').trim();

  function normalize(s) {
    s = s.normalize('NFKC').replace(/[\s。、,.!?！？「」『』･・]/g, '');
    return Kana.kataToHira(s);
  }
  function userText(raw) {
    return state.settings.romaji && Kana.hasRomaji(raw) ? Kana.toHiragana(raw) : raw;
  }
  const matches = (raw, answers) => {
    const u = normalize(userText(raw));
    return u.length > 0 && answers.some((a) => normalize(a) === u);
  };

  // Japanese text-to-speech, if the device has a Japanese voice.
  let jaVoice = null;
  function loadVoice() { jaVoice = (speechSynthesis.getVoices() || []).find((v) => /^ja/i.test(v.lang)) || null; }
  if ('speechSynthesis' in window) { loadVoice(); speechSynthesis.onvoiceschanged = loadVoice; }
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[［］]/g, '').replace(/―/g, '。'));
    u.lang = 'ja-JP';
    if (jaVoice) u.voice = jaVoice;
    u.rate = 0.9;
    speechSynthesis.speak(u);
  }
  const sayBtn = (text) => `<button class="say" data-say="${esc(text)}" aria-label="Listen">🔊</button>`;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say); }
  });

  const scoreClass = (p) => (p >= 80 ? 'good' : p >= 50 ? 'ok' : 'low');

  // ── Routing ───────────────────────────────────────────────────────────
  const titleEl = document.getElementById('title');
  const backBtn = document.getElementById('backBtn');
  backBtn.addEventListener('click', () => {
    if (history.length > 1) history.back(); else location.hash = '#/';
  });

  let quiz = null; // the session in progress

  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const tab = parts[0] === 'lesson' || parts[0] === 'quiz' || parts[0] === '' ? 'home' : parts[0];
    document.querySelectorAll('#tabs a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab));
    backBtn.hidden = !(parts[0] === 'lesson' || parts[0] === 'quiz');
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    window.scrollTo(0, 0);
    if (parts[0] === 'lesson' && byN[parts[1]]) return renderLesson(byN[parts[1]]);
    if (parts[0] === 'quiz' && quiz) return renderQuestion();
    if (parts[0] === 'review') return renderReview();
    if (parts[0] === 'settings') return renderSettings();
    return renderHome();
  }
  window.addEventListener('hashchange', route);

  // ── Home: chapter list ────────────────────────────────────────────────
  function renderHome() {
    titleEl.textContent = 'Bunpō';
    const book = state.settings.book;
    const practiced = LESSONS.filter((l) => state.progress[l.n]);
    const avg = practiced.length ? Math.round(practiced.reduce((s, l) => s + state.progress[l.n].best, 0) / practiced.length) : 0;
    const last = byN[state.lastLesson];
    app.innerHTML = `
      <section class="card-panel summary">
        <div class="stat"><span>${practiced.length}<small>/50</small></span><label>Practised</label></div>
        <div class="stat"><span>${practiced.length ? avg + '%' : '–'}</span><label>Avg. best</label></div>
        <div class="stat"><span>${LESSONS.filter((l) => (state.progress[l.n] || {}).best >= 80).length}</span><label>Mastered</label></div>
      </section>
      ${last ? `<a class="continue card-panel" href="#/lesson/${last.n}"><span>Continue</span><b>第${last.n}課 ${esc(last.title)}</b><span class="chev">›</span></a>` : ''}
      <div class="segments" role="tablist">
        <button data-book="1" class="${book === 1 ? 'active' : ''}">Book I · 1–25</button>
        <button data-book="2" class="${book === 2 ? 'active' : ''}">Book II · 26–50</button>
      </div>
      <ul class="lesson-list">
        ${LESSONS.filter((l) => (book === 1 ? l.n <= 25 : l.n > 25)).map((l) => {
          const p = state.progress[l.n];
          return `<li><a href="#/lesson/${l.n}">
            <span class="num">${l.n}</span>
            <span class="lt"><b>${esc(l.title)}</b><small>${esc(l.topic)}</small></span>
            ${p ? `<span class="badge ${scoreClass(p.best)}">${p.best}%</span>` : '<span class="badge none">new</span>'}
          </a></li>`;
        }).join('')}
      </ul>
      ${state.settings.cardsUrl ? `<p class="hint center"><a href="${esc(state.settings.cardsUrl)}" target="_blank" rel="noopener">Open Nihongo Cards ↗</a> for vocab &amp; grammar flash cards</p>` : ''}`;
    app.querySelectorAll('[data-book]').forEach((b) => b.addEventListener('click', () => {
      state.settings.book = +b.dataset.book; save(); renderHome();
    }));
  }

  // ── Lesson: grammar overview ──────────────────────────────────────────
  function renderLesson(l) {
    state.lastLesson = l.n; save();
    titleEl.textContent = `第${l.n}課`;
    const p = state.progress[l.n];
    const drillNames = (l.drills || []).map((d) => Conj.DRILLS[d].label);
    const nQ = l.exercises.length + (l.drills || []).length * 4;
    app.innerHTML = `
      <section class="lesson-head">
        <div class="kicker">Lesson ${l.n} · Book ${l.n <= 25 ? 'I' : 'II'}</div>
        <h2 class="jp">${esc(l.title)}</h2>
        <p class="topic">${esc(l.topic)}</p>
        ${p ? `<p class="hint">Best score <b class="${scoreClass(p.best)}">${p.best}%</b> · practised ${p.times}×</p>` : ''}
      </section>
      <h3 class="section-label">Grammar points</h3>
      ${l.points.map((pt, i) => `
        <article class="card-panel point">
          <div class="pt-head"><span class="pt-num">${i + 1}</span><h4 class="jp">${esc(pt.p)}</h4></div>
          <p class="meaning">${esc(pt.m)}</p>
          ${pt.notes.map((n) => `<p class="note">${esc(n)}</p>`).join('')}
          ${pt.ex.map((e) => `<div class="example">${sayBtn(e.jp)}<div><div class="jp">${esc(e.jp)}</div><div class="en">${esc(e.en)}</div></div></div>`).join('')}
        </article>`).join('')}
      <section class="card-panel practice-cta">
        <div>
          <b>Practice lesson ${l.n}</b>
          <p class="hint">${nQ} questions: multiple choice, word order and fill-in${drillNames.length ? `, plus a ${esc(drillNames.join(', '))} drill` : ''}.</p>
        </div>
        <button class="primary" id="startPractice">Start</button>
      </section>
      <nav class="pager">
        ${byN[l.n - 1] ? `<a href="#/lesson/${l.n - 1}">‹ ${l.n - 1}. ${esc(byN[l.n - 1].title)}</a>` : '<span></span>'}
        ${byN[l.n + 1] ? `<a href="#/lesson/${l.n + 1}">${l.n + 1}. ${esc(byN[l.n + 1].title)} ›</a>` : '<span></span>'}
      </nav>`;
    document.getElementById('startPractice').addEventListener('click', () => startLessonQuiz(l));
  }

  // ── Quiz sessions ─────────────────────────────────────────────────────
  function startLessonQuiz(l) {
    const drills = (l.drills || []).flatMap((d) => Conj.make(d, 4));
    startQuiz({ title: `Lesson ${l.n}`, lessons: [l.n], questions: shuffle([...l.exercises, ...drills]), saveTo: l.n });
  }

  function startQuiz(opts) {
    if (!opts.questions.length) return;
    quiz = { ...opts, i: 0, correct: 0, missed: [], answered: false };
    if (location.hash === '#/quiz') renderQuestion(); else location.hash = '#/quiz';
  }

  const KIND = { c: 'Choose the right answer', o: 'Put the words in order', t: 'Type the answer' };

  function renderQuestion() {
    const q = quiz.questions[quiz.i];
    quiz.answered = false;
    titleEl.textContent = quiz.title;
    const pct = (quiz.i / quiz.questions.length) * 100;
    app.innerHTML = `
      <div class="quiz-top">
        <div class="progress"><div style="width:${pct}%"></div></div>
        <div class="qmeta"><span>${quiz.i + 1} / ${quiz.questions.length}</span><span>Lesson ${q.lesson}${q.drill ? ' · drill' : ''}</span><span>✓ ${quiz.correct}</span></div>
      </div>
      <section class="card-panel question">
        <div class="kind">${q.drill ? 'Conjugate' : KIND[q.type]}</div>
        ${q.type === 'o' ? '' : `<div class="qtext jp">${showBlanks(q.q)}</div>`}
        ${q.reading ? `<div class="reading jp">${esc(q.reading)}</div>` : ''}
        ${(state.settings.english || q.type === 'o' || q.drill) && q.en ? `<div class="qen">${esc(q.en)}</div>` : ''}
        <div id="answerArea"></div>
        <div id="feedback" class="feedback" hidden></div>
      </section>
      <div class="quiz-actions">
        <button class="ghost" id="quitBtn">End session</button>
        <button class="primary" id="nextBtn" hidden>Next ›</button>
      </div>`;
    const area = document.getElementById('answerArea');
    if (q.type === 'c') renderChoice(q, area);
    else if (q.type === 'o') renderOrder(q, area);
    else renderTyped(q, area);
    document.getElementById('nextBtn').addEventListener('click', next);
    document.getElementById('quitBtn').addEventListener('click', () => (quiz.i > 0 || quiz.answered ? showResults() : (location.hash = '#/')));
  }

  function renderChoice(q, area) {
    const opts = shuffle(q.options);
    area.innerHTML = `<div class="options">${opts.map((o, i) => `<button class="option jp" data-i="${i}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`;
    area.querySelectorAll('.option').forEach((b) => b.addEventListener('click', () => {
      if (quiz.answered) return;
      const pick = opts[+b.dataset.i];
      const ok = pick === q.answer;
      area.querySelectorAll('.option').forEach((x) => {
        x.disabled = true;
        if (opts[+x.dataset.i] === q.answer) x.classList.add('right');
      });
      if (!ok) b.classList.add('wrong');
      answered(q, ok, q.answer);
    }));
  }

  function renderOrder(q, area) {
    let bank = shuffle(q.tokens.map((t, i) => ({ t, i })));
    // Avoid presenting the tiles already in the right order.
    if (q.tokens.length > 2 && bank.every((x, k) => x.i === k)) bank = bank.slice(1).concat(bank[0]);
    let line = [];
    area.innerHTML = `<div class="slots jp" id="slots"></div><div class="bank jp" id="bank"></div>
      <div class="row"><button class="ghost" id="clearBtn">Clear</button><button class="primary" id="checkBtn" disabled>Check</button></div>`;
    const slots = area.querySelector('#slots');
    const bankEl = area.querySelector('#bank');
    const draw = () => {
      slots.innerHTML = line.length ? line.map((x, k) => `<button class="tile" data-k="${k}">${esc(x.t)}</button>`).join('') : '<span class="placeholder">Tap the words below in order</span>';
      bankEl.innerHTML = bank.map((x, k) => `<button class="tile" data-k="${k}">${esc(x.t)}</button>`).join('');
      area.querySelector('#checkBtn').disabled = bank.length > 0;
      slots.querySelectorAll('.tile').forEach((b) => b.addEventListener('click', () => { if (quiz.answered) return; bank.push(line.splice(+b.dataset.k, 1)[0]); draw(); }));
      bankEl.querySelectorAll('.tile').forEach((b) => b.addEventListener('click', () => { if (quiz.answered) return; line.push(bank.splice(+b.dataset.k, 1)[0]); draw(); }));
    };
    draw();
    area.querySelector('#clearBtn').addEventListener('click', () => { if (quiz.answered) return; bank = bank.concat(line); line = []; draw(); });
    area.querySelector('#checkBtn').addEventListener('click', () => {
      if (quiz.answered) return;
      const ok = q.answers.some((a) => normalize(a) === normalize(line.map((x) => x.t).join('')));
      slots.classList.add(ok ? 'right' : 'wrong');
      area.querySelector('.row').hidden = true;
      answered(q, ok, q.answers[0]);
    });
  }

  function renderTyped(q, area) {
    area.innerHTML = `
      <input id="typed" class="typed jp" type="text" lang="ja" autocomplete="off" autocapitalize="off" spellcheck="false"
        placeholder="${state.settings.romaji ? 'Type in kana or romaji' : 'Type in Japanese'}">
      <div class="preview jp" id="preview"></div>
      <div class="row"><button class="ghost" id="giveUp">Show answer</button><button class="primary" id="checkBtn">Check</button></div>`;
    const input = area.querySelector('#typed');
    const preview = area.querySelector('#preview');
    input.addEventListener('input', () => {
      preview.textContent = state.settings.romaji && Kana.hasRomaji(input.value) ? '→ ' + Kana.toHiragana(input.value) : '';
    });
    const check = (giveUp) => {
      if (quiz.answered) return;
      if (!giveUp && !input.value.trim()) { input.focus(); return; }
      const ok = !giveUp && matches(input.value, q.answers);
      input.disabled = true;
      input.classList.add(ok ? 'right' : 'wrong');
      area.querySelector('.row').hidden = true;
      answered(q, ok, q.answers[0], !giveUp && !ok);
    };
    area.querySelector('#checkBtn').addEventListener('click', () => check(false));
    area.querySelector('#giveUp').addEventListener('click', () => check(true));
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); check(false); } });
    setTimeout(() => input.focus(), 50);
  }

  function answered(q, ok, answer, allowOverride) {
    quiz.answered = true;
    if (ok) quiz.correct++; else quiz.missed.push(q);
    const fb = document.getElementById('feedback');
    let full;
    if (q.type === 'o') full = answer;
    else if (q.drill) full = answer;
    else full = sentenceOnly(fill(q.q, answer));
    const alts = q.drill ? q.answers.filter((a) => a !== answer).slice(0, 1) : [];
    fb.hidden = false;
    fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `
      <div class="verdict">${ok ? '✓ Correct!' : '✗ Not quite'}</div>
      <div class="full jp">${sayBtn(full)}<span>${esc(full)}</span></div>
      ${alts.length ? `<div class="hint">Also accepted: <span class="jp">${esc(alts.join('、'))}</span></div>` : ''}
      ${q.note ? `<p class="note">💡 ${esc(q.note)}</p>` : ''}
      ${allowOverride ? '<button class="link" id="overrideBtn">My answer was right too: count it</button>' : ''}`;
    const ob = document.getElementById('overrideBtn');
    if (ob) ob.addEventListener('click', () => {
      quiz.correct++; quiz.missed.pop(); ob.remove();
      fb.className = 'feedback ok'; fb.querySelector('.verdict').textContent = '✓ Counted as correct';
      document.querySelector('.qmeta span:last-child').textContent = '✓ ' + quiz.correct;
    });
    document.querySelector('.qmeta span:last-child').textContent = '✓ ' + quiz.correct;
    const nb = document.getElementById('nextBtn');
    nb.hidden = false;
    nb.textContent = quiz.i + 1 < quiz.questions.length ? 'Next ›' : 'See results';
    nb.focus({ preventScroll: true });
    fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function next() {
    if (quiz.i + 1 >= quiz.questions.length) return showResults();
    quiz.i++;
    renderQuestion();
    window.scrollTo(0, 0);
  }

  function showResults() {
    const done = quiz.i + (quiz.answered ? 1 : 0);
    const pct = done ? Math.round((quiz.correct / done) * 100) : 0;
    let newBest = false;
    // Only a full run of a lesson counts towards its best score.
    if (quiz.saveTo && done === quiz.questions.length && !quiz.isRetry) {
      const p = state.progress[quiz.saveTo] || { best: 0, times: 0 };
      newBest = pct > p.best;
      state.progress[quiz.saveTo] = { best: Math.max(p.best, pct), times: p.times + 1, last: Date.now() };
      save();
    }
    titleEl.textContent = 'Results';
    const msg = pct >= 90 ? 'Excellent! 素晴らしい！' : pct >= 70 ? 'Nice work! よくできました。' : pct >= 50 ? 'Getting there. もう少し！' : 'Keep at it. がんばって！';
    const missed = quiz.missed;
    app.innerHTML = `
      <section class="card-panel results">
        <div class="big ${scoreClass(pct)}">${pct}%</div>
        <p>${quiz.correct} of ${done} correct · ${esc(msg)}</p>
        ${newBest ? '<p class="hint">New best for this lesson!</p>' : ''}
      </section>
      ${missed.length ? `<h3 class="section-label">To review (${missed.length})</h3>
        <ul class="missed">${missed.map((q) => {
          const ans = q.type === 'o' ? q.answers[0] : q.drill ? q.answers[0] : sentenceOnly(fill(q.q, q.type === 'c' ? q.answer : q.answers[0]));
          return `<li class="card-panel"><div class="jp">${sayBtn(ans)}${esc(ans)}</div><div class="en">${esc(q.en || '')}${q.drill ? ` · from ${esc(q.q)}` : ''} · L${q.lesson}</div>${q.note ? `<div class="hint">💡 ${esc(q.note)}</div>` : ''}</li>`;
        }).join('')}</ul>` : ''}
      <div class="row wrap">
        ${missed.length ? '<button class="primary" id="retryMissed">Retry mistakes</button>' : ''}
        <button class="${missed.length ? 'ghost' : 'primary'}" id="again">Practise again</button>
        ${quiz.saveTo ? `<a class="ghost button" href="#/lesson/${quiz.saveTo}">Back to lesson</a>` : '<a class="ghost button" href="#/review">Back to review</a>'}
      </div>`;
    const prev = quiz;
    const rm = document.getElementById('retryMissed');
    if (rm) rm.addEventListener('click', () => startQuiz({ ...prev, title: 'Mistakes', questions: shuffle(prev.missed), isRetry: true }));
    document.getElementById('again').addEventListener('click', () => {
      if (prev.saveTo) startLessonQuiz(byN[prev.saveTo]);
      else if (prev.rebuild) startQuiz({ ...prev, questions: prev.rebuild() });
      else startQuiz({ ...prev, questions: shuffle(prev.questions) });
    });
    quiz = null;
    if (location.hash === '#/quiz') history.replaceState(null, '', '#/results');
  }

  // Keyboard: 1–4 choose, Enter = next.
  document.addEventListener('keydown', (e) => {
    if (!quiz || location.hash !== '#/quiz') return;
    if (e.target.tagName === 'INPUT' && !quiz.answered) return;
    if (/^[1-9]$/.test(e.key) && !quiz.answered) {
      const b = document.querySelector(`.option[data-i="${+e.key - 1}"]`);
      if (b) b.click();
    } else if (e.key === 'Enter' && quiz.answered) {
      e.preventDefault(); next();
    }
  });

  // ── Review: mixed practice across chapters ────────────────────────────
  function mixedQuestions(from, to, count) {
    const ls = LESSONS.filter((l) => l.n >= from && l.n <= to);
    const pool = ls.flatMap((l) => l.exercises);
    const drillKinds = ls.flatMap((l) => l.drills || []);
    const nDrill = drillKinds.length ? Math.max(1, Math.round(count * 0.2)) : 0;
    const drills = drillKinds.length ? Array.from({ length: nDrill }, () => Conj.make(drillKinds[Math.floor(Math.random() * drillKinds.length)], 1)[0]) : [];
    return shuffle([...shuffle(pool).slice(0, count - drills.length), ...drills]);
  }

  function renderReview() {
    titleEl.textContent = 'Review';
    const s = state.settings;
    const practised = LESSONS.filter((l) => state.progress[l.n]).map((l) => l.n);
    const weak = LESSONS.filter((l) => state.progress[l.n] && state.progress[l.n].best < 80).map((l) => l.n);
    const opt = (sel) => LESSONS.map((l) => `<option value="${l.n}" ${l.n === sel ? 'selected' : ''}>${l.n}. ${esc(l.title)}</option>`).join('');
    const hi = practised.length ? Math.max(...practised) : 5;
    app.innerHTML = `
      <section class="card-panel">
        <h3>Mixed review</h3>
        <p class="hint">Questions drawn from a range of chapters, including form drills.</p>
        <div class="form-grid">
          <label>From <select id="from">${opt(1)}</select></label>
          <label>To <select id="to">${opt(hi)}</select></label>
          <label>Questions <select id="count">${[10, 15, 20, 30, 50].map((n) => `<option ${n === s.count ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        </div>
        <button class="primary" id="startMixed">Start mixed review</button>
      </section>
      ${weak.length ? `<section class="card-panel">
        <h3>Weak spots</h3>
        <p class="hint">Chapters where your best score is under 80%: ${weak.join(', ')}</p>
        <button class="primary" id="startWeak">Practise weak chapters</button>
      </section>` : ''}
      <section class="card-panel">
        <h3>Form drills</h3>
        <p class="hint">10 quick conjugation questions. Type in kana, kanji or romaji.</p>
        <div class="drill-grid">
          ${Object.entries(Conj.DRILLS).sort((a, b) => a[1].lesson - b[1].lesson).map(([k, d]) => `<button class="drill" data-drill="${k}"><small>L${d.lesson}</small>${esc(d.label)}</button>`).join('')}
        </div>
      </section>`;
    const get = (id) => +document.getElementById(id).value;
    document.getElementById('startMixed').addEventListener('click', () => {
      let a = get('from'), b = get('to');
      if (a > b) [a, b] = [b, a];
      const count = get('count');
      s.count = count; save();
      const rebuild = () => mixedQuestions(a, b, count);
      startQuiz({ title: a === b ? `Lesson ${a}` : `Lessons ${a}–${b}`, lessons: [a, b], questions: rebuild(), rebuild });
    });
    const sw = document.getElementById('startWeak');
    if (sw) sw.addEventListener('click', () => {
      const rebuild = () => shuffle(weak.flatMap((n) => shuffle(byN[n].exercises).slice(0, Math.ceil(s.count / weak.length)))).slice(0, s.count);
      startQuiz({ title: 'Weak spots', questions: rebuild(), rebuild });
    });
    app.querySelectorAll('[data-drill]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.drill;
      const rebuild = () => Conj.make(k, 10);
      startQuiz({ title: Conj.DRILLS[k].label, questions: rebuild(), rebuild });
    }));
  }

  // ── Settings ──────────────────────────────────────────────────────────
  function renderSettings() {
    titleEl.textContent = 'Settings';
    const s = state.settings;
    app.innerHTML = `
      <section class="card-panel settings">
        <label class="toggle"><input type="checkbox" id="romaji" ${s.romaji ? 'checked' : ''}><span><b>Romaji input</b><small>Type answers in romaji (e.g. "kaite") and they're converted to kana.</small></span></label>
        <label class="toggle"><input type="checkbox" id="english" ${s.english ? 'checked' : ''}><span><b>Show English hints</b><small>Show a translation under each question. Turn off for a harder challenge.</small></span></label>
        <label class="field"><b>Flash cards app link</b><input type="url" id="cardsUrl" value="${esc(s.cardsUrl)}" placeholder="https://…"></label>
      </section>
      <section class="card-panel">
        <h3>Progress</h3>
        <p class="hint">${Object.keys(state.progress).length} chapters practised. Progress is stored on this device only.</p>
        <button class="danger" id="reset">Reset all progress</button>
      </section>
      <p class="hint center">Bunpō · grammar companion for Minna no Nihongo Shokyū I &amp; II.<br>Works offline once installed: use your browser's “Install app” or “Add to Home Screen”.</p>`;
    const bind = (id, key) => document.getElementById(id).addEventListener('change', (e) => { s[key] = e.target.checked; save(); });
    bind('romaji', 'romaji');
    bind('english', 'english');
    document.getElementById('cardsUrl').addEventListener('change', (e) => { s.cardsUrl = e.target.value.trim(); save(); });
    document.getElementById('reset').addEventListener('click', () => {
      if (confirm('Reset all chapter scores? This cannot be undone.')) { state.progress = {}; state.lastLesson = 0; save(); renderSettings(); }
    });
  }

  route();
})();
