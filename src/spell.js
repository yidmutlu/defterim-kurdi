// Defterim Kurmancî — a gentle look at what you type when adding a word: a missing ê, î, û, ç or ş, or a Turkish ı.
// It knows only the Kurmancî inside this app. No advice is better than wrong advice, and it never changes anything by itself.
window.Spell = verbs => {
  const low = s => s.replace(/İ/g, 'i').toLowerCase().replace(/'/g, '’'), plain = s => low(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i'), split = s => low(s || '').match(/[a-zà-ÿığş]+/g) || [];
  const D = new Map(), P = new Map(), TR = new Set(), whole = new Map(), key = s => plain(s).replace(/[^a-z]+/g, ' ').trim();
  const put = w => { if (!D.has(w)) { const k = plain(w); P.has(k) ? P.get(k).push(w) : P.set(k, [w]); } D.set(w, (D.get(w) || 0) + 1); };
  const say = (ku, tr) => { split(ku).forEach(put); split(tr).forEach(w => TR.add(w)); }, item = (ku, tr) => { say(ku, tr); if (/ /.test(ku)) { const k = key(ku); if (!whole.has(k)) whole.set(k, ku); } };
  for (const x of window.TRIP_WORDS.split(';')) say(...x.split('='));
  for (const r of window.TRIP.raw) for (const l of r.split('\n')) {
    if (l.startsWith('= ')) l.slice(2).split(' ; ').forEach(x => item(...x.split('|')));
    else if (/^[A-Z]:/.test(l)) { const [k, t] = l.slice(2).split('|'); item(k.replace(/[\[\]]/g, ''), t); } else if (/^[A-Z]\|/.test(l)) item(...l.slice(2).split('|'));
  }
  for (const k of ['words', 'phrases']) window.LESSONS[k].forEach(u => u[1].split('\n').forEach(x => item(...x.split('|'))));
  for (const { inf, forms } of verbs) { split(inf).forEach(put); forms.forEach(f => split(f).forEach(put)); }
  function word(w) { // the same word with its own letters, or null
    if (w.length < 2 || D.has(w)) return null; const c = (P.get(plain(w)) || []).slice().sort((a, b) => D.get(b) - D.get(a)); return c.length && (c.length < 2 || D.get(c[0]) > 2 * D.get(c[1])) ? c[0] : null; // two that fit equally well: say nothing
  }
  return {
    async more() {},
    check(text) {
      const t = text.trim(); if (!t) return null; const all = whole.get(key(t)), bare = s => low(s).replace(/[^a-zà-ÿığş ]/g, '').trim();
      if (all && bare(all) !== bare(t)) return { fix: all.replace(/[.?!]$/, '') + (/[?!]$/.exec(t) || [''])[0], why: 'accent' }; // a whole sentence from the lessons
      let changed = false; const fix = t.replace(/[A-Za-zÀ-ÿıİğĞşŞ]+/g, w => { const g = word(low(w)); if (!g) return w; changed = true; return w[0] !== low(w)[0] ? g[0].toUpperCase() + g.slice(1) : g; });
      return changed ? { fix, why: 'accent' } : null;
    },
    french(text) { const w = split(text); return w.length > 0 && w.length < 6 && w.every(x => D.has(x)) && w.some(x => !TR.has(x)); }
  };
};
