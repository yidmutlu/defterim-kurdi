// Every sentence you put together yourself can be heard, right or wrong: in the blank, from tiles, or typed.
// The same changes go into all Defterim apps: [file, what it says, what it will say]
export const built = [
['trip/trip.js', "  function hush() { if (talker)", `  // a sentence you have put together yourself is read by the app's own voice, right or wrong: the recorded voice would give the right one away
  let telling = false; const gapped = (q, w) => q.show.replace('____', w), isGap = q => q.t === 'pick' && !!q.show && q.show.includes('____');
  const EAR = (off = '') => \`<button data-built aria-label="Listen to your sentence"\${off}>\${ic.ear}</button>\`;
  async function sayBuilt(t) {
    t = (t || '').replace(/\\u00a0/g, ' ').trim(); if (!t) return; quiet(); t = t.replace(/\\p{L}/u, c => c.toUpperCase());
    if (app.voiced()) { app.say(t); telling = true; return; }
    const ws = t.split(' ').map(w => bare(w).toLowerCase()).filter(w => w && find('w', w)); if (!ws.length) return app.say(t); // no voice on this phone: the recorded words, one after another
    let mine = playing; for (const w of ws) { mine++; await speak('w', w); if (playing !== mine) return; }
  }
  function myWords() { const q = L.qs[L.at]; return isGap(q) ? L.done ? '' : gapped(q, L.sel === null ? '…' : q.opts[L.sel]) : q.t === 'tiles' ? L.picked.map(i => q.tiles[i]).join(' ') : q.t === 'type' ? $('#lin').value : ''; }
  function hush() { if (talker)`],
['trip/trip.js', "const me = ++playing; hush();", "const me = ++playing; hush(); if (telling) { telling = false; app.hush(); }"],
['trip/trip.js', "function quiet() { playing++; hush(); el.pause(); }", "function quiet() { playing++; hush(); el.pause(); if (telling) { telling = false; app.hush(); } }"],
['trip/trip.js', "if (q.t === 'pick') h += scene(q, `${q.auto || q.big ? ears(q) : ''}", "if (q.t === 'pick') h += scene(q, `${q.auto || q.big ? ears(q) : ''}${isGap(q) ? `<span class=\"lear\">${EAR()}</span>` : ''}"],
['trip/trip.js', "`<div class=\"lline\"></div>", "`<div class=\"lline\"></div>${q.en ? '' : `<div class=\"lsayit\">${EAR(' disabled')}</div>`}"],
['trip/trip.js', /(<button data-a="\$\{a\}">\$\{a\}<\/button>`\)\.join\(''\)\})<\/div>`;/, "$1${EAR()}</div>`;"],
['trip/trip.js', "    if (d.os) return speak('I', d.os);", "    if ('built' in d) { const t = myWords(); if (L.done) L.heard = true; return t ? sayBuilt(t) : isGap(L.qs[L.at]) ? hear() : 0; }\n    if (d.os) return speak('I', d.os);"],
['trip/trip.js', "else if (q.fr === 1) speak('I', q.opts[L.sel]); }", "else if (isGap(q)) { const u = $('#lb u'); if (u) u.textContent = q.opts[L.sel]; speak('I', q.opts[L.sel]); } else if (q.fr === 1) speak('I', q.opts[L.sel]); }"],
['trip/trip.js', "    $('#lf [data-check]').disabled = !L.picked.length;", "    $('#lf [data-check]').disabled = !L.picked.length; const e = $('#lb [data-built]'); if (e) e.disabled = !L.picked.length;"],
['trip/trip.js', "home, quiet, close: () =>", "home, quiet, sayBuilt, close: () =>"],
['trip/trip.css', /$/, "\n/* listen to the sentence you are putting together */\n.lsayit{display:flex;justify-content:flex-end;margin:-18px 0 14px}.lsayit button{border:0;background:none;color:var(--bl);width:48px;height:44px;display:grid;place-items:center;transition:opacity .15s}.lsayit button:disabled{opacity:.3}.lsayit button:active{transform:scale(.88)}.lsayit svg{width:28px;height:28px}.lacc [data-built]{margin-left:auto;color:var(--bl);display:grid;place-items:center}.lacc [data-built] svg{width:24px;height:24px}\n"],
['learn.js', "<div class=\"lnline\" id=\"lsLine\"></div>", "<div class=\"lnline\" id=\"lsLine\"></div><div class=\"lnsay\"><button type=\"button\" class=\"icon\" data-built aria-label=\"Listen to your sentence\">${SPEAK}</button></div>"],
['learn.js', "enterkeyhint=\"done\"><div class=\"acc\" id=\"lsAcc\">", "enterkeyhint=\"done\"><div class=\"lnsay\"><button type=\"button\" class=\"icon\" data-built aria-label=\"Listen to what you wrote\">${SPEAK}</button></div><div class=\"acc\" id=\"lsAcc\">"],
['learn.js', "    if (d.say) { say(d.say);", "    if ('built' in d) { const c = queue[at], v = c.type ? $('#lsType').value.trim() : picked.map(i => c.tiles[i]).join(' '); v ? app.built(c.ov ? c.ov(v) : v) : toast(c.type ? 'Write something first' : 'Tap the words first'); } // what you have put together so far\n    else if (d.say) { say(d.say);"],
['index.html', "  hear, rev, slip, points, progress,", "  built: t => trip.sayBuilt(t), voiced: () => true, hush() { voiceTok++; if ('speechSynthesis' in window) speechSynthesis.cancel(); clearTimeout(speakTimer); if (voiceEl && voiceEl.dataset.url) voiceEl.pause(); },\n  hear, rev, slip, points, progress,"],
['index.html', "[data-w=ex],#eSay", "[data-w=ex],[data-built],#eSay"],
['index.html', ".lntiles .used{opacity:.25}", ".lntiles .used{opacity:.25}\n.lnsay{display:flex;justify-content:flex-end;margin:6px 0}"],
];
