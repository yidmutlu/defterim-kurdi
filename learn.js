// Defterim — the Learn tab: ready-made lessons (lessons.js), separate from the notebook.
// Progress is db.learn = { unitId: rounds finished }, so it is backed up and synced with the words.
window.Learn = app => {
  const { $, $$, esc, shuffle, haptic, toast, say, show, db, save, addWord, confetti, SPEAK } = app;
  const KINDS = [['words', 'Words'], ['phrases', 'Phrases'], ['dialogues', 'Dialogues'], ['verbs', 'Verbs'], ['grammar', 'Grammar']];
  const ROUNDS = { words: 3, phrases: 3, dialogues: 1, verbs: 4, grammar: 1 };
  const SECTIONS = {};
  const mark = t => esc(nb(t)).replace(/\{(.+?)\}/g, (_, x) => `<button type="button" class="hear" data-fr="${x}">${x}</button>`); // {Kurmancî} in a note can be tapped and heard
  const nb = s => s.replace(/ ([?!:;»])/g, '\u00a0$1'); // keeps ? and ! on the same line as the word
  const rows = t => t.split('\n').map(l => l.split('|').map(nb));
  const UNITS = [];
  for (const [kind] of KINDS) window.LESSONS[kind].forEach((u, i) => UNITS.push({ id: kind + i, kind, n: i + 1, name: u[0], text: u[1], more: u[2], rounds: ROUNDS[kind] }));
  const items = u => u.items || (u.items = rows(u.text).map(([fr, en]) => ({ fr, en })));
  const done = u => Math.min(u.rounds, (db().learn || {})[u.id] || 0);
  const mean = x => x.en;
  let kind = db().settings.learnKind || 'words';
  // words you have met come back by themselves: tomorrow, then after 3 days, a week… (rev in index.html)
  const book = () => { const l = db().learn = db().learn || {}; return l.r = l.r || {}; };
  const BYID = new Map(UNITS.map(u => [u.id, u])), dueNow = () => Object.keys(book()).filter(k => app.rev.due(book()[k]) && BYID.has(k.split('.')[0]) && items(BYID.get(k.split('.')[0]))[k.split('.')[1]]);

  // ---------- home ----------
  function home() {
    const next = UNITS.find(u => u.kind === kind && done(u) < u.rounds), known = UNITS.filter(u => u.kind === kind);
    $('#lnKinds').innerHTML = KINDS.map(([k, n]) => `<button class="chip ${k === kind ? 'on' : ''}" data-k="${k}">${n}</button>`).join('');
    $('#lnGo').hidden = !next;
    if (next) { $('#lnGo').dataset.id = next.id; $('#lnGo').textContent = `${done(next) ? 'Continue' : 'Start'}: ${next.name}`; }
    const due = dueNow().length; $('#lnReview').hidden = !UNITS.some(u => (u.kind === 'words' || u.kind === 'phrases') && done(u)); $('#lnReview').textContent = due ? `Review ${Math.min(15, due)} due today` : 'Review what you learned';
    $('#lnList').innerHTML = known.map(u => `${u.kind === 'words' && SECTIONS[u.name] ? `<h3 class="lnsec">${SECTIONS[u.name]}</h3>` : ''}<button class="lst" data-id="${u.id}"><span class="nm">${u.n}. ${esc(u.name)}</span><span class="lnd" role="img" aria-label="${done(u)} of ${u.rounds} done">${Array.from({ length: u.rounds }, (_, i) => `<i class="${i < done(u) ? 'on' : ''}"></i>`).join('')}</span></button>`).join('');
  }
  $('#lnKinds').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; kind = db().settings.learnKind = b.dataset.k; save(); haptic(); home(); });
  $('#lnList').addEventListener('click', e => { const b = e.target.closest('.lst'); if (b) start(UNITS.find(u => u.id === b.dataset.id)); });
  $('#lnGo').onclick = e => start(UNITS.find(u => u.id === e.currentTarget.dataset.id));
  $('#lnReview').onclick = () => {
    const due = dueNow(); if (due.length) return begin({ name: 'Review' }, null, shuffle(due.sort((a, b) => book()[a] - book()[b]).slice(0, 15)).map(id => {
      const u = BYID.get(id.split('.')[0]), all = items(u), x = all[id.split('.')[1]], hard = book()[id] % 10 > 2;
      return { rid: id, ...(u.kind === 'phrases' ? shuffle([tiles, hear, pickMean])[0] : hard ? type : shuffle([pickMean, pickFr, hear, type])[0])(x, all) };
    }));
    const pool = UNITS.filter(u => (u.kind === 'words' || u.kind === 'phrases') && done(u)).flatMap(u => {
      const all = items(u), n = done(u) >= 2 ? all.length : all.length / 2; return all.slice(0, n).map(x => [x, all, u.kind]);
    });
    begin({ name: 'Review' }, null, shuffle(pool).slice(0, 15).map(([x, all, k]) => k === 'words' ? shuffle([pickMean, pickFr, hear, type])[0](x, all) : shuffle([pickMean, tiles, hear])[0](x, all)));
  };

  // ---------- questions: { ask, q, say, opts | tiles | type, ans, full, note } ----------
  const others = (x, pool, f) => { const out = []; for (const o of shuffle(pool)) { const v = f(o); if (v !== f(x) && !out.includes(v)) out.push(v); if (out.length === 3) break; } return out; };
  const choice = (x, pool, f) => ({ who: v => pool.find(o => f(o) === v), ans: f(x), opts: shuffle([f(x), ...others(x, pool, f)]) });
  const both = x => `${x.fr} = ${x.en}`;
  const fr = x => x.fr;
  function pickMean(x, pool) { return { ask: 'What does it mean?', q: x.fr, say: x.fr, full: both(x), ...choice(x, pool, mean) }; }
  function pickFr(x, pool) { return { ask: 'Say it in Kurmancî', q: mean(x), after: x.fr, full: both(x), ov: o => o, ...choice(x, pool, fr) }; }
  function hear(x, pool) { return { ask: 'What do you hear?', q: '', say: x.fr, full: both(x), ov: o => o, late: true, ...choice(x, pool, fr) }; }
  function type(x) { return { ask: 'Write it in Kurmancî', q: mean(x), type: true, ans: x.fr, after: x.fr, full: both(x) }; }
  function gender(x) { const [, a, n] = /^(une?) (.+)$/.exec(x.fr); return { ask: 'Un or une?', q: `___ ${n}`, opts: ['un', 'une'], ov: o => `${o} ${n}`, ans: a, after: x.fr, full: both(x) }; }
  function tiles(x, pool) {
    const ws = x.fr.split(' ');
    const extra = shuffle(pool.filter(o => o !== x).flatMap(o => o.fr.split(' '))).filter(w => !ws.includes(w)).slice(0, 2);
    return { ask: 'Put the words in order', q: mean(x), tiles: shuffle([...ws, ...extra]), ans: x.fr, after: x.fr, full: both(x) };
  }
  const fill = (s, w) => s.replace('___', w).replace(/ ?\(.*?\)/, '');

  // ---------- verbs in four tenses: built from the present, the past of the going-and-coming verbs is listed ----------
  const TENSES = [['Present', ''], ['Negative', 'Yapmıyorum: di- yerine na- gelir. Ez dikim, ez nakim. Yalnız zanîn farklıdır: ez nizanim.'], ['Past', 'Gitmek, gelmek, oturmak, konuşmak: ez çûm, tu çûyî. Bir şey yaptığın fiillerde ise ez yerine min gelir ve fiil değişmez: min got, te got, wî got.'], ['Future', 'Yapacağım: kişi + ê, sonra bi- ile fiil. Ez ê bikim, tu yê bikî. Gelmek ve gitmek kısadır: ez ê bêm, ez ê herim.']];
  const WHO = ['Ez', 'Tu', 'Baran', 'Em', 'Hûn'], DID = ['Min', 'Te', 'Wî', 'Me', 'We'], WILL = ['Ez ê', 'Tu yê', 'Ew ê', 'Em ê', 'Hûn ê'], KIM = ['ben', 'sen', 'o (erkek)', 'biz', 'siz'];
  const NOT = { zanîn: 'nizanim,nizanî,nizane,nizanin,nizanin', hatin: 'nayêm,nayêyî,nayê,nayên,nayên' }, SOON = { çûn: 'herim,herî,here,herin,herin', hatin: 'bêm,bêyî,bê,bên,bên' };
  const doer = v => v.aux === 't';
  function forms(v, t) {
    if (t === 0) return v.f; if (t === 1) return NOT[v.inf] ? NOT[v.inf].split(',') : v.f.map(f => f.replace('di', 'na'));
    if (t === 2) return doer(v) ? WHO.map(() => v.pp) : v.pp.split(',');
    return SOON[v.inf] ? SOON[v.inf].split(',') : v.f.map(f => /^(ve|rû)di/.test(f) ? f.replace('di', '') : f.replace('di', 'bi'));
  }
  const person = (v, t, i) => (t === 2 && doer(v) ? DID : t === 3 ? WILL : WHO)[i] + ' ';
  function verbRound(u, vs, t) {
    const qs = shuffle(vs.flatMap(v => shuffle([0, 1, 2, 3, 4]).slice(0, 4).map((i, k) => {
      const all = forms(v, t), pre = person(v, t, i), hint = `${v.inf} = ${v.en}`, full = pre + all[i];
      if (t === 2 && doer(v)) { const ans = DID[i], base = { q: `___ ${v.pp}`, ov: o => `${o} ${v.pp}`, hint: `${hint} · ${KIM[i]}`, ans, after: full, full }; return k < 3 ? { ask: 'Who did it?', ...base, opts: shuffle([ans, WHO[i === 2 ? 0 : i], ...shuffle(DID.filter(d => d !== ans)).slice(0, 2)]) } : { ask: 'Who did it? Write it', ...base, type: true }; }
      const ans = all[i], wrong = [...new Set([...shuffle(all), ...shuffle(forms(v, t ? 0 : 1))])].filter(f => f !== ans).slice(0, 3), base = { q: `${pre}___`, ov: o => pre + o, hint, ans, after: full, full };
      return k < 2 ? { ask: 'Pick the right form', ...base, opts: shuffle([ans, ...wrong]) } : { ask: 'Write the right form', ...base, type: true };
    })));
    begin(u, `<div class="chips lntn">${TENSES.map(([n], i) => `<button class="chip ${i === t ? 'on' : ''}" data-round="${i}">${n}</button>`).join('')}</div>${TENSES[t][1] ? `<p class="lede">${esc(TENSES[t][1])}</p>` : ''}${vs.map(v => `<div class="lnv"><h3>${esc(v.inf)}</h3><p>${esc(v.en)}</p><div>${forms(v, t).map((f, i) => { const s = person(v, t, i) + f; return `<button data-say="${esc(s)}">${esc(s)}</button>`; }).join('')}</div></div>`).join('')}`, qs);
  }

  function start(u, round_) {
    haptic();
    if (u.kind === 'words' || u.kind === 'phrases') {
      const all = items(u), round = Math.min(done(u), 2), half = all.length / 2; // two rounds of new words, then all together
      const part = round === 2 ? all : all.slice(round * half, (round + 1) * half);
      const qs = u.kind === 'words'
        ? round === 2 ? shuffle(all).map((x, i) => (i % 2 ? type : hear)(x, all))
          : [...shuffle(part).map(x => pickMean(x, all)), ...shuffle(part).map((x, i) => i % 3 === 0 ? hear(x, all) : i % 3 === 1 && /^une? /.test(x.fr) ? gender(x) : pickFr(x, all)), ...shuffle(part).slice(0, 4).map(x => type(x))]
        : round === 2 ? shuffle(all).map((x, i) => i % 2 && x.fr.includes(' ') ? tiles(x, all) : hear(x, all))
          : [...shuffle(part).map(x => pickMean(x, all)), ...shuffle(part).map(x => x.fr.split(' ').length > 2 ? tiles(x, all) : pickFr(x, all))];
      const list = part.map((x, i) => `<div class="lnw"><button class="icon" data-say="${esc(x.fr)}" aria-label="Listen">${SPEAK}</button><div><b>${esc(x.fr)}</b><span>${esc(x.en)}</span></div><button class="lnadd" data-add="${all.indexOf(x)}" aria-label="Add to my notebook">+</button></div>`).join('');
      return begin(u, round === 2 ? null : `<p class="lede">Tap to listen. <b>+</b> puts a word in your own notebook.</p>${list}`, qs);
    }
    if (u.kind === 'dialogues') {
      const ls = rows(u.text), long = f => (f.match(/\p{L}+/gu) || []).sort((a, b) => b.length - a.length)[0];
      const gaps = ls.map(([who, f, en]) => ({ who, f, en, w: long(f) })).filter(g => g.w.length > 3);
      const qs = [...rows(u.more).map(([q, ok, a, b]) => ({ ask: 'About the dialogue', q, say: q, ov: o => o, opts: shuffle([ok, a, b]), ans: ok, full: ok })),
        ...shuffle(gaps).slice(0, 5).map(g => ({ ask: `Complete what ${g.who} says`, q: g.f.replace(g.w, '___'), ov: o => g.f.replace(g.w, o), hint: g.en, after: g.f, full: `${g.f} = ${g.en}`, ...choice(g, gaps, x => x.w.toLowerCase()), who: null }))];
      return begin(u, `<p class="lede">Tap a line to hear it and see what it means.</p>${ls.map(([who, f, en]) => `<button class="lnl" data-say="${esc(f)}"><small>${esc(who)}</small><b>${esc(f)}</b><span>${esc(en)}</span></button>`).join('')}`, qs);
    }
    if (u.kind === 'verbs') {
      const vs = rows(u.text).map(([inf, en, f, pp, aux]) => ({ inf, en, f: f.split(','), pp, aux }));
      return verbRound(u, vs, round_ ?? Math.min(done(u), 3));
    }
    begin(u, `<div class="lnn">${u.text.split('\n').map(p => `<p>${mark(p)}</p>`).join('')}</div>`,
      shuffle(rows(u.more)).map(([q, ok, a, b]) => ({ ask: 'Complete the sentence', q, ov: o => fill(q, o), opts: shuffle([ok, a, b]), ans: ok, after: fill(q, ok), full: fill(q, ok) })));
  }

  // ---------- lesson ----------
  let unit = null, queue = [], at = 0, first = 0, right = 0, answered = false, picked = [];
  function begin(u, intro, qs) {
    unit = u; queue = qs; at = 0; first = qs.length; right = 0;
    show('lesson'); $('#topbar').textContent = u.name; $('#lsCount').textContent = u.name; $('#lsBar').style.width = '0%';
    if (!intro) return ask();
    $('#lsBody').innerHTML = `<h2 class="lnh">${esc(u.name)}</h2>${intro}<button class="btn block" data-start style="margin-top:20px">Start</button>`;
  }
  const same = s => s.toLowerCase().replace(/œ/g, 'oe').replace(/[’‘`´]/g, "'").replace(/[\s\u00a0]+/g, ' ').replace(/[.?!]/g, '').trim();
  const plain = s => same(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function ask() {
    if (at >= queue.length) return finish();
    const c = queue[at]; answered = false; picked = [];
    $('#lsCount').textContent = `${unit.name} · ${Math.min(at + 1, queue.length)} of ${queue.length}`; $('#lsBar').style.width = at / queue.length * 100 + '%';
    $('#lsBody').innerHTML = `<div class="q">${c.say ? `<button class="icon say" data-say="${esc(c.say)}" aria-label="Listen">${SPEAK}</button>` : ''}<span class="ask">${esc(c.ask)}</span><div class="big">${c.q ? esc(c.q) : `<button class="lnear" data-say="${esc(c.say)}" aria-label="Listen again">${SPEAK}</button>`}</div>${c.hint ? `<div class="lnhint">${esc(c.hint)}</div>` : ''}</div>`
      + (c.type ? `<input id="lsType" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" aria-label="Your answer" enterkeyhint="done"><div class="lnsay"><button type="button" class="icon" data-built aria-label="Listen to what you wrote">${SPEAK}</button></div><div class="acc" id="lsAcc">${['ê', 'î', 'û', 'ç', 'ş'].map(a => `<button type="button">${a}</button>`).join('')}</div><button class="btn block" data-check style="margin-top:14px">Check</button>`
        : c.tiles ? `<div class="lnline" id="lsLine"></div><div class="lnsay"><button type="button" class="icon" data-built aria-label="Listen to your sentence">${SPEAK}</button></div><div class="lntiles" id="lsTiles">${c.tiles.map((w, i) => `<button data-t="${i}">${esc(w)}</button>`).join('')}</div><button class="btn block" data-check style="margin-top:14px">Check</button>`
          : `<div class="opts">${c.opts.map((o, i) => `<div class="optw">${c.ov ? `<button class="icon" data-say="${esc(c.ov(o))}" aria-label="Listen"${c.late ? ' hidden' : ''}>${SPEAK}</button>` : ''}<button class="opt" data-o="${i}">${esc(o)}<span class="dot"></span></button></div>`).join('')}</div>`)
      + '<div id="lsFb" role="status"></div>';
    $('#main').scrollTop = 0;
    if (c.say) say(c.say);
    if (c.type) { const i = $('#lsType'); i.focus({ preventScroll: true }); i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(i.value); } }; }
  }
  function check(given) {
    if (answered) return;
    const c = queue[at], free = c.type || c.tiles;
    if (free && !given.trim()) { toast(c.type ? 'Write your answer first' : 'Tap the words first'); return; }
    answered = true;
    const slip = c.type && !c.strict && plain(given) !== plain(c.ans) && app.slip(plain(given), plain(c.ans)), ok = free ? plain(given) === plain(c.ans) || slip : given === c.ans, accent = ok && c.type && same(given) !== same(c.ans);
    if (c.rid && !c.again) { book()[c.rid] = app.rev.mark(book()[c.rid], ok); save(); }
    if (ok) { if (!c.again) right++; } else queue.push({ ...c, again: true, opts: c.opts && shuffle(c.opts) }); // a miss comes back at the end
    $$('#lsBody .opt').forEach(b => { const v = c.opts[b.dataset.o]; if (v === c.ans) { b.classList.add('ok'); b.querySelector('.dot').textContent = '✓'; } else if (v === given) { b.classList.add('bad'); b.querySelector('.dot').textContent = '✕'; } });
    $$('#lsBody [data-check]').forEach(b => b.remove()); if (c.type) { $('#lsType').blur(); $('#lsType').readOnly = true; $('#lsAcc').remove(); }
    $('#lsFb').innerHTML = `<div class="lnfb ${ok ? 'ok' : 'bad'}"><b>${ok ? slip ? 'Almost, check the spelling' : accent ? 'Right, watch the accents' : 'Right' : 'Not quite'}</b><span class="exs"><span>${esc(c.full)}</span><button class="icon" data-say="${esc(c.after || c.say || c.ans)}" aria-label="Listen again">${SPEAK}</button></span></div><button class="btn block" data-next>Continue</button>`;
    $('#lsFb').scrollIntoView({ block: 'end' }); haptic();
    $$('#lsBody .optw [hidden]').forEach(b => { b.hidden = false; });
    if (!ok) $('#lsFb .lnfb').insertAdjacentHTML('beforeend', app.why(c, given)); // one line that says why, when a rule is sure
    if (c.after) say(c.after);
  }
  function finish() {
    const p = first ? right / first : 1, u = unit;
    if (u.id) { const l = db().learn = db().learn || {}; if ((u.kind === 'words' || u.kind === 'phrases') && done(u) < 2) { const n = items(u).length / 2, from = Math.ceil(done(u) * n), to = done(u) ? items(u).length : n; for (let i = from; i < to; i++) book()[u.id + '.' + i] = book()[u.id + '.' + i] || app.rev.first(); }
      l[u.id] = Math.min(u.rounds, (l[u.id] || 0) + 1); }
    app.points(10);
    $('#lsBar').style.width = '100%'; $('#lsCount').textContent = u.name;
    const next = u.id && (done(u) < u.rounds ? u : UNITS.find(x => x.kind === u.kind && x.n === u.n + 1));
    $('#lsBody').innerHTML = `<div class="done"><div class="big">${p >= .9 ? '🏆' : p >= .6 ? '👏' : '💪'}</div><h2>${app.hear(p >= .9 ? 'Aferîn!' : p >= .6 ? 'Baş e!' : 'Dîsa biceribîne!')}</h2><p>${right} of ${first} right on the first try.</p>${next ? `<button class="btn block" data-unit="${next.id}">Next: ${esc(next.name)}${next === u ? `, part ${done(u) + 1}` : ''}</button>` : ''}<button class="btn block soft" data-home>Back to lessons</button></div>`;
    $('#main').scrollTop = 0; if (p >= .7) confetti();
  }
  function goHome() { haptic(); app.quiet(); home(); show('learn'); }
  $('#lsX').onclick = goHome;
  $('#lsBody').addEventListener('pointerdown', e => { if (e.target.closest('#lsAcc')) e.preventDefault(); }); // keep the keyboard open
  $('#lsBody').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if ('built' in d) { const c = queue[at], v = c.type ? $('#lsType').value.trim() : picked.map(i => c.tiles[i]).join(' '); v ? app.built(c.ov ? c.ov(v) : v) : toast(c.type ? 'Write something first' : 'Tap the words first'); } // what you have put together so far
    else if (d.say) { say(d.say); b.classList.add('seen'); }
    else if ('start' in d) { haptic(); ask(); }
    else if (d.round) start(unit, +d.round);
    else if (d.o) check(queue[at].opts[d.o]);
    else if ('check' in d) check($('#lsType') ? $('#lsType').value : picked.map(i => queue[at].tiles[i]).join(' '));
    else if ('next' in d) { at++; ask(); }
    else if ('home' in d) goHome();
    else if (d.unit) start(UNITS.find(u => u.id === d.unit));
    else if (d.add) { const x = items(unit)[d.add]; toast(addWord(x, unit.name) ? 'Added to your notebook ✓' : 'Already in your notebook'); b.textContent = '✓'; haptic(); }
    else if (d.t && !answered) { const i = +d.t; picked = picked.includes(i) ? picked.filter(x => x !== i) : [...picked, i]; drawTiles(); haptic(); }
    else if (b.closest('#lsAcc')) { const i = $('#lsType'); i.setRangeText(b.textContent, i.selectionStart, i.selectionEnd, 'end'); i.focus(); }
  });
  function drawTiles() {
    $$('#lsTiles button').forEach(b => b.classList.toggle('used', picked.includes(+b.dataset.t)));
    $('#lsLine').innerHTML = picked.map(i => `<button data-t="${i}">${esc(queue[at].tiles[i])}</button>`).join('');
  }
  const allVerbs = () => window.LESSONS.verbs.flatMap(u => rows(u[1])).map(([inf, en, f, pp, aux]) => { const v = { inf, en, f: f.split(','), pp, aux }; return { inf: v.inf, en: v.en, pp: v.pp, aux: v.aux, at: TENSES.map((_, t) => forms(v, t)), forms: [...new Set([...[0, 1, 2, 3].flatMap(t => forms(v, t)), ...pp.split(',')])] }; });
  return { home, allVerbs };
};
