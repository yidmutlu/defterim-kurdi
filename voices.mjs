// Makes the sounds of the lessons with the same Kurmancî voice the app can download: node voices.mjs
// Only what is new is made. Files: audio/<folder>/<name>.mp3, listed in trip/sounds.js with the mouth movement.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { createHash } from 'node:crypto'; import { spawn, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module'; import { join } from 'node:path';
const HERE = fileURLToPath(new URL('.', import.meta.url)), rd = f => readFileSync(join(HERE, f), 'utf8'), SPEED = .92;
// who speaks: the voice (0 Berfin, 1 Renas) and how high
const WHO = { w: [0, 1], I: [0, 1.02], L: [0, .95], Z: [0, 1.14], R: [0, .88], C: [0, 1.06], G: [1, .93], K: [1, 1.05], P: [1, 1], N: [1, 1.24], H: [1, .97], T: [1, .9], M: [1, 1.12] };

function texts() {
  global.window = {}; for (const f of ['lessons.js', 'trip/course.js']) (0, eval)(rd(f)); const { LESSONS: L, TRIP: C } = window, out = new Map(); delete global.window;
  const bare = s => s.replace(/[.,!?…:;]/g, '').replace(/ +/g, ' ').trim(), add = (v, t, dir) => { t = t.trim(); const k = v === 'w' ? 'w|' + t.toLowerCase() : v + '|' + t; if (t && !out.has(k)) out.set(k, { k, v, t: v === 'w' ? t.toLowerCase() : t, dir }); };
  const words = t => bare(t).split(' ').forEach(w => { w = w.replace(/[“”]/g, ''); if (w && w !== '–') add('w', w, '00'); });
  C.raw.forEach((raw, ci) => { const dir = String(ci + 1).padStart(2, '0'); let part = false, n = -1; for (const l of raw.split('\n').slice(1)) {
    if (l.startsWith('## ')) part = true; else if (part) { const r = l.split('|'); if (r[0] === '?') r.slice(1).forEach(t => add('I', t, dir)); else add(r[0], r[1], dir); }
    else if (l.startsWith('= ')) l.slice(2).split(' ; ').forEach((x, i) => { const t = x.split('|')[0]; add('ILHCKP'[i % 6], t, dir); words(t); });
    else if (l.startsWith('> ')) { const [q, a] = l.slice(4).split('|'); add(l[2], q, dir); add('I', a, dir); words(q); }
    else if (!/^[@?] /.test(l)) { const f = l.slice(2).split('|')[0].replace(/[\[\]]/g, ''); add(l[0], f, dir); words(f); } } });
  for (const k in C.friends) { const f = C.friends[k].split('|'); if (f[1]) add(k, f[1], '09'); }
  for (const t of [...C.cheers.good, ...C.cheers.bad, ...C.cheers.end]) add('M', t, '09');
  const v = i => i % 2 ? 'K' : 'I'; let i = 0;
  for (const k of ['words', 'phrases']) for (const [, t] of L[k]) for (const l of t.split('\n')) { const f = l.split('|')[0]; f.includes(' ') ? add(v(i++), f, '09') : add('w', f, '09'); }
  for (const [, t, m] of L.dialogues) { for (const l of t.split('\n')) { const [w, f] = l.split('|'); add(w === 'Jin' ? 'L' : w === 'Tu' ? 'K' : 'G', f, '09'); } for (const l of m.split('\n')) l.split('|').forEach(t => add('I', t, '09')); }
  for (const [, , m] of L.grammar) for (const l of m.split('\n')) { const [q, ...o] = l.split('|'); for (const x of o) add('I', q.replace('___', x).replace(/ ?\(.*?\)/, ''), '09'); }
  const TENSE = new Function('src', src('verbs.js') + ';return { forms, person, DID, WHO };')();
  for (const [, t] of L.verbs) for (const l of t.split('\n')) { const [inf, en, f, pp, aux] = l.split('|'), w = { inf, en, f: f.split(','), pp, aux }; for (const t of [0, 1, 2, 3]) TENSE.forms(w, t).forEach((x, i) => add('I', TENSE.person(w, t, i) + x, '09')); }
  for (const s of rd('index.html').match(/const SEED = \[[\s\S]*?\n\];/)[0].matchAll(/\['([^']+)', '',/g)) add('I', s[1], '09');
  // everything else that can be tapped and heard: tips, notes, titles, greetings
  const tap = t => { t = t.replace(/\*\*/g, '').replace(/…/g, '').trim(); /[ .!?]/.test(t) ? add('I', t, '09') : add('w', t, '00'); }, braces = t => { for (const m of t.matchAll(/\{(.+?)\}/g)) tap(m[1]); };
  for (const raw of C.raw) for (const l of raw.split('\n')) { if (l.startsWith('? ')) { braces(l); for (const m of l.replace(/\{.+?\}/g, '').matchAll(/\*\*(.+?)\*\*/g)) if (!/^-/.test(m[1])) tap(m[1]); } if (/^(@|##) /.test(l)) tap(l.startsWith('@') ? l.slice(2).split('|')[0] : l.split('|')[1]); }
  for (const [, t] of L.grammar) braces(t);
  for (const t of ['Merheba', 'Sibe bi xêr', 'Êvar baş', 'Erê, Yiyit.', 'De em herin!', 'Aferîn!', 'Baş e!', 'Dîsa biceribîne!', 'Heta sibê!', 'Ez çayekê dixwazim.', 'Merheba! Tu çawa yî?', 'Tu çi dikî, bira?', 'Merheba, tu çawa yî?', 'Ser çavan, ez ê bêm.', 'Çay pir xweş e, destê te sax be.']) tap(t);
  return [...out.values()].map(x => ({ ...x, name: createHash('sha1').update([WHO[x.v], SPEED, x.t].join('|')).digest('hex').slice(0, 10) }));
}
const src = f => rd('src/' + f);

// a few tiny words come out silent on their own: they are read with a full stop, by the voice that says them aloud
const TINY = process.env.TINY ? JSON.parse(process.env.TINY) : { e: ['e.', 0], de: ['de.', 0] };
async function work(part, of) { // one of several workers
  const require = createRequire(import.meta.url), B = join(HERE, 'voice/');
  const M = { exports: {} }, ort = new Function('module', 'exports', 'process', 'window', 'fetch', rd('voice/ort.wasm.min.js') + ';return ort;')(M, M.exports, undefined, {}, async f => new Response(readFileSync(B + String(f).split(/[\\/]/).pop()), { headers: { 'Content-Type': 'application/wasm' } })); // the browser build, given its files from the disk
  ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false; ort.env.wasm.wasmBinary = readFileSync(B + 'ort-wasm-simd.wasm'); ort.env.wasm.wasmPaths = B;
  const make = new Function('require', '__filename', '__dirname', rd('voice/piper_phonemize.js') + ';return createPiperPhonemize;')(require, B + 'piper_phonemize.js', B);
  const cfg = JSON.parse(rd('voice/ku_TR-berfin_renas-medium.onnx.json')), session = await ort.InferenceSession.create(readFileSync(B + 'ku_TR-berfin_renas-medium.onnx'), { executionProviders: ['wasm'] });
  let ph = null, n = 0, line = '';
  const mine = texts().filter((x, i) => i % of === part && !existsSync(join(HERE, 'audio', x.dir, x.name + '.mp3')));
  for (const x of mine) {
    if (!ph || ++n % 60 === 0) ph = await make({ print: l => { line = l; }, printErr: () => {}, locateFile: f => B + f, wasmBinary: readFileSync(B + 'piper_phonemize.wasm') });
    line = ''; ph.callMain(['-l', 'ku', '--input', JSON.stringify([{ text: x.v === 'w' && TINY[x.t] ? TINY[x.t][0] : x.t }]), '--espeak_data', '/espeak-ng-data']); const ids = JSON.parse(line).phoneme_ids, [sid, pitch] = x.v === 'w' && TINY[x.t] ? [TINY[x.t][1], 1.06] : WHO[x.v], T = (a, d) => new ort.Tensor('int64', BigInt64Array.from(a.map(BigInt)), d);
    const out = await session.run({ input: T(ids, [1, ids.length]), input_lengths: T([ids.length], [1]), scales: new ort.Tensor('float32', Float32Array.from([.55, 1 / SPEED * pitch, .7]), [3]), sid: T([sid], [1]) });
    const s = out.output.data, dir = join(HERE, 'audio', x.dir); mkdirSync(dir, { recursive: true });
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'f32le', '-ar', String(Math.round(22050 * pitch)), '-ac', '1', '-i', '-', '-af', (x.t.length < 3 ? 'dynaudnorm=f=100:g=3:p=.5,' : 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-18:TP=-2,') + 'adelay=40,apad=pad_dur=0.12,aresample=24000', '-b:a', '40k', join(dir, x.name + '.mp3')], { input: Buffer.from(s.buffer, s.byteOffset, s.byteLength) });
    if (r.status) throw new Error(x.t + ' ' + r.stderr);
  }
}
async function mouth(f) { // loudness 14 times a second, 0-9
  const parts = [], p = spawn('ffmpeg', ['-v', 'error', '-i', f, '-f', 's16le', '-ar', '8400', '-ac', '1', '-']); p.stdout.on('data', d => parts.push(d)); await new Promise(ok => p.on('close', ok)); const b = Buffer.concat(parts), s = new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~1))), e = [];
  for (let i = 0; i < s.length; i += 600) { let t = 0; const n = Math.min(600, s.length - i); for (let j = 0; j < n; j++) t += s[i + j] ** 2; e.push(Math.sqrt(t / n)); } const m = Math.max(...e, 1); return { env: e.map(x => Math.min(9, Math.round(x / m * 9))).join(''), sec: s.length / 8400, peak: m };
}
if (process.argv[2] === 'work') await work(+process.argv[3], +process.argv[4]).catch(e => { console.error(String(e && e.stack || e).split('\n').filter(l => l.length < 300).slice(0, 6).join('\n')); process.exit(1); });
else if (process.argv[2] === 'list') console.log(texts().length);
else {
  const N = 4; const codes = await Promise.all(Array.from({ length: N }, (_, i) => new Promise(ok => spawn(process.execPath, [fileURLToPath(import.meta.url), 'work', i, N], { stdio: 'inherit' }).on('exit', ok)))); if (codes.some(Boolean)) process.exit(1);
  const all = texts(), S = {}, odd = [], want = new Set(); let bytes = 0;
  const memo = existsSync(join(HERE, 'src/mouth.json')) ? JSON.parse(src('mouth.json')) : {}, keep = {};
  let at = 0; await Promise.all(Array.from({ length: 6 }, async () => { while (at < all.length) { const x = all[at++], id = x.dir + x.name; memo[id] = memo[id] || await mouth(join(HERE, 'audio', x.dir, x.name + '.mp3')); } }));
  for (const x of all) { const f = join(HERE, 'audio', x.dir, x.name + '.mp3'), id = x.dir + x.name; want.add(id); const m = keep[id] = memo[id]; bytes += readFileSync(f).length; S[x.k] = id + (x.v === 'w' ? '' : m.env); if (m.sec < .2 || m.sec > 1.6 + x.t.length * .16 || m.peak < 300) odd.push(`${x.k} ${m.sec.toFixed(2)}s peak ${m.peak | 0}`); }
  for (const d of readdirSync(join(HERE, 'audio'))) for (const f of readdirSync(join(HERE, 'audio', d))) if (!want.has(d + f.replace('.mp3', ''))) unlinkSync(join(HERE, 'audio', d, f)); // made by this script, no longer used
  writeFileSync(join(HERE, 'src/mouth.json'), JSON.stringify(keep)); writeFileSync(join(HERE, 'trip/sounds.js'), '// speaker|text: folder, file, mouth movement (14 per second); w|word: single words\nwindow.TRIP_SOUNDS=' + JSON.stringify(S) + ';\n');
  writeFileSync(join(HERE, 'src/audio-mb.txt'), String(Math.ceil(bytes / 1e6))); console.log(all.length, 'sounds,', (bytes / 1e6).toFixed(1), 'MB', odd.length ? '\nlisten to these: ' + odd.join('; ') : ''); // then run build.mjs once more, for the size shown in the app
}
