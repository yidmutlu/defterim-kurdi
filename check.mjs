// Checks the lessons for mistakes a reader would notice: node check.mjs
import { readFileSync } from 'node:fs';
global.window = {}; for (const f of ['lessons.js', 'trip/course.js', 'trip/words.js']) (0, eval)(readFileSync(new URL(f, import.meta.url), 'utf8'));
const bad = [], say = (...x) => bad.push(x.join(' ')), { LESSONS: L, TRIP: T, TRIP_WORDS } = window, dup = a => a.filter((x, i) => a.indexOf(x) !== i);
const bare = s => s.replace(/[.,!?…:;“”"]/g, '').trim(), lex = new Set(TRIP_WORDS.split(';').map(x => x.split('=')[0])), miss = {}, count = { words: 0, lines: 0 };
const know = t => bare(t).split(/\s+/).forEach(w => { const l = w.toLowerCase(); if (l && !lex.has(l) && !/^[A-ZÇŞÎÛÊ]/.test(w)) (miss[l] = (miss[l] || 0) + 1); });
for (const raw of T.raw) { const stops = []; let s, part, id; for (const l of raw.split('\n')) {
  if (l.startsWith('# ')) id = l.slice(2).split('|')[0]; else if (l.startsWith('## ')) { part = l; s = null; }
  else if (part) { const r = l.split('|'); if (r.length !== (r[0] === '?' ? 5 : 3)) say('story parts', l); if (r[0] === '?') { if (new Set(r.slice(2)).size < 3) say('same answers', l); } else if (!T.cast[r[0]]) say('who', l); r[0] === '?' ? r.slice(1).forEach(know) : know(r[1]); }
  else if (l.startsWith('@ ')) stops.push(s = { n: l, w: [], l: [], r: [] }); else if (l.startsWith('? ')) s.tip = 1;
  else if (l.startsWith('= ')) { s.w = l.slice(2).split(' ; ').map(x => x.split('|')); s.w.forEach(w => { if (!w[0].includes(' ')) lex.add(w[0].toLowerCase()); }); }
  else if (l.startsWith('> ')) { const [q, a] = l.slice(4).split('|'); s.r.push(q); if (!T.cast[l[2]] || !a) say('reply', l); know(q); know(a); }
  else { const [f, m] = l.slice(2).split('|'), g = /\[(.+)\]/.exec(f); if (!T.cast[l[0]] || !m || !g) say('line', l); else { s.l.push({ f, m, g: g[1] }); know(f.replace(/[\[\]]/g, '')); } } }
  if (stops.length !== 6) say(id, 'stops', stops.length);
  for (const s of stops) { count.words += s.w.length; count.lines += s.l.length; if (s.w.length !== 10 || s.l.length !== 10 || s.r.length !== 2 || !s.tip) say(id, s.n, s.w.length, s.l.length, s.r.length);
    for (const [k, a] of [['word', s.w.map(x => x[0])], ['meaning', s.w.map(x => x[1])], ['picture', s.w.map(x => x[2]).filter(Boolean)], ['gap', s.l.map(x => x.g)], ['line', s.l.map(x => x.m)]]) if (dup(a).length) say(id, s.n, 'twice', k, dup(a)); } }
for (const k of ['words', 'phrases']) for (const [n, t] of L[k]) { const r = t.split('\n').map(l => l.split('|')); count[k + 'L'] = (count[k + 'L'] || 0) + r.length; if (r.length % 2) say(n, 'odd', r.length); if (r.some(x => x.length !== 2)) say(n, 'parts'); if (dup(r.map(x => x[0])).length || dup(r.map(x => x[1])).length) say(n, 'twice', dup(r.map(x => x[0])), dup(r.map(x => x[1]))); }
for (const [n, t, m] of L.dialogues) { if (t.split('\n').some(l => l.split('|').length !== 3) || m.split('\n').some(l => l.split('|').length !== 4)) say(n, 'parts'); }
for (const [n, , m] of L.grammar) for (const l of m.split('\n')) { const r = l.split('|'); if (r.length !== 4 || !r[0].includes('___') || new Set(r).size < 4) say(n, l); }
for (const [n, t] of L.verbs) for (const l of t.split('\n')) { const r = l.split('|'); if (r.length !== 5 || r[2].split(',').length !== 5 || (r[4] === 'i' && r[3].split(',').length !== 5)) say(n, l); }
// Progress is saved by place (city, stop, number of the line; topic number), so places never move once published: correct a text in place, add only at the end.
import { writeFileSync, existsSync } from 'node:fs';
const LOCK = new URL('src/places.json', import.meta.url), now = { trip: T.raw.map(r => { const l = r.split('\n'); return [l[0].slice(2).split('|')[0], ...l.filter(x => x.startsWith('= ')).map((x, i) => x.slice(2).split(' ; ').map(w => w.split('|')[0]))]; }), ...Object.fromEntries(['words', 'phrases', 'dialogues', 'verbs', 'grammar'].map(k => [k, L[k].map(u => [u[0], k === 'words' || k === 'phrases' ? u[1].split('\n').length : 0])])) };
if (process.argv[2] === 'publish' || !existsSync(LOCK)) { if (!bad.length) writeFileSync(LOCK, JSON.stringify(now)); }
else { const was = JSON.parse(readFileSync(LOCK, 'utf8'));
  was.trip.forEach((c, i) => { const n = now.trip[i]; if (!n || n[0] !== c[0]) return say('MOVED: city', c[0]); c.slice(1).forEach((ws, s) => { const a = n[s + 1] || []; const moved = ws.filter((w, j) => a[j] !== w && a.includes(w)); if (moved.length || a.length < ws.length) say('MOVED:', c[0], 'stop', s + 1, moved.join()); }); });
  for (const k of ['words', 'phrases', 'dialogues', 'verbs', 'grammar']) was[k].forEach(([n, c], i) => { const at = now[k].findIndex(x => x[0] === n); if (at >= 0 && at !== i || !now[k][i] || now[k][i][1] < c) say('MOVED:', k, n); }); }
console.log(count); console.log('no meaning on tap:', Object.keys(miss).join(' ') || 'none'); console.log(bad.join('\n') || 'all fine'); if (bad.length) process.exit(1);
