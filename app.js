/* =========================================================
   Ôn thi LS 3.4 – engine (không phụ thuộc thư viện ngoài)
   Dữ liệu: window.COURSE (mảng chuyên đề), window.LAWS, window.EXAMS
   ========================================================= */
(function () {
  'use strict';
  const COURSE = window.COURSE || [];
  const LAWS = window.LAWS || [];
  const EXAMS = window.EXAMS || [];
  const $app = document.getElementById('app');
  const DAY = 86400000;
  const LEITNER = [0, 1, 3, 7, 16, 35]; // số ngày giữa các lần ôn theo hộp

  /* ---------------- State ---------------- */
  const KEY = 'ls34-state-v1';
  const S = Object.assign({ xp: 0, streak: { last: '', count: 0 }, lessons: {}, cards: {}, mistakes: {}, correct: {}, exams: [] },
    (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } })());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} renderStats(); };
  const today = () => new Date().toISOString().slice(0, 10);
  function touchStreak() {
    const t = today();
    if (S.streak.last === t) return;
    const y = new Date(Date.now() - DAY).toISOString().slice(0, 10);
    S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
    S.streak.last = t;
  }
  function addXP(n) { S.xp += n; touchStreak(); save(); }
  function markResult(id, ok, item) {
    if (ok) {
      S.correct[id] = (S.correct[id] || 0) + 1;
      if (S.mistakes[id]) { S.mistakes[id].streak = (S.mistakes[id].streak || 0) + 1; if (S.mistakes[id].streak >= 2) delete S.mistakes[id]; }
      addXP(10);
    } else {
      S.mistakes[id] = { n: ((S.mistakes[id] || {}).n || 0) + 1, streak: 0, last: Date.now() };
      save();
    }
  }

  /* ---------------- Helpers ---------------- */
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Định dạng nhẹ: **đậm**, ~~cũ~~, [[căn cứ]], xuống dòng
  function md(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/~~(.+?)~~/g, '<span class="old">$1</span>')
      .replace(/\[\[(.+?)\]\]/g, '<span class="lawref">$1</span>')
      .replace(/\n/g, '<br>');
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9%,.]/g, '').replace(/,/g, '.');
  function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1600); }
  const h = (html) => { $app.innerHTML = html; window.scrollTo(0, 0); };

  /* ---------------- Chuẩn hoá dữ liệu: gán id cho mọi mục ---------------- */
  const ITEMS = {}; // id -> {kind, item, mod}
  COURSE.forEach(m => {
    (m.lessons || []).forEach((l, i) => { l.id = l.id || `${m.id}:L${i}`; });
    const reg = (arr, kind) => (arr || []).forEach((it, i) => { it.id = `${m.id}:${kind}:${i}`; it.kind = kind; it.mod = m.id; ITEMS[it.id] = it; });
    reg(m.flashcards, 'flash'); reg(m.quiz, 'mcq'); reg(m.truefalse, 'tf'); reg(m.fill, 'fill');
    reg(m.match, 'match'); reg(m.order, 'order'); reg(m.cases, 'case');
  });
  const modById = id => COURSE.find(m => m.id === id);
  const practiceIds = m => [...(m.quiz || []), ...(m.truefalse || []), ...(m.fill || []), ...(m.match || []), ...(m.order || []), ...(m.cases || [])].map(x => x.id);
  function modProgress(m) {
    const ls = m.lessons || [], pr = practiceIds(m), fc = m.flashcards || [];
    const total = ls.length + pr.length + fc.length;
    if (!total) return 0;
    const done = ls.filter(l => S.lessons[l.id]).length + pr.filter(id => S.correct[id]).length + fc.filter(c => (S.cards[c.id] || {}).box >= 2).length;
    return Math.round(done / total * 100);
  }

  /* ---------------- Header stats ---------------- */
  function renderStats() {
    const due = dueCards().length, mis = Object.keys(S.mistakes).length;
    document.getElementById('stats').innerHTML =
      `<span>🔥 <b>${S.streak.count}</b> ngày</span><span>⭐ <b>${S.xp}</b> XP</span><span title="Thẻ cần ôn">🗂 <b>${due}</b></span><span title="Câu sai chưa sửa">❗ <b>${mis}</b></span>`;
  }
  function dueCards(modId) {
    const now = Date.now();
    return COURSE.filter(m => !modId || m.id === modId).flatMap(m => m.flashcards || [])
      .filter(c => { const st = S.cards[c.id]; return !st || st.due <= now; });
  }

  /* ---------------- Theme helpers ---------------- */
  // Ảnh ký hoạ: đặt file PNG nền trong suốt vào img/. Thiếu file thì ô tự ẩn.
  const art = (name, cls = '') => `<img class="sk ${cls}" src="img/${name}.png" alt="" loading="lazy" onerror="this.remove()">`;
  const FOLDER = [['f-soil', 1, '#4A2E27'], ['f-cer', 0, '#A5BCD6'], ['f-red', 1, '#4D0E12'], ['f-yel', 0, '#F5EFC6'], ['f-java', 1, '#231815']];
  const TABX = ['5%', '46%', '28%', '60%', '18%'];
  const fold = i => FOLDER[i % FOLDER.length];
  const pad2 = n => String(n).padStart(2, '0');
  const seg = (a, b) => `<div class="seg"><i style="transform:scaleX(${(a / Math.max(b, 1)).toFixed(3)})"></i></div>`;

  /* ---------------- Router ---------------- */
  const TABS = [
    ['hoc', 'Học', m => (m.lessons || []).length],
    ['flash', 'Flashcard', m => (m.flashcards || []).length],
    ['quiz', 'Trắc nghiệm', m => (m.quiz || []).length],
    ['tf', 'Đúng / Sai', m => (m.truefalse || []).length],
    ['fill', 'Điền số liệu', m => (m.fill || []).length],
    ['match', 'Nối cặp', m => (m.match || []).length],
    ['order', 'Sắp xếp thủ tục', m => (m.order || []).length],
    ['case', 'Tình huống', m => (m.cases || []).length],
  ];
  function route() {
    clearInterval(window._timer);
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    document.querySelectorAll('.topbar nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#/' + (parts[0] || '')));
    const [p, a, b] = parts;
    if (p === 'm' && modById(a)) return viewModule(modById(a), b || 'hoc');
    if (p === 'review') return viewReview();
    if (p === 'exam') return a ? viewExam(a) : viewExamList();
    if (p === 'mistakes') return viewMistakes();
    if (p === 'laws') return viewLaws();
    if (p === 'plan') return viewPlan();
    viewHome();
  }
  window.addEventListener('hashchange', route);

  /* ---------------- Trang chủ ---------------- */
  function viewHome() {
    const lessonsTotal = COURSE.reduce((s, m) => s + (m.lessons || []).length, 0);
    const lessonsDone = Object.keys(S.lessons).length;
    const learned = Object.values(S.cards).filter(c => c.box >= 3).length;
    const cardsTotal = COURSE.reduce((s, m) => s + (m.flashcards || []).length, 0);
    h(`
      <section class="hero">
        <div>
          <div class="greet"><img src="img/avatar.jpg" alt="Ảnh đại diện Ms.Celine"><div><div class="hi">Chào, <em>Ms.Celine</em></div><div class="eyebrow">Tư vấn doanh nghiệp · LS 3.4 · Mùa thi 2026</div></div></div>
          <h1>Ôn thi<br><span style="white-space:nowrap"><em>Luật sư</em> tư vấn</span><br><span style="white-space:nowrap">doanh nghiệp</span></h1>
          <p class="sub">Học theo chuyên đề, luyện nhiều dạng bài, ôn lại đúng chỗ hổng. Căn cứ pháp lý đã cập nhật theo văn bản hiện hành.</p>
          <div class="row">
            <a class="btn primary" href="#/review">Ôn hôm nay · 15 phút</a>
            <a class="btn" href="#/plan">Lộ trình 14 ngày</a>
            <a class="btn" href="#/exam">Thi thử</a>
          </div>
        </div>
        <div class="hero-art">${art('hero')}</div>
      </section>
      <div class="figures">
        <div><b>${lessonsDone}<small style="font-size:.5em;opacity:.5">/${lessonsTotal}</small></b><span>bài đã học</span></div>
        <div><b>${learned}<small style="font-size:.5em;opacity:.5">/${cardsTotal}</small></b><span>thẻ đã thuộc</span></div>
        <div><b>${dueCards().length}</b><span>thẻ đến hạn ôn</span></div>
        <div><b>${Object.keys(S.mistakes).length}</b><span>câu sai cần sửa</span></div>
      </div>
      <h2>Mười <em>chuyên đề</em></h2>
      <div class="folders">${COURSE.map((m, i) => {
        const p = modProgress(m), [cls, dark, hex] = fold(i);
        const n = (m.quiz || []).length + (m.truefalse || []).length + (m.fill || []).length + (m.flashcards || []).length + (m.cases || []).length;
        return `<a class="folder ${cls} ${dark ? 'dark' : ''}" href="#/m/${m.id}" style="--x:${TABX[i % TABX.length]}">
          <span class="tab">Chuyên đề ${pad2(i + 1)}</span>
          <div class="ftitle">${esc(m.title)}</div>
          <p class="fsum">${esc(m.summary || '')}</p>
          <div class="fbar"><i style="width:${p}%"></i></div>
          <div class="fmeta">${p}% · ${(m.lessons || []).length} bài · ${n} câu luyện tập</div>
          <div class="fart">${art('m-' + m.id)}</div>
        </a>`;
      }).join('')}</div>`);
  }

  /* ---------------- Trang chuyên đề ---------------- */
  function viewModule(m, tab) {
    const tabs = TABS.filter(t => t[2](m)).map(([k, label, c]) =>
      `<a href="#/m/${m.id}/${k}" class="${k === tab ? 'active' : ''}">${label}<span class="count">${c(m)}</span></a>`).join('');
    const mi = COURSE.indexOf(m), [cls, dark] = fold(mi);
    h(`<div class="crumb"><a href="#/">Tổng quan</a> · Chuyên đề ${pad2(mi + 1)}</div>
       <div class="mod-head"><div class="folder ${cls} ${dark ? 'dark' : ''}" style="--x:${TABX[mi % TABX.length]}">
         <span class="tab">Chuyên đề ${pad2(mi + 1)}</span>
         <h1>${esc(m.title)}</h1><p class="sub">${esc(m.summary || '')}</p>
         <div class="fart">${art('m-' + m.id)}</div></div></div>
       <div class="tabs">${tabs}</div><div id="pane"></div>`);
    const pane = document.getElementById('pane');
    ({
      hoc: () => renderLessons(pane, m),
      flash: () => runFlash(pane, m.flashcards || [], m),
      quiz: () => runQuiz(pane, shuffle(m.quiz || []), { title: 'Trắc nghiệm' }),
      tf: () => runQuiz(pane, shuffle(m.truefalse || []), { title: 'Nhận định Đúng/Sai' }),
      fill: () => runQuiz(pane, shuffle(m.fill || []), { title: 'Điền số liệu / căn cứ' }),
      match: () => runMatchList(pane, m.match || []),
      order: () => runOrderList(pane, m.order || []),
      case: () => runCases(pane, m.cases || []),
    }[tab] || (() => renderLessons(pane, m)))();
  }

  /* ---------------- Bài học (blocks) ---------------- */
  function block(b) {
    switch (b.t) {
      case 'tldr': return `<div class="tldr">${md(b.text)}</div>`;
      case 'p': return `<p>${md(b.text)}</p>`;
      case 'points': return `<div class="points">${b.title ? `<h3>${md(b.title)}</h3>` : ''}<ul>${b.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`;
      case 'steps': return `${b.title ? `<h3>${md(b.title)}</h3>` : ''}<ol class="steps">${b.items.map(i => `<li>${md(i)}</li>`).join('')}</ol>`;
      case 'table': return `${b.title ? `<h3>${md(b.title)}</h3>` : ''}<div style="overflow-x:auto"><table class="cmp"><thead><tr>${b.head.map(x => `<th>${md(x)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(x => `<td>${md(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'tip': return `<div class="callout tip">${md(b.text)}</div>`;
      case 'warn': return `<div class="callout warn">${md(b.text)}</div>`;
      case 'update': return `<div class="callout update">${md(b.text)}</div>`;
      case 'more': return `<details class="more"><summary>${md(b.title || 'Xem chi tiết')}</summary>${(b.blocks || []).map(block).join('')}</details>`;
      default: return '';
    }
  }
  function renderLessons(pane, m) {
    pane.innerHTML = (m.lessons || []).map((l, i) => `
      <section class="lesson card" id="${l.id}">
        <h2><span class="no">${pad2(i + 1)}</span>${esc(l.title)}</h2>
        ${(l.blocks || []).map(block).join('')}
        <div class="row done-btn">
          <button class="btn ${S.lessons[l.id] ? 'ok' : 'primary'} small" data-done="${l.id}">${S.lessons[l.id] ? '✓ Đã học' : 'Đánh dấu đã học (+20 XP)'}</button>
        </div>
      </section>`).join('') || '<div class="empty">Chưa có bài học.</div>';
    pane.querySelectorAll('[data-done]').forEach(btn => btn.onclick = () => {
      const id = btn.dataset.done;
      if (!S.lessons[id]) { S.lessons[id] = Date.now(); addXP(20); toast('+20 XP · Giỏi lắm!'); }
      btn.className = 'btn ok small'; btn.textContent = '✓ Đã học';
    });
  }

  /* ---------------- Flashcard (Leitner) ---------------- */
  function runFlash(pane, cards, m) {
    if (!cards.length) { pane.innerHTML = '<div class="empty">Chưa có thẻ.</div>'; return; }
    const now = Date.now();
    let queue = cards.filter(c => !S.cards[c.id] || S.cards[c.id].due <= now);
    const mode = queue.length ? 'due' : 'all';
    if (!queue.length) queue = shuffle(cards);
    let i = 0, flipped = false, seen = 0;
    function draw() {
      if (i >= queue.length) {
        pane.innerHTML = `<div class="card empty">${art('done')}<h2 style="margin:0 0 6px">Xong <em>${seen}</em> thẻ</h2> ${mode === 'due' ? 'Các thẻ sẽ quay lại đúng lúc bạn sắp quên.' : ''}<div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" id="again">Ôn lại toàn bộ</button></div></div>`;
        document.getElementById('again').onclick = () => { queue = shuffle(cards); i = 0; seen = 0; draw(); };
        return;
      }
      const c = queue[i], st = S.cards[c.id] || { box: 0 };
      pane.innerHTML = `
        <div class="progress-line">Thẻ ${i + 1}/${queue.length} · Hộp ${st.box || 0}/5 ${mode === 'all' ? '· ôn tự do' : ''}</div>${seg(i, queue.length)}
        <div class="card flash" id="fc">${flipped
          ? `<div><div class="side">Đáp án</div><div class="back">${md(c.a)}</div>${c.law ? `<div style="margin-top:10px"><span class="lawref">${esc(c.law)}</span></div>` : ''}</div>`
          : `<div><div class="side">Câu hỏi · chạm để lật</div><div class="front">${md(c.q)}</div></div>`}</div>
        <div class="row" style="justify-content:center">${flipped ? `
          <button class="btn" data-r="0">Chưa nhớ</button>
          <button class="btn" data-r="1">Hơi nhớ</button>
          <button class="btn primary" data-r="2">Nhớ rồi</button>` : `<button class="btn primary" id="flip">Lật thẻ<span class="kb"> (Space)</span></button>`}</div>`;
      const flip = () => { flipped = true; draw(); };
      document.getElementById('fc').onclick = () => { if (!flipped) flip(); };
      const fb = document.getElementById('flip'); if (fb) fb.onclick = flip;
      pane.querySelectorAll('[data-r]').forEach(b => b.onclick = () => rate(+b.dataset.r));
    }
    function rate(r) {
      const c = queue[i], st = S.cards[c.id] || { box: 0, due: 0 };
      if (r === 0) { st.box = 1; st.due = Date.now(); queue.push(c); }
      else if (r === 1) { st.box = Math.max(1, st.box); st.due = Date.now() + DAY; }
      else { st.box = Math.min(5, (st.box || 0) + 1); st.due = Date.now() + LEITNER[st.box] * DAY; }
      S.cards[c.id] = st; seen++; addXP(r === 2 ? 5 : 2);
      i++; flipped = false; draw();
    }
    document.onkeydown = e => {
      if (!document.getElementById('fc')) { document.onkeydown = null; return; }
      if (e.code === 'Space') { e.preventDefault(); if (!flipped) { flipped = true; draw(); } }
      if (flipped && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) rate(+e.code.slice(-1) - 1);
    };
    draw();
  }

  /* ---------------- Runner chung cho MCQ / Đúng-Sai / Điền ---------------- */
  function runQuiz(pane, items, opts = {}) {
    if (!items.length) { pane.innerHTML = '<div class="empty">Chưa có câu hỏi.</div>'; return; }
    let i = 0, score = 0; const wrong = [];
    const exam = opts.exam; // chế độ thi: không hiện giải thích ngay
    const answers = [];
    function draw() {
      if (i >= items.length) return finish();
      const it = items[i];
      const head = `<div class="progress-line">${esc(opts.title || '')} · Câu ${i + 1}/${items.length} ${exam ? '' : `· Đúng ${score}`} ${opts.modLabel ? '· ' + esc(modById(it.mod)?.title || '') : ''}</div>${seg(i, items.length)}`;
      if (it.kind === 'fill') {
        let k = 0;
        const html = esc(it.text).replace(/\{\{(.+?)\}\}/g, () => `<input class="blank" data-k="${k++}" autocomplete="off">`);
        pane.innerHTML = `${head}<div class="card"><div class="q"><span class="kind">Điền vào chỗ trống</span></div><p style="font-size:18px;line-height:2.1">${html}</p>
          <div class="row"><button class="btn primary" id="chk">Kiểm tra<span class="kb"> (Enter)</span></button><button class="btn" id="skip">Không biết → xem đáp án</button></div><div id="ex"></div></div>`;
        const keys = [...it.text.matchAll(/\{\{(.+?)\}\}/g)].map(x => x[1].split('|'));
        const inputs = [...pane.querySelectorAll('.blank')];
        inputs[0] && inputs[0].focus();
        const check = (giveUp) => {
          let all = true;
          inputs.forEach((inp, j) => {
            inp.dataset.v = inp.value;
            const ok = !giveUp && keys[j].some(a => norm(a) === norm(inp.value));
            all = all && ok;
            inp.classList.add(ok ? 'right' : 'wrong');
            if (!ok) inp.value = keys[j][0];
            inp.disabled = true;
          });
          answers.push({ it: Object.assign({}, it, { q: it.text.replace(/\{\{.+?\}\}/g, '____') }), ok: all, picked: inputs.map(x => x.dataset.v || '').join(', '), correct: keys.map(k => k[0]).join(', ') });
          grade(it, all, it.explain);
        };
        document.getElementById('chk').onclick = () => check(false);
        document.getElementById('skip').onclick = () => check(true);
        inputs.forEach(inp => inp.onkeydown = e => { if (e.key === 'Enter') check(false); });
        return;
      }
      let options, correct;
      if (it.kind === 'tf') { options = ['Đúng', 'Sai']; correct = it.answer ? 0 : 1; }
      else { const order = shuffle(it.options.map((o, j) => j)); options = order.map(j => it.options[j]); correct = order.indexOf(it.answer); }
      pane.innerHTML = `${head}<div class="card"><div class="q"><span class="kind">${it.kind === 'tf' ? 'Nhận định Đúng hay Sai?' : 'Trắc nghiệm'}</span>${md(it.q || it.s)}</div>
        <div class="opts">${options.map((o, j) => `<button class="opt" data-j="${j}">${String.fromCharCode(65 + j)}. ${md(o)}</button>`).join('')}</div><div id="ex"></div></div>`;
      pane.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const j = +b.dataset.j, ok = j === correct;
        pane.querySelectorAll('.opt').forEach(x => { x.disabled = true; });
        if (!exam) { pane.querySelectorAll('.opt')[correct].classList.add('right'); if (!ok) b.classList.add('wrong'); }
        answers.push({ it, ok, picked: options[j], correct: options[correct] });
        grade(it, ok, it.explain);
      });
    }
    function grade(it, ok, explain) {
      if (ok) score++; else wrong.push(it);
      markResult(it.id, ok, it);
      if (exam) { i++; return draw(); }
      const ex = document.getElementById('ex');
      ex.innerHTML = `<div class="explain ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Chính xác · +10 XP' : 'Chưa đúng · đã lưu vào Sổ lỗi sai'}</b>${explain ? `<div style="margin-top:6px">${md(explain)}</div>` : ''}${it.law ? `<div style="margin-top:6px"><span class="lawref">${esc(it.law)}</span></div>` : ''}</div>
        <div class="row" style="margin-top:12px"><button class="btn primary" id="next">${i + 1 < items.length ? 'Câu tiếp →' : 'Xem kết quả'}</button></div>`;
      const nx = document.getElementById('next'); nx.focus();
      nx.onclick = () => { i++; draw(); };
    }
    function finish() {
      const pct = Math.round(score / items.length * 100);
      if (opts.onFinish) opts.onFinish(score, items.length);
      pane.innerHTML = `<div class="card result">
        <div class="eyebrow">Kết quả</div>
        <div class="big">${pct}%</div>
        <h2 style="margin:6px 0">${score}/${items.length} <em>câu đúng</em></h2>
        <p class="sub">${pct >= 80 ? 'Rất chắc kiến thức!' : pct >= 50 ? 'Khá ổn – ôn lại các câu sai nhé.' : 'Đọc lại phần Học rồi làm lại nhé.'}</p>
        <div class="row" style="justify-content:center"><button class="btn primary" id="redo">Làm lại (trộn câu)</button>${wrong.length ? `<button class="btn" id="redoWrong">Chỉ làm lại ${wrong.length} câu sai</button>` : ''}</div></div>
        ${exam ? answers.map((a, k) => `<div class="card"><div class="progress-line">Câu ${k + 1} · ${a.ok ? '✓ Đúng' : '✗ Sai'}</div><div class="q">${md(a.it.q || a.it.s)}</div>
          ${!a.ok ? `<div>Bạn chọn: <b>${md(a.picked)}</b></div>` : ''}<div>Đáp án: <b>${md(a.correct)}</b></div>
          ${a.it.explain ? `<div class="explain">${md(a.it.explain)}</div>` : ''}</div>`).join('') : ''}`;
      document.getElementById('redo').onclick = () => runQuiz(pane, shuffle(items), opts);
      const rw = document.getElementById('redoWrong'); if (rw) rw.onclick = () => runQuiz(pane, shuffle(wrong), Object.assign({}, opts, { exam: false }));
    }
    draw();
  }

  /* ---------------- Nối cặp ---------------- */
  function runMatchList(pane, sets) {
    let si = 0;
    function draw() {
      const set = sets[si];
      const left = shuffle(set.pairs.map((p, k) => ({ k, t: p[0] }))), right = shuffle(set.pairs.map((p, k) => ({ k, t: p[1] })));
      let sel = null, errors = 0, done = 0;
      pane.innerHTML = `<div class="progress-line">Bộ ${si + 1}/${sets.length}</div>${seg(si, sets.length)}<div class="card"><div class="q"><span class="kind">Nối cặp</span>${md(set.title)}</div>
        <p class="sub">Chọn 1 ô bên trái rồi chọn ô tương ứng bên phải.</p>
        <div class="match"><div class="col">${left.map(x => `<button class="chip" data-side="L" data-k="${x.k}">${md(x.t)}</button>`).join('')}</div>
        <div class="col">${right.map(x => `<button class="chip" data-side="R" data-k="${x.k}">${md(x.t)}</button>`).join('')}</div></div><div id="ex"></div></div>`;
      pane.querySelectorAll('.chip').forEach(c => c.onclick = () => {
        if (c.classList.contains('done')) return;
        if (c.dataset.side === 'L') { pane.querySelectorAll('[data-side=L]').forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = c; return; }
        if (!sel) return toast('Chọn ô bên trái trước');
        if (sel.dataset.k === c.dataset.k) {
          [sel, c].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); }); sel = null; done++;
          if (done === set.pairs.length) {
            const ok = errors <= Math.floor(set.pairs.length / 4);
            markResult(set.id, ok, set);
            document.getElementById('ex').innerHTML = `<div class="explain ${ok ? 'ok' : 'bad'}"><b>Hoàn thành! Sai ${errors} lần.</b>${set.explain ? '<div>' + md(set.explain) + '</div>' : ''}</div>
              <div class="row" style="margin-top:10px">${si + 1 < sets.length ? '<button class="btn primary" id="nx">Bộ tiếp →</button>' : ''}<button class="btn" id="rd">Làm lại</button></div>`;
            const nx = document.getElementById('nx'); if (nx) nx.onclick = () => { si++; draw(); };
            document.getElementById('rd').onclick = draw;
          }
        } else { errors++; c.classList.add('shake'); setTimeout(() => c.classList.remove('shake'), 350); }
      });
    }
    sets.length ? draw() : (pane.innerHTML = '<div class="empty">Chưa có bài.</div>');
  }

  /* ---------------- Sắp xếp thủ tục ---------------- */
  function runOrderList(pane, sets) {
    let si = 0;
    function draw() {
      const set = sets[si];
      let cur = shuffle(set.items.map((t, k) => ({ k, t })));
      if (cur.every((x, j) => x.k === j)) cur.reverse();
      function paint(checked) {
        pane.innerHTML = `<div class="progress-line">Bài ${si + 1}/${sets.length}</div>${seg(si, sets.length)}<div class="card"><div class="q"><span class="kind">Sắp xếp trình tự</span>${md(set.title)}</div>
          <p class="sub">Dùng mũi tên để sắp xếp các bước theo đúng trình tự.</p>
          <ol class="order-list">${cur.map((x, j) => `<li class="${checked ? (x.k === j ? 'right' : 'wrong') : ''}">
            <button class="arrow" data-up="${j}" ${checked ? 'disabled' : ''}>↑</button><button class="arrow" data-down="${j}" ${checked ? 'disabled' : ''}>↓</button>
            <span class="txt">${md(x.t)}</span></li>`).join('')}</ol>
          <div class="row">${checked ? '' : '<button class="btn primary" id="chk">Kiểm tra</button>'}</div><div id="ex"></div></div>`;
        pane.querySelectorAll('[data-up]').forEach(b => b.onclick = () => { const j = +b.dataset.up; if (j > 0) { [cur[j - 1], cur[j]] = [cur[j], cur[j - 1]]; paint(); } });
        pane.querySelectorAll('[data-down]').forEach(b => b.onclick = () => { const j = +b.dataset.down; if (j < cur.length - 1) { [cur[j + 1], cur[j]] = [cur[j], cur[j + 1]]; paint(); } });
        const chk = document.getElementById('chk');
        if (chk) chk.onclick = () => {
          const ok = cur.every((x, j) => x.k === j);
          paint(true); markResult(set.id, ok, set);
          document.getElementById('ex').innerHTML = `<div class="explain ${ok ? 'ok' : 'bad'}"><b>${ok ? '✓ Chuẩn trình tự!' : '✗ Chưa đúng. Trình tự đúng:'}</b>
            ${ok ? '' : `<ol>${set.items.map(t => `<li>${md(t)}</li>`).join('')}</ol>`}${set.explain ? '<div>' + md(set.explain) + '</div>' : ''}</div>
            <div class="row" style="margin-top:10px">${si + 1 < sets.length ? '<button class="btn primary" id="nx">Bài tiếp →</button>' : ''}<button class="btn" id="rd">Làm lại</button></div>`;
          const nx = document.getElementById('nx'); if (nx) nx.onclick = () => { si++; draw(); };
          document.getElementById('rd').onclick = draw;
        };
      }
      paint(false);
    }
    sets.length ? draw() : (pane.innerHTML = '<div class="empty">Chưa có bài.</div>');
  }

  /* ---------------- Tình huống (tự luận + tự chấm theo checklist) ---------------- */
  function renderCase(c) {
    return `<div class="card"><div class="eyebrow">Tình huống</div><h2 style="margin-top:4px">${esc(c.title)}</h2>${c.source ? `<div class="meta">${esc(c.source)}</div>` : ''}
      <h3>Dữ kiện</h3><div class="facts">${md(c.facts)}</div>
      ${c.questions.map((q, k) => `<div style="margin-top:18px" data-q="${k}">
        <h3>Câu ${k + 1}${q.points ? ` (${q.points} điểm)` : ''}: ${md(q.q)}</h3>
        <textarea class="answer" placeholder="Tự viết dàn ý câu trả lời trước (vấn đề pháp lý → căn cứ → phân tích → kết luận/tư vấn)..."></textarea>
        <div class="row" style="margin-top:8px"><button class="btn primary small" data-show="${k}">Xem đáp án gợi ý & tự chấm</button></div>
        <div class="reveal" hidden>
          <div class="model"><b>Đáp án gợi ý</b><ul>${q.answer.map(a => `<li>${md(a)}</li>`).join('')}</ul></div>
          <div class="checklist card"><b>Tự chấm: bài của bạn đã có những ý nào?</b>${(q.checklist || q.answer).map((a, j) => { const t = a.replace(/\*\*/g, '').replace(/\[\[|\]\]/g, ''); return `<label><input type="checkbox" data-j="${j}"> <span>${esc(t.length > 170 ? t.slice(0, 167) + '…' : t)}</span></label>`; }).join('')}
          <button class="btn ok small" data-grade="${k}" style="margin-top:6px">Chốt điểm</button><span class="meta" data-res="${k}"></span></div>
        </div></div>`).join('')}</div>`;
  }
  function bindCase(root, c) {
    root.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { b.closest('[data-q]').querySelector('.reveal').hidden = false; b.remove(); });
    root.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => {
      const box = b.closest('[data-q]'), total = box.querySelectorAll('[data-j]').length, got = box.querySelectorAll('[data-j]:checked').length;
      const ok = got / total >= 0.6;
      markResult(c.id + ':' + b.dataset.grade, ok, c);
      if (ok) S.correct[c.id] = (S.correct[c.id] || 0) + 1, save();
      box.querySelector(`[data-res="${b.dataset.grade}"]`).textContent = ` ${got}/${total} ý (${Math.round(got / total * 100)}%) ${ok ? '– đạt ✓' : '– cần ôn lại'}`;
      b.disabled = true;
    });
  }
  function runCases(pane, cases) {
    pane.innerHTML = cases.map((c, i) => `<div id="case${i}">${renderCase(c)}</div>`).join('') || '<div class="empty">Chưa có tình huống.</div>';
    cases.forEach((c, i) => bindCase(document.getElementById('case' + i), c));
  }

  /* ---------------- Ôn hôm nay ---------------- */
  function viewReview() {
    const due = dueCards();
    const misIds = Object.keys(S.mistakes).filter(id => ITEMS[id] && ['mcq', 'tf', 'fill'].includes(ITEMS[id].kind));
    h(`<div class="page-head"><div><div class="eyebrow">Mỗi ngày 10–15 phút</div><h1>Ôn <em>hôm nay</em></h1><p class="sub">Ưu tiên: thẻ sắp quên (lặp lại ngắt quãng) + câu từng làm sai.</p></div>${art('review')}</div>
      <div class="kpis"><div class="kpi"><b>${due.length}</b><span>thẻ đến hạn</span></div><div class="kpi"><b>${misIds.length}</b><span>câu sai cần làm lại</span></div></div>
      <div class="row" style="margin:16px 0">
        <button class="btn primary" id="rc" ${due.length ? '' : 'disabled'}>Ôn ${Math.min(due.length, 30)} thẻ</button>
        <button class="btn" id="rm" ${misIds.length ? '' : 'disabled'}>Làm lại câu sai</button>
        <button class="btn" id="rq">15 câu ngẫu nhiên</button>
      </div><div id="pane"></div>`);
    const pane = document.getElementById('pane');
    document.getElementById('rc').onclick = () => runFlash(pane, shuffle(due).slice(0, 30));
    document.getElementById('rm').onclick = () => runQuiz(pane, shuffle(misIds.map(id => ITEMS[id])).slice(0, 15), { title: 'Sửa lỗi sai', modLabel: true });
    document.getElementById('rq').onclick = () => runQuiz(pane, randomQs(15), { title: 'Ngẫu nhiên', modLabel: true });
  }
  const randomQs = n => shuffle(Object.values(ITEMS).filter(x => ['mcq', 'tf', 'fill'].includes(x.kind))).slice(0, n);

  /* ---------------- Thi thử ---------------- */
  function viewExamList() {
    h(`<div class="page-head"><div><div class="eyebrow">Như thi thật</div><h1>Thi <em>thử</em></h1><p class="sub">Đề thi LS 3.4 thường gồm 1 tình huống tư vấn + các câu hỏi về thủ tục, căn cứ, soạn điều khoản. Làm như thi thật: viết dàn ý trước, rồi mới xem đáp án.</p></div>${art('exam')}</div>
      <div class="grid">
        <div class="card"><div class="eyebrow">25 phút</div><h3 style="margin-top:4px">Trắc nghiệm tổng hợp</h3><p class="sub">25 câu ngẫu nhiên (trắc nghiệm + đúng/sai + điền), 25 phút, chấm cuối bài.</p><a class="btn primary" href="#/exam/random">Bắt đầu</a></div>
        ${EXAMS.map(e => `<div class="card"><div class="eyebrow">${e.minutes || 180} phút · tự luận</div><h3 style="margin-top:4px">${esc(e.title)}</h3><p class="sub">${esc(e.desc || '')}</p><a class="btn primary" href="#/exam/${e.id}">Làm đề</a></div>`).join('')}
      </div>
      ${S.exams.length ? `<h2>Lịch sử</h2>${S.exams.slice(-10).reverse().map(x => `<div class="meta">${new Date(x.t).toLocaleString('vi-VN')} – ${esc(x.name)}: <b>${x.score}/${x.total}</b></div>`).join('')}` : ''}`);
  }
  function viewExam(id) {
    if (id === 'random') {
      const items = randomQs(25); let left = 25 * 60;
      h(`<div class="crumb"><a href="#/exam">Thi thử</a></div><h1>Trắc nghiệm <em>tổng hợp</em></h1><div class="row"><span class="timer" id="tm"></span></div><div id="pane"></div>`);
      const pane = document.getElementById('pane'), tm = document.getElementById('tm');
      const tick = () => { tm.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; if (left-- <= 0) { clearInterval(window._timer); toast('Hết giờ!'); } };
      tick(); window._timer = setInterval(tick, 1000);
      runQuiz(pane, items, { title: 'Thi thử', exam: true, modLabel: true, onFinish: (s, t) => { clearInterval(window._timer); S.exams.push({ t: Date.now(), name: 'Trắc nghiệm tổng hợp', score: s, total: t }); save(); } });
      return;
    }
    const e = EXAMS.find(x => x.id === id); if (!e) return viewExamList();
    e.id = e.id; const c = Object.assign({ id: 'exam:' + e.id }, e);
    h(`<div class="crumb"><a href="#/exam">Thi thử</a></div><h1 style="font-size:clamp(32px,4.4vw,48px)">${esc(e.title)}</h1><p class="sub">${esc(e.desc || '')} Thời gian gợi ý: ${e.minutes || 180} phút.</p><div id="pane">${renderCase(c)}</div>`);
    bindCase(document.getElementById('pane'), c);
  }

  /* ---------------- Sổ lỗi sai ---------------- */
  function viewMistakes() {
    const list = Object.entries(S.mistakes).filter(([id]) => ITEMS[id]).sort((a, b) => b[1].n - a[1].n);
    h(`<div class="page-head"><div><div class="eyebrow">Đúng 2 lần liên tiếp thì rời sổ</div><h1>Sổ <em>lỗi sai</em></h1></div>${art('mistakes')}</div>
      ${list.length ? `<div class="row" style="margin-bottom:10px"><a class="btn primary" href="#/review">Làm lại ngay</a><button class="btn" id="clr">Xoá sổ</button></div>` + list.map(([id, v]) => {
        const it = ITEMS[id];
        const ans = it.kind === 'mcq' ? it.options[it.answer] : it.kind === 'tf' ? (it.answer ? 'Đúng' : 'Sai') : it.kind === 'fill' ? it.text.replace(/\{\{(.+?)\}\}/g, (_, a) => `**${a.split('|')[0]}**`) : '';
        return `<div class="card"><div class="meta">${esc(modById(it.mod)?.title || '')} · sai ${v.n} lần</div><div class="q" style="font-size:16px">${md(it.q || it.s || it.title || (it.kind === 'fill' ? 'Điền: ' + it.text.replace(/\{\{.+?\}\}/g, '____') : ''))}</div>
          ${ans ? `<div>Đáp án: ${md(ans)}</div>` : ''}${it.explain ? `<div class="explain">${md(it.explain)}</div>` : ''}</div>`;
      }).join('') : `<div class="empty">${art('done')}Chưa có câu sai nào. Tuyệt!</div>`}`);
    const clr = document.getElementById('clr'); if (clr) clr.onclick = () => { if (confirm('Xoá toàn bộ sổ lỗi sai?')) { S.mistakes = {}; save(); viewMistakes(); } };
  }

  /* ---------------- Căn cứ pháp lý: cũ → hiện hành ---------------- */
  function viewLaws() {
    h(`<div class="page-head"><div><div class="eyebrow">Cập nhật đến 12/2026</div><h1>Căn cứ <em>pháp lý</em></h1></div>${art('laws')}</div>
      <p class="sub">Đề cương dùng nhiều văn bản đã hết hiệu lực. Bảng dưới đây là bản đối chiếu để trích dẫn đúng khi làm bài.</p>
      <input class="search" id="q" placeholder="Tìm: doanh nghiệp, đất đai, trọng tài, ngoại hối...">
      <div id="list"></div>`);
    const draw = (q) => {
      const nq = norm(q || '');
      const rows = LAWS.filter(l => !nq || norm(JSON.stringify(l)).includes(nq));
      document.getElementById('list').innerHTML = rows.map(l => `<div class="card">
        <div class="meta">${esc(l.area)}</div>
        <div><span class="tag ${l.status === 'còn hiệu lực' ? '' : l.status === 'hết hiệu lực' ? 'gone' : 'new'}">${esc(l.status)}</span> ${l.old ? `<span class="old">${esc(l.old)}</span> → ` : ''}<b>${esc(l.current)}</b></div>
        ${l.effective ? `<div class="meta">Hiệu lực: ${esc(l.effective)}</div>` : ''}
        ${l.notes ? `<ul>${l.notes.map(n => `<li>${md(n)}</li>`).join('')}</ul>` : ''}</div>`).join('') || '<div class="empty">Không tìm thấy.</div>';
    };
    draw(); document.getElementById('q').oninput = e => draw(e.target.value);
  }


  /* ---------------- Lộ trình 14 ngày ---------------- */
  const L = (mod, tab, label) => `<a href="#/m/${mod}/${tab}">${label}</a>`;
  const PLAN = [
    { t: 'Khởi động: kỹ năng tư vấn + loại hình DN', goal: 'Nắm khung trả lời bài thi và bảng so sánh loại hình.', tasks: [
      L('ky-nang', 'hoc', 'Học: Kỹ năng tư vấn (3 bài)'), L('ky-nang', 'order', 'Sắp xếp 7 bước nghiên cứu hồ sơ'),
      L('thanh-lap', 'hoc', 'Học: Thành lập DN – bài 1, 2'), L('thanh-lap', 'flash', 'Flashcard Thành lập DN')] },
    { t: 'Thành lập DN (tiếp) – thủ tục & thay đổi', goal: 'Thuộc hồ sơ, cơ quan, thời hạn; NĐ 168/2025.', tasks: [
      L('thanh-lap', 'hoc', 'Học: bài 3, 4, 5'), L('thanh-lap', 'quiz', 'Trắc nghiệm'), L('thanh-lap', 'tf', 'Đúng/Sai'), L('thanh-lap', 'case', 'Tình huống Phan Tâm (Chủ tịch HĐTV)')] },
    { t: 'Vốn & góp vốn', goal: 'Thuộc 90 ngày – 30 ngày, định giá, góp vốn bằng đất (LĐĐ 2024).', tasks: [
      L('von', 'hoc', 'Học: 5 bài'), L('von', 'flash', 'Flashcard Vốn'), L('von', 'fill', 'Điền số liệu'), L('von', 'quiz', 'Trắc nghiệm')] },
    { t: 'Chuyển nhượng vốn, cổ phần, thừa kế', goal: 'Thuộc "15–15–30", CĐSL 3 năm, Điều 53.', tasks: [
      L('chuyen-nhuong', 'hoc', 'Học: 4 bài'), L('chuyen-nhuong', 'match', 'Nối con số'), L('chuyen-nhuong', 'tf', 'Đúng/Sai'),
      L('chuyen-nhuong', 'case', 'Tình huống Hoàng An'), L('von', 'case', 'Tình huống góp vốn Hoàng An')] },
    { t: 'Quản trị nội bộ', goal: 'Thuộc bảng tỷ lệ họp & biểu quyết TNHH vs CTCP.', tasks: [
      L('quan-tri', 'hoc', 'Học: 4 bài'), L('quan-tri', 'fill', 'Điền tỷ lệ'), L('quan-tri', 'quiz', 'Trắc nghiệm'), L('quan-tri', 'case', 'Tình huống ĐHĐCĐ Phan Tâm + vợ chồng')] },
    { t: 'Tổng ôn khối Doanh nghiệp', goal: 'Lấp lỗ hổng 5 chuyên đề đầu.', tasks: [
      '<a href="#/review">Ôn hôm nay: thẻ đến hạn + câu sai</a>', '<a href="#/exam/random">Thi thử trắc nghiệm 25 câu</a>',
      '<a href="#/mistakes">Đọc lại Sổ lỗi sai</a>', 'Tự viết lại bảng so sánh loại hình & bảng tỷ lệ ra giấy (không nhìn)'] },
    { t: 'Đầu tư nước ngoài', goal: 'Hình thức đầu tư, thủ tục NĐTNN góp vốn, BCC.', tasks: [
      L('dau-tu', 'hoc', 'Học: các bài'), L('dau-tu', 'flash', 'Flashcard'), L('dau-tu', 'quiz', 'Trắc nghiệm'), L('dau-tu', 'order', 'Sắp xếp thủ tục'), L('dau-tu', 'case', 'Tình huống')] },
    { t: 'M&A + Đất đai & thuế', goal: '8 nhóm tài liệu DD; chuyển nhượng/thế chấp QSDĐ theo LĐĐ 2024.', tasks: [
      L('ma', 'hoc', 'Học: M&A'), L('ma', 'order', 'Sắp xếp giai đoạn M&A'), L('dat-dai-thue', 'hoc', 'Học: Đất đai & thuế'), L('dat-dai-thue', 'flash', 'Flashcard đất đai & thuế')] },
    { t: 'Hợp đồng thương mại (1)', goal: 'Hiệu lực HĐ, điều khoản chủ yếu, ngoại hối.', tasks: [
      L('hop-dong', 'hoc', 'Học: bài 1–3'), L('hop-dong', 'order', 'Sắp xếp quy trình rà soát HĐ'), L('hop-dong', 'flash', 'Flashcard Hợp đồng')] },
    { t: 'Hợp đồng thương mại (2) – chế tài', goal: 'Phạt 8%, bồi thường 302–305, đặt cọc, BKK, chấm dứt.', tasks: [
      L('hop-dong', 'hoc', 'Học: bài 4–6'), L('hop-dong', 'quiz', 'Trắc nghiệm'), L('hop-dong', 'tf', 'Đúng/Sai'), L('hop-dong', 'case', 'Tình huống Phan Bình, Phan Hoa (viết dàn ý)')] },
    { t: 'Giải quyết tranh chấp', goal: 'Thỏa thuận trọng tài, Điều 469 BLTTDS, Điều 683 BLDS, thời hiệu.', tasks: [
      L('tranh-chap', 'hoc', 'Học: 5 bài'), L('tranh-chap', 'match', 'Nối căn cứ'), L('tranh-chap', 'fill', 'Điền điều luật'), L('tranh-chap', 'case', 'Tình huống yếu tố nước ngoài')] },
    { t: 'THI THỬ ĐỀ 1 (như thi thật)', goal: 'Làm trọn 180 phút, chỉ dùng văn bản pháp luật, rồi mới xem đáp án.', tasks: [
      '<a href="#/exam">Làm Đề thi thử 1</a>', 'Tự chấm theo checklist, ghi các ý thiếu', '<a href="#/review">Ôn câu sai</a>'] },
    { t: 'THI THỬ ĐỀ 2 + vá lỗ hổng', goal: 'Không còn lỗi lặp lại.', tasks: [
      '<a href="#/exam">Làm Đề thi thử 2</a>', '<a href="#/mistakes">Xử lý hết Sổ lỗi sai</a>', '<a href="#/laws">Đọc bảng Căn cứ cũ → hiện hành</a>'] },
    { t: 'Ôn nhẹ trước thi', goal: 'Giữ trí nhớ, không học mới.', tasks: [
      '<a href="#/review">Flashcard đến hạn</a>', 'Đọc lại các ô ⚡ Nhớ nhanh, 💡 Mẹo, ⚠️ Bẫy của 10 chuyên đề', 'Chuẩn bị bộ văn bản pháp luật mang vào phòng thi (bản hiện hành), đánh dấu sẵn các điều hay dùng', 'Ngủ đủ giấc'] }
  ];
  function viewPlan() {
    S.plan = S.plan || { start: today(), done: {} };
    const start = new Date(S.plan.start + 'T00:00:00');
    const dayNow = Math.floor((new Date(today() + 'T00:00:00') - start) / DAY) + 1;
    const doneCount = Object.values(S.plan.done).filter(Boolean).length;
    const total = PLAN.reduce((s, d) => s + d.tasks.length, 0);
    h(`<div class="page-head"><div><div class="eyebrow">Hai tuần · mỗi ngày 2–3 giờ</div><h1>Lộ trình <em>14 ngày</em></h1></div>${art('plan')}</div>
      <p class="sub">Mỗi ngày ~2–3 giờ: <b>Học → Flashcard → Luyện tập → Tình huống</b>. Ngày 6 và 12–13 là các mốc kiểm tra. Học đúng lịch + làm hết Sổ lỗi sai là chìa khoá.</p>
      <div class="row"><span>Ngày bắt đầu: <input type="date" id="st" value="${S.plan.start}"></span>
        <span class="meta">Hôm nay là <b>ngày ${Math.min(Math.max(dayNow, 1), 14)}/14</b> · Hoàn thành ${doneCount}/${total} nhiệm vụ</span></div>
      <div class="bar" style="margin:10px 0 4px"><i style="width:${Math.round(doneCount / total * 100)}%"></i></div>
      ${PLAN.map((d, i) => {
        const n = i + 1, all = d.tasks.every((_, k) => S.plan.done[n + ':' + k]);
        return `<div class="card ${n === dayNow ? 'day-today' : ''}">
          <div class="meta">NGÀY ${n}${n === dayNow ? ' · HÔM NAY' : ''}${all ? ' · ✓ XONG' : ''}</div>
          <h3 style="margin:2px 0 4px">${d.t}</h3><div class="sub" style="margin:0 0 8px"><i>${d.goal}</i></div>
          <div class="checklist">${d.tasks.map((t, k) => `<label><input type="checkbox" data-k="${n}:${k}" ${S.plan.done[n + ':' + k] ? 'checked' : ''}> <span>${t}</span></label>`).join('')}</div></div>`;
      }).join('')}`);
    document.getElementById('st').onchange = e => { S.plan.start = e.target.value || today(); save(); viewPlan(); };
    $app.querySelectorAll('[data-k]').forEach(c => c.onchange = () => { S.plan.done[c.dataset.k] = c.checked; if (c.checked) addXP(5); else save(); });
  }

  renderStats(); route();
})();
