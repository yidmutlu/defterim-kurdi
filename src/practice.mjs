// Why an answer was wrong, sentences that come back, and the Train page (trip/more.js + trip/rules.js).
// The same changes go into all Defterim apps: [file, what it says, what it will say]
export const more = [
['trip/trip.js', ".forEach(x => { t.rev[x.id] = t.rev[x.id] || app.rev.first(); }); save();", ".forEach(x => { t.rev[x.id] = t.rev[x.id] || app.rev.first(); }); save();"],
['trip/trip.js', "if (n.stop) n.stop.w.forEach(", "if (n.stop) more.learned(n, was).forEach("],
['trip/trip.js', "${dueWords().length ? `<button data-review class=\"trev\">Review ${Math.min(15, dueWords().length)}</button>` : ''}", "${more.button()}"],
['trip/trip.js', "else if ('review' in d) start({ id: 'review', type: 'review', name: 'Review', city: C.cities[0], ci: NODES[Math.max(0, current())].ci, max: 0 });", "else if ('hub' in d) more.hub();"],
['trip/trip.js', /    if \(n\.type === 'review'\) return dueWords\(\)[^\n]*\n/, ""],
['trip/trip.js', "// words of finished stops, on the day they should come back", "// words and sentences of finished stops, on the day they should come back"],
['trip/trip.js', "Q.reply(pick(s.r), s), hard(Q.type(m[8])), ...aloud(m[1])", "Q.reply(pick(s.r), s), hard(Q.type(m[8])), ...(canTalk() ? [more.reply(pick(s.r))] : [])"],
['trip/trip.js', "const back = paused && paused.n === n && paused; paused = null; const qs = back ? back.qs : lesson(n); if (!qs.length) return; L = back ||", "const back = paused && paused.n === n && paused; paused = null; begin(n, back ? back.qs : lesson(n), back);\n  }\n  function begin(n, qs, back) {\n    if (!qs.length) return; L = back ||"],
['trip/trip.js', "function close(moved) { quiet();", "function close(moved) { more.stop(); quiet();"],
['trip/trip.js', "<button data-ear>${ic.mic}<b>Tap to speak</b></button>", "<button data-ear>${ic.mic}<b>${q.free ? 'Tap to answer' : 'Tap to speak'}</b></button>"],
['trip/trip.js', "Tap, say the sentence, tap again. Then compare.</p><div hidden><button data-mine>My voice</button><button data-hear>${esc(C.cast[q.x.v])}</button></div>", "Tap, ${q.free ? 'answer' : 'say the sentence'}, tap again. Then compare.</p><div hidden><button data-mine>My voice</button>${q.free ? `<button data-os=\"${esc(q.sayAns)}\">${esc(q.ans)}</button>` : `<button data-hear>${esc(C.cast[q.x.v])}</button>`}</div>"],
['trip/trip.js', "spans = $$('#lb .said>span'), want", "spans = q.free ? [] : $$('#lb .said>span'), want"],
['trip/trip.js', "    q.show.split(' ').forEach((w, i) => words(w)", "    (q.free ? q.sayAns : q.show).split(' ').forEach((w, i) => words(w)"],
['trip/trip.js', "b.querySelector('b').textContent = 'Tap to speak';", "b.querySelector('b').textContent = q.free ? 'Tap to answer' : 'Tap to speak';"],
['trip/trip.js', "      react(who(), false); if (++q.tries < 3)", "      if (q.free) return more.heard(me.text);\n      react(who(), false); if (++q.tries < 3)"],
['trip/trip.js', "    haptic(); $('#lb').classList.add('locked');", "    const given = q.t === 'tiles' ? L.picked.map(i => q.tiles[i]).join(' ') : q.t === 'type' ? $('#lin').value : q.opts && q.opts[L.sel], whyNot = ok && !q.tip || given == null ? '' : more.line(more.forTrip(q, given)); // before the same question is mixed again\n    haptic(); $('#lb').classList.add('locked');"],
['trip/trip.js', "${esc(q.en ? q.x.fr : m)}</small>` : ''}</div>", "${esc(q.en ? q.x.fr : m)}</small>` : ''}${whyNot}</div>"],
['trip/trip.js', "    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; prime();", "    const b = e.target.closest('button'); if (!b || b.disabled || b.classList.contains('hear')) return; const d = b.dataset; prime(); if (more.tap(d)) return;"],
['trip/trip.js', "if (L.n.type !== 'review') { if (L.done) L.at++;", "if (L.n.type !== 'review') { if (L.done) L.at++;"],
['trip/trip.js', /\n  return \{ (?=mood\(\) \{|bump: xp|sayFile, bump)/, "\n  const more = window.TripMore({ $, $$$$, esc, shuffle, app, ALL, NODES, C, A, ic, Q, S, lvl, st, save, some, gloss, bare, plain, low, nb, rich, open, close: () => close(false), begin, reward, speak, quiet, wake, canTalk, L: () => L, due: dueWords, unhush: () => { hushTill = 0; }, cityNow: () => NODES[Math.max(0, current())].ci, file: x => { const s = find(x.v, x.raw || x.fr); return s ? file(url(s)) : Promise.reject(Error('no voice')); } });\n  return { why: more.forTopic, line: more.line, walking: more.walking, "],
['learn.js', "const choice = (x, pool, f) => ({ ans: f(x),", "const choice = (x, pool, f) => ({ who: v => pool.find(o => f(o) === v), ans: f(x),"],
['learn.js', "...choice(g, gaps, x => x.w.toLowerCase()) }", "...choice(g, gaps, x => x.w.toLowerCase()), who: null }"],
['learn.js', "    if (c.after) say(c.after);\n", "    if (!ok) $('#lsFb .lnfb').insertAdjacentHTML('beforeend', app.why(c, given)); // one line that says why, when a rule is sure\n    if (c.after) say(c.after);\n"],
['learn.js', /return \{ inf(: v\.inf)?, en(: v\.en)?, forms: /, "return { inf: v.inf, en: v.en, pp: v.pp, aux: v.aux, at: TENSES.map((_, t) => forms(v, t)), forms: "],
['learn.js', "  return { home, allVerbs };", "  return { home, allVerbs };"],
['index.html', /<script src="trip\/trip\.js\?v=(\d+)"><\/script>/, '<script src="trip/rules.js?v=$1"></script>\n<script src="trip/more.js?v=$1"></script>\n<script src="trip/trip.js?v=$1"></script>'],
['index.html', "  silent: silentWavUrl\n};", "  silent: silentWavUrl, verbs: () => lessons.allVerbs(), leave: () => leaving(), why: (c, given) => trip.line(trip.why(c, given))\n};"],
['sw.js', /'trip\/trip\.js\?v=(\d+)'/, "'trip/rules.js?v=$1', 'trip/more.js?v=$1', 'trip/trip.js?v=$1'"],
['trip/trip.css', /$/, `
/* why it was wrong */
.lwhy,.lnfb .lwhy{margin:9px 0 0!important;font-size:16px!important;font-weight:600!important;line-height:1.38;color:var(--i0,inherit)}.lnfb .lwhy{font-size:15px!important}.lwhy .hear{display:inline;border:0;background:none;padding:0;font:inherit;font-weight:800;color:var(--bli,inherit);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-align:left}.lwhy strong{font-weight:800}
/* the Train page */
.trev i{font-style:normal;margin-left:7px;padding:1px 7px;border-radius:9px;background:#06202c;color:#8bd8fb;font-size:13px}
.lhub{display:grid;gap:10px;align-content:start}.lhub button{display:flex;align-items:center;gap:15px;width:100%;text-align:left;padding:13px 16px;min-height:72px;border:2px solid var(--ln);border-bottom-width:4px;border-radius:16px;background:var(--b0);color:var(--i0)}.lhub button:active{transform:translateY(2px);border-bottom-width:2px;margin-bottom:2px}.lhub button:disabled{opacity:.45}.lhub span{flex:0 0 42px;height:42px;border-radius:13px;display:grid;place-items:center;background:var(--bls);color:var(--bli)}.lhub svg{width:25px;height:25px}.lhub b,.lhub small{display:block}.lhub b{font-size:18px;font-weight:800}.lhub small{font-size:14.500px;color:var(--i1)}
/* listen and repeat */
.lwalk{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:100%;gap:8px}.lwface{height:170px}.lwface .ch{height:170px;width:auto}.lwalk em{font-style:normal;font-weight:800;font-size:15px;padding:5px 14px;border-radius:12px;background:var(--bls);color:var(--bli)}.lwalk em.mine{background:var(--gns);color:var(--gni)}.lwalk p{margin:8px 0 0;font-size:25px;font-weight:800;line-height:1.28;min-height:2.56em;display:grid;place-items:center}.lwalk small{font-size:17px;color:var(--i1);min-height:2.8em}
.lwkeys{display:flex!important;justify-content:center;align-items:center;gap:26px}.lwkeys button{width:58px;height:58px;border:0;border-radius:50%;background:var(--b1);color:var(--i0);display:grid;place-items:center}.lwkeys [data-walk=play]{width:76px;height:76px;background:var(--gn);color:#06202c}.lwkeys svg{width:28px;height:28px}.lwkeys [data-walk=back] svg{transform:scaleX(-1)}
`],
];
export const leave = [
['index.html', "document.addEventListener('visibilitychange', () => { // leaving the app, or locking the phone: nothing of ours stays behind as \"now playing\"\n  if (!document.hidden) return;", "const leaving = () => { // leaving the app, or locking the phone: nothing of ours stays behind as \"now playing\", except listen and repeat, which is meant to go on\n  if (!document.hidden || trip.walking()) return;"],
['index.html', "navigator.mediaSession.playbackState = 'none'; } catch (e) {} try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) {}\n});", "navigator.mediaSession.playbackState = 'none'; } catch (e) {} try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) {}\n};\ndocument.addEventListener('visibilitychange', leaving);"],
];
export const leaveOld = [['index.html', "  silent: silentWavUrl, verbs: () => lessons.allVerbs(), leave: () => leaving(),", "  silent: silentWavUrl, verbs: () => lessons.allVerbs(), leave: () => { if (keepAlive) keepAlive.pause(); },"]];
// your own example sentence in Write, with the word left out (not in the Kurmancî app, which has no Practice tab)
export const own = [
['index.html', "wz = byNeed(ask).slice(0, 10).map((w, i) => ({ w, ear: i % 3 === 2 }));", "wz = byNeed(ask).slice(0, 10).map((w, i) => ({ w, ear: i % 3 === 2, gap: i % 3 !== 2 && gapOf(w) }));"],
['index.html', "function showW() {\n  if (wi >= wz.length) return finish(); const { w, ear, again } = wz[wi];", "const gapOf = w => { // the word inside the example you wrote yourself: whole, or its longest part\n  const ex = w.ex || '', low = ex.toLowerCase(), core = noArt(w.fr.toLowerCase().replace(/\\(.*?\\)/g, '').replace(/[.?!¿¡]/g, '').trim()), letter = c => !!c && /[\\p{L}]/u.test(c);\n  for (const t of [core, ...core.split(/[\\s’']+/).filter(x => x.length > 3).sort((a, b) => b.length - a.length)]) { if (!t) continue; for (let i = low.indexOf(t); i >= 0; i = low.indexOf(t, i + 1)) if (!letter(low[i - 1]) && !letter(low[i + t.length])) return ex.trim().length > t.length + 3 && { a: ex.slice(0, i), t: ex.slice(i, i + t.length), b: ex.slice(i + t.length) }; }\n  return null;\n};\nfunction showW() {\n  if (wi >= wz.length) return finish(); const { w, ear, again, gap } = wz[wi];"],
['index.html', ">${f} ${esc(w[l])}</span>`).join('')}</span>`;\n  $('#wSay').hidden = true;", ">${f} ${esc(w[l])}</span>`).join('')}</span>${gap ? `<span class=\"wgap\">${esc(gap.a)}<u></u>${esc(gap.b)}</span>` : ''}`; if (gap && !ear) $('#wQ .ask').textContent = 'write the missing part of your sentence';\n  $('#wSay').hidden = true;"],
['index.html', "  const { w, again } = wz[wi], v = $('#wIn').value;", "  const { w, again, gap } = wz[wi], v = $('#wIn').value;"],
['index.html', /(all = \[w\.fr, \.\.\.w\.fr\.split\(\/\\s\*\[\\\/,\]\\s\*\/\)|forms = \[w\.fr, \.\.\.w\.fr\.split\(\/\\s\*\[\\\/,\]\\s\*\/\))(?=\])/, "$1, ...(gap ? [gap.t] : [])"],
['index.html', "if (!ok && !again) wz.push({ w, again: true });", "if (!ok && !again) wz.push({ w, again: true, gap });"],
['index.html', "<span>${esc(w.fr)}</span></div>`; $('#wIn').readOnly = true;", "<span>${esc(w.fr)}</span>${ok ? '' : trip.line(trip.why({ ans: gap ? gap.t : w.fr }, v))}</div>`; if (gap) { const u = $('#wQ u'); if (u) u.textContent = gap.t; } $('#wIn').readOnly = true;"],
['index.html', "$('#wSay').hidden = false; $('#wSay').onclick = () => say(w.fr); haptic(); say(w.fr);", "$('#wSay').hidden = false; $('#wSay').onclick = () => say(gap ? w.ex : w.fr); haptic(); say(gap ? w.ex : w.fr);"],
['index.html', ".lntiles .used{opacity:.25}", ".lntiles .used{opacity:.25}\n.wgap{display:block;margin-top:14px;font-size:20px;line-height:1.4;font-weight:600}.wgap u{display:inline-block;min-width:74px;text-align:center;text-decoration:none;border-bottom:2px solid currentColor}"],
];
