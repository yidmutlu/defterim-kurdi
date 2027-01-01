// Defterim Kurmancî — made from the French Defterim, so both stay the same app.
//   node build.mjs            from the French version it is built on now (src/base.txt)
//   node build.mjs new        from the newest published French version, which then becomes the base
// Only src/ is written by hand. Every change to the French app is listed below; if one no longer fits
// a newer Defterim, the build stops and says which, instead of quietly leaving French behind.
// After a build that changed any text, run voices.mjs for the new sounds.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import { built } from './src/built.mjs';
import { more as practice, leaveOld } from './src/practice.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), FROM = [process.env.DEFTERIM, join(HERE, '..', 'defterim'), join(homedir(), 'Desktop', 'defterim')].find(p => p && existsSync(join(p, '.git'))), // the French app: beside this folder, or on the desktop
  BASE = join(HERE, 'src/base.txt'),
  REF = process.argv[2] === 'new' ? 'origin/main' : process.argv[2] || readFileSync(BASE, 'utf8').trim();
if (!FROM) { console.error('The French Defterim was not found. Put it beside this folder, or name its folder in DEFTERIM.'); process.exit(1); }
const git = (...a) => execFileSync('git', ['-C', FROM, ...a], { maxBuffer: 1 << 28 });
const VERSION = JSON.parse(readFileSync(join(HERE, 'src/version.json'), 'utf8')).version;
const FV = JSON.parse(git('show', `${REF}:version.json`)).version;
const src = f => readFileSync(join(HERE, 'src', f), 'utf8').replace(/\r\n/g, '\n');
const errors = [], put = (f, s) => { mkdirSync(dirname(join(HERE, f)), { recursive: true }); writeFileSync(join(HERE, f), s); };

const own = f => built.filter(x => x[0] === f).map(x => [x[1], x[2].replace('voiced: () => true', 'voiced: () => vReady')]); // hearing the sentence you are putting together (in the French app from version 40)
function make(file, more) {
  const list = [...own(file), ...more, ...practice.concat(leaveOld).filter(x => x[0] === file).map(x => [x[1], x[2]])]; // why an answer was wrong, and the Train page (in the French app from version 41)
  let s = git('show', `${REF}:${file}`).toString('utf8').replace(/\r\n/g, '\n');
  for (const [from, to] of [...list, ...EVERYWHERE]) {
    const must = list.some(x => x[0] === from), hit = typeof from === 'string' ? s.includes(from) : s.search(from) >= 0;
    if (!hit) { if (must) errors.push(`${file}: not found: ${String(from).slice(0, 110)}`); continue; }
    s = typeof from === 'string' ? s.split(from).join(to) : s.replace(from, to);
  }
  if (/^(index\.html|learn\.js|trip\/trip\.js)$/.test(file)) s = s.replace(/\bFrench\b/g, 'Kurmancî');
  put(file, s); return s;
}

// The two apps may live on the same web address, where they share the phone's storage: nothing may have the same name.
const EVERYWHERE = [
  [/(['"`])defterim\./g, '$1defterimku.'], [/defterim-voice/g, 'defterimku-voice'], [/(['"])lastList\1/g, '$1defterimku.lastList$1'],
  [new RegExp(`\\?v=${FV}\\b`, 'g'), `?v=${VERSION}`],
  [/#e8954a/g, '#3fb5b0'], [/#f0a868/g, '#6fd0cb'], [/232,149,74/g, '63,181,176'], // turquoise, to tell the two apps apart
];
const KEYS = `['ê', 'î', 'û', 'ç', 'ş']`;

make('index.html', [
  [`const VERSION = ${FV};`, `const VERSION = ${VERSION};`],
  ['<title>Defterim</title>', '<title>Defterim Kurmancî</title>'], ['content="Defterim"', 'content="Kurmancî"'],
  ["'yidmutlu/defterim-data'", "'yidmutlu/defterim-kurdi-data'"], ['<b>defterim-data</b>', '<b>defterim-kurdi-data</b>'], ['defterim-backup-', 'defterim-kurmanci-backup-'],
  ['a little French notebook.', 'a little Kurmancî notebook.'], ['a little French notebook<br>', 'a little Kurmancî notebook<br>'],
  ['Search French, English or Türkçe', 'Search Kurmancî, Türkçe or English'], ['Ready-made French', 'Ready-made Kurmancî'],
  ['Hear French even on silent', 'Hear your own words too'], ['Get the built-in female voice (100 MB, once)', 'Get the built-in Kurmancî voice (115 MB, once)'],
  ['<label class="field">French</label>', '<label class="field">Kurmancî</label>'], ['placeholder="avoir l’air"', 'placeholder="Çi dikî?"'],
  ['placeholder="to look, to seem"', 'placeholder="What are you doing?"'], [/placeholder="Il a l.air fatigué\."/, 'placeholder="Tu çi dikî, bira?"'], ['masculine, informal, tip', 'who says it, where you heard it'], ['placeholder="gibi görünmek"', 'placeholder="Ne yapıyorsun?"'],
  ['<b>french = english = türkçe</b>', '<b>kurmancî = türkçe</b>'], ['Türkçe is optional: <i>french = english</i> also works.', 'With English too: <i>kurmancî = english = türkçe</i>.'],
  [/placeholder="avoir besoin de = [^"]*"/, 'placeholder="Ser çavan = Başım gözüm üstüne&#10;Destê te sax be = Eline sağlık"'],
  ["en = (m[1] || '').trim(), tr = m.slice(2).join(', ').trim()", "en = m.length > 2 ? m[1].trim() : '', tr = (m.length > 2 ? m.slice(2).join(', ') : m[1]).trim()"],
  ['Write it in French', 'Write it in Kurmancî'], ['write it in French', 'write it in Kurmancî'], ['Write the French first', 'Write the Kurmancî first'], ['Add an English or Türkçe meaning', 'Add a Türkçe or English meaning'],
  ["const ACC = ['é','è','ê','ë','à','â','ç','î','ï','ô','û','ù','œ','’','«','»'];", `const ACC = ['ê','î','û','ç','ş','Ê','Î','Û','Ç','Ş','’'];`],
  [/const SEED = \[[\s\S]*?\n\];/, `const SEED = [
  ['Çi dikî?', '', 'Tu çi dikî, bira?', 'Ne yapıyorsun?'],
  ['Tu çawa yî?', '', 'Merheba, tu çawa yî?', 'Nasılsın?'],
  ['Ser çavan', '', 'Ser çavan, ez ê bêm.', 'Başım gözüm üstüne'],
  ['Destê te sax be', '', 'Çay pir xweş e, destê te sax be.', 'Eline sağlık'],
  ['Xwedê ji te razî be', '', '', 'Allah senden razı olsun'],
];`],
  ["db.settings.qLang || 'en'", "db.settings.qLang || 'tr'"],
  ['<button data-l="en" class="on">🇬🇧 English</button><button data-l="tr">🇹🇷 Türkçe</button>', '<button data-l="tr" class="on">🇹🇷 Türkçe</button><button data-l="en">🇬🇧 English</button>'],
  ['data-fr="Bonjour">Bonjour</button>', 'data-fr="Merheba">Merheba</button>'],
  ["h >= 5 && h < 18 ? 'Bonjour' : 'Bonsoir'", "h >= 5 && h < 12 ? 'Sibe bi xêr' : h >= 12 && h < 18 ? 'Merheba' : 'Êvar baş'"],
  ["'Bravo !' : p >= .6 ? 'Pas mal !' : 'Courage !'", "'Aferîn!' : p >= .6 ? 'Baş e!' : 'Dîsa biceribîne!'"], ['À demain !', 'Heta sibê!'],
  ['🇫🇷 French', 'Kurmancî'], ['French<small>then 🇬🇧 English + 🇹🇷 Türkçe</small>', 'Kurmancî<small>then the meaning</small>'], ['then French', 'then Kurmancî'],
  ["d('verbs', 6), D.verbs.length * 6", "d('verbs', 4), D.verbs.length * 4"],
  // no flashcards here: Kurmancî is for talking, so the app opens on the lessons and the notebook only keeps words
  [/(<span class="ind" id="ind"><\/span>\n)(  <button data-tab="words") class="on"(>.*?<\/button>\n)  <button data-tab="practice">.*?<\/button>\n(  <button data-tab="learn">.*?<\/button>\n)/, '$1$4$2$3'],
  ["show('words'); window.appReady = true;", "goTab('learn'); window.appReady = true;"], ['</style>', '#cta,#lbGo,#lbNot{display:none!important}\n</style>'],
  ['data-fr="Oui, Yiit.">Oui Yiğit', 'data-fr="Erê, Yiyit.">Erê Yiğit'], ['On y va !', 'De em herin!'],
  [/<ol><li>A topic video[\s\S]*?<\/ol>/, '<ol><li>One stop on the trip<small>listen, then say every line aloud</small></li><li>Two sentences for real<small>say them to someone the same day</small></li><li>Listen to people<small>“Hêdî bêje” when it is too fast</small></li><li>Words<small>write down what you heard</small></li></ol>'],
  // the cat inside the app is the one on the icon: cream, one turquoise ear, a kilim scarf
  [/(const id = 'shino' \+ n\+\+; return )`<svg[^`]*<\/svg>`/, (_, k) => k + '`' + src('shino.svg').trim() + '`'],
  ["/ !$/.test(title) ? hear(title)", "/!$/.test(title) ? hear(title)"], [/<br><small>Spelling help made from Lexique[^<]*<\/small>/, ''],
  ['function playMe() { if (!me) return;', 'function playMe() { if (!me) return; trip.quiet();'],
  // the year in the signature: the phone's own calendar, never earlier than 2027. Fits a French version with or without it
  [/ · (?:est\. 2026|© <span class="yr">2027<\/span>)<br>/g, ' · © <span class="yr">2027</span><br>'],
  [/(const greet = \(\) => \{ const h = new Date\(\)\.getHours\(\);)(?: \$\$\('\.yr'\)\.forEach\(e => \{[^}]*\}\);)?/, (_, g) => g + " $$('.yr').forEach(e => { e.textContent = Math.max(2027, new Date().getFullYear()); });"],
  // made to last: sync trouble is told on the opening screen too; words that live on one phone only get a quiet line and a dot
  ["set.qLang || 'en'", "set.qLang || 'tr'"],
  ["late ? [`Not synced for ${Math.floor((Date.now() - st.last) / 86400000)} days.`, 'Sync'] : null;", "late ? [`Not synced for ${Math.floor((Date.now() - st.last) / 86400000)} days.`, 'Sync'] : !on && db.words.filter(w => !/^seed\\d/.test(w.id)).length > 25 && Date.now() - (+localStorage.getItem('defterimku.filed') || 0) > 90 * 86400000 ? ['Your words are only on this phone.', 'Protect'] : null; document.body.classList.toggle('needs', !!bad);"],
  ["renderCloud(); renderUndo(); afterOpening(", "renderCloud(); renderUndo(); afterOpening(() => setTimeout(() => { const day = String(dayFromNow(0)); if (!document.body.classList.contains('needs') || !cloudToken() && !saveFailed || localStorage.getItem('defterimku.told') === day) return; keep('defterimku.told', day); toast($('#warn span').textContent, $('#warn b').textContent, () => $('#warn').click()); }, 6000)); afterOpening("],
  ['</style>', 'body.needs #nav [data-tab=words]{position:relative}body.needs #nav [data-tab=words]::after{content:"";position:absolute;top:7px;left:calc(50% + 11px);width:9px;height:9px;border-radius:9px;background:var(--no)}\n</style>'],
  // GitHub retires every dated version of its interface after a few years: name none, so sync outlives them
  ["'X-GitHub-Api-Version': '2022-11-28', ...(body ?", "...(body ?"], ["async function gh(method, body, path) {", "async function gh(method, body, path) { // no interface version is named on purpose: GitHub retires each one, and sync must outlive them"],
  // a saved file keeps the reminder quiet for three months
  ["const file = new File([blob], name, { type: 'application/json' });", "const file = new File([blob], name, { type: 'application/json' }), filed = () => { keep('defterimku.filed', Date.now()); renderCloud(); };"],
  ["title: 'Defterim backup' }); return; }", "title: 'Defterim Kurmancî backup' }); filed(); return; }"], ["a.download = name; a.click();", "a.download = name; a.click(); filed();"],
  // a full phone: new words come before the copy kept for undoing a step back
  ["{ localStorage.removeItem(COPY); ok = keep(KEY, t); }", "{ localStorage.removeItem(COPY); ok = keep(KEY, t); if (!ok) { localStorage.removeItem(BEFORE); ok = keep(KEY, t); } }"],
  // a file from the French app would mix two languages
  ["openBack(d, 'This file has', 'in this file');", "if (d.lang !== 'ku' && !confirm('This file does not look like a Kurmancî one. It may be from the French Defterim. Open it anyway?')) return; openBack(d, 'This file has', 'in this file');"],
  ['const blob = new Blob([JSON.stringify(db, null, 1)]', "const blob = new Blob([JSON.stringify({ ...db, lang: 'ku' }, null, 1)]"],
  // voice: no phone speaks Kurmancî, so sounds come from the app's own files, then from the downloadable voice
  ["function useBuiltin() { return vReady && db.settings.voiceMode !== 'iphone' && window.FrVoice; }", 'function useBuiltin() { return vReady && window.FrVoice; }'],
  ['await FrVoice.synth(text, speed() / 0.9)', "await FrVoice.synth(text, speed() / 0.9, db.settings.voiceMode === 'iphone' ? 1 : 0)"],
  ['  unlockAudio(); primeVoiceEl();\n  if (useBuiltin())', "  unlockAudio(); primeVoiceEl(); trip.quiet();\n  if (voiceEl && voicePrimed && voiceEl.dataset.url) voiceEl.pause();\n  if (trip.sayFile(text, speed() / 0.9)) { voiceTok++; return; }\n  if (useBuiltin())"],
  ["  if (!('speechSynthesis' in window) || !text) return;\n  unlockAudio();", "  if (text) toast(vReady ? 'The voice did not work, try again' : 'To hear your own words, get the voice in Settings');\n  return;"],
  ['<button data-m="builtin">🎧 Built-in (female)</button><button data-m="iphone">📱 iPhone voice</button>', '<button data-m="builtin">Berfin (female)</button><button data-m="iphone">Renas (male)</button>'],
  ["$('#iphoneVoice').hidden = vReady && m === 'builtin';", "$('#iphoneVoice').hidden = true;"], ["if (vReady && m === 'builtin')", 'if (vReady)'],
  ['Built-in French voice', 'Built-in Kurmancî voice'], ['female · works offline · plays even on silent', 'reads the words you add yourself · works offline'],
  ['One-time download, about 100 MB. Best on Wi-Fi.', 'One-time download, about 115 MB. Best on Wi-Fi. The lessons speak without it.'], ['frees ~100 MB', 'frees ~115 MB'],
  ['Read French with', 'Read my words with'], ['Listen: « Je voudrais un café »', 'Listen: “Ez çayekê dixwazim”'], ['Je voudrais un café, s’il vous plaît.', 'Ez çayekê dixwazim.'],
  ['Bonjour ! Je suis prête.', 'Merheba! Tu çawa yî?'], ["'Bonjour !'", "'Merheba! Tu çawa yî?'"], ['French voice ready', 'Kurmancî voice ready'], ['built-in French voice', 'built-in Kurmancî voice'],
  ["en: nb(x.en), tr: nb(x.tr || '')", "en: '', tr: nb(x.en)"], // lesson meanings are Turkish
]);

make('learn.js', [
  ['Say it in French', 'Say it in Kurmancî'], ['Write it in French', 'Write it in Kurmancî'], [/const SECTIONS = \{[^}]*\};/, 'const SECTIONS = {};'],
  [/\['é', 'è', [^\]]*\]/, KEYS], [/  \/\/ -+ verbs in every tense[\s\S]*?(?=  function start\(u)/, () => src('verbs.js')],
  ['verbs: 6', 'verbs: 4'], ['Math.min(done(u), 5)', 'Math.min(done(u), 3)'], ['// French keeps', '// keeps'], ['[0, 2, 3, 4, 5].flatMap(t => forms(v, t)), pp]', "[0, 1, 2, 3].flatMap(t => forms(v, t)), ...pp.split(',')]"],
  ["s.replace('___', w).replace('’ ', '’')", "s.replace('___', w).replace(/ ?\\(.*?\\)/, '')"],
  ["'Bravo !' : p >= .6 ? 'Pas mal !' : 'Courage !'", "'Aferîn!' : p >= .6 ? 'Baş e!' : 'Dîsa biceribîne!'"],
]);

make('trip/trip.js', [
  [/const NAMES = .*;/, "const NAMES = /^(Simbêl|Zozan|Xalo|Hesen|Hasan|Berfîn|Baran$|Baran’|Gulê|Mehmûd|Mîro|Zerê|Nazê|Reşo|Diyarbe|Diyarbak|Mêrdîn|Mardin|Wan|Van|Xwedê|Allah)/;"],
  ["tokEn = s => cutup(s.en);", "lowT = t => t[0].toLocaleLowerCase('tr') + t.slice(1), tokEn = s => { const w = s.en.split(' ').map(bare).filter(Boolean); if (!NAMES.test(w[0])) w[0] = lowT(w[0]); return w; };"],
  [/const kind = t => \/.*?\/i\.test/, 'const kind = t => /^(erê|na)(?![a-zêîûçş])/i.test'],
  ["C.cast[k] || 'Biscuit'", "C.cast[k] || 'Boz'"],
  ['Write this in English', 'Write this in Türkçe'], ['Write this in French', 'Write this in Kurmancî'], ['Write it in French', 'Write it in Kurmancî'], ['Type in French', 'Type in Kurmancî'],
  [/\['é', 'è', [^\]]*\]/, KEYS],
  [/\['A2 traveller'[\s\S]*?'final'\]\];/, "['Halfway', 'Get the Diyarbekir and Mêrdîn stamps', () => ['diyarbekir', 'merdin'].every(c => st().d[c + '-final']), 'final'], ['Rêwiyê baş', 'Reach the end in Wan', () => !!st().d['wan-final'], 'final']];"],
  [/const PALS = \{.*?\};/, "const PALS = { diyarbekir: 'PNLGIB', merdin: 'TCRHKZ', wan: 'INPTLM' };"],
  [/const PAINT = \{.*?\};/, "const PAINT = { diyarbekir: ['#e0485a', '#a02a39'], merdin: ['#f0a020', '#a96c0a'], wan: ['#1fa3a8', '#11696d'] };"],
  [/A1: 'First words[^}]*\}/, "A1: 'First words and simple talks', A2: 'Past, future and real talks' }"], ['Annecy is the last stop, for now.', 'Wan is the last stop, for now.'],
  ["canCheck = () => !!SR && deaf < 2 && navigator.onLine", 'canCheck = () => false'], // no phone recognises Kurmancî: record and compare instead
  ["${SR ? 'Your phone can’t check speech right now. ' : ''}", ''], ['Your phone’s own speech service (Apple or Google) checks what you say. Defterim keeps no recording.', 'You record yourself and compare with the character. Nothing is kept.'],
  ["toLocaleDateString('fr-FR')", "toLocaleDateString('tr-TR')"], [/Download every city \(about \d+ MB\)/, 'Download every city (about __MB__ MB)'],
  ['el.playbackRate = slow ? .68 : 1;', "el.playbackRate = slow === true ? .68 : slow || 1;"],
  ['  return { bump:', "  const sayFile = (t, rate) => { const k = t.replace(/\\u00a0/g, ' ').trim(); if (!find('x', k)) return false; speak('x', k, rate); return true; };\n  return { sayFile, bump:"],
]);

make('sw.js', [[`'defterim-v${FV}'`, `'defterimku-v${VERSION}'`], ['/^defterim-v\\d/', '/^defterimku-v\\d/'], ['CACHE.slice(10)', 'CACHE.slice(12)']]);
make('manifest.json', [['"name": "Defterim"', '"name": "Defterim Kurmancî"'], ['"short_name": "Defterim"', '"short_name": "Kurmancî"']]);
make('voice/engine.js', [
  ["'fr_FR-siwis-medium.onnx'", "'ku_TR-berfin_renas-medium.onnx'"], ['async function synth(text, speed = 1)', 'async function synth(text, speed = 1, sid = 0)'],
  ["speed.toFixed(2) + '|' + text", "sid + '|' + speed.toFixed(2) + '|' + text"], ['BigInt64Array.from([0n])', 'BigInt64Array.from([BigInt(sid)])'], ['[MODEL]: 63.2e6', '[MODEL]: 77.1e6'],
  [/Defterim offline French voice/, 'Defterim offline Kurmancî voice'], [/- Voice: .*\n/, '- Voice: "berfin_renas" Kurmancî, medium quality, by rojanu (CC BY-NC 4.0: not for commercial use)\n'],
]);
make('trip/art.js', []); make('trip/trip.css', []);
for (const f of git('ls-tree', '-r', '--name-only', REF).toString().split('\n')) // the rest is the same in both apps
  if (/^(fonts|trip\/font)\//.test(f) || /^voice\/(ort|piper)/.test(f)) { const p = join(HERE, f); mkdirSync(dirname(p), { recursive: true }); if (!existsSync(p)) writeFileSync(p, git('show', `${REF}:${f}`)); }

put('trip/more.js', src('practice.js')); put('trip/rules.js', src('rules.js')); put('lessons.js', src('lessons.js')); put('spell.js', src('spell.js')); put('trip/course.js', src('course.js'));
put('trip/words.js', '// Meanings shown when a word is tapped.\nwindow.TRIP_WORDS = ' + JSON.stringify(src('words.txt').trim().split(';').map(x => x.trim()).join(';')) + ';\n');
put('version.json', `{ "version": ${VERSION} }\n`);
if (!existsSync(join(HERE, 'trip/sounds.js')) || /w\|bonjour/.test(readFileSync(join(HERE, 'trip/sounds.js'), 'utf8'))) put('trip/sounds.js', 'window.TRIP_SOUNDS={};\n');
if (existsSync(join(HERE, 'src/audio-mb.txt'))) put('trip/trip.js', readFileSync(join(HERE, 'trip/trip.js'), 'utf8').replace('__MB__', src('audio-mb.txt').trim()));

for (const f of ['index.html', 'learn.js', 'trip/trip.js', 'manifest.json']) readFileSync(join(HERE, f), 'utf8').split('\n').forEach((l, i) => {
  const m = /.{0,40}(French|Bonjour|\bOui\b|On y va|fatigué|Il a l|Bravo !|🇫🇷|voudrais|Annecy).{0,40}/.exec(l); if (m && !/^\s*\/\//.test(l) && !/renderVoices|voiceHelp|No French voice|Spoken Content/.test(l)) errors.push(`${f}:${i + 1}: French left: ${m[0]}`);
});
if (!errors.length && process.argv[2]) writeFileSync(BASE, git('rev-parse', REF).toString().trim() + '\n');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Defterim Kurmancî ${VERSION}, from Defterim ${FV} (${git('rev-parse', '--short', REF).toString().trim()})`);
