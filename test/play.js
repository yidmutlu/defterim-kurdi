// Plays every lesson in the page by itself, to find ones that break or cannot be finished. Paste in the console, then: await playTrip(0, 5)
(() => {
  class Map extends window.Map { set(k, v) { const a = this.has(k) ? super.get(k) : []; return super.set(k, a.includes(v) ? a : [...a, v]); } get(k) { const a = super.get(k); return a && a[Math.random() * a.length | 0]; } } // two listening questions look the same: try each answer heard so far
  const real = window.setTimeout; window.setTimeout = (f, ms, ...a) => real(f, (ms || 0) / 12, ...a);
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], nap = ms => new Promise(r => real(r, ms));
  HTMLMediaElement.prototype.play = function () { real(() => this.dispatchEvent(new Event('ended')), 5); return Promise.resolve(); };
  const norm = s => s.replace(/[.,!?…:;“”\u00a0]/g, ' ').replace(/ +/g, ' ').trim().toLocaleLowerCase('tr'), until = async (f, what) => { for (let i = 0; i < 300; i++) { if (f()) return; await nap(10); } throw new Error('stuck: ' + what); };
  async function lesson(id) {
    const know = new Map(); let n = 0;
    for (;;) {
      if (++n > 140) throw new Error('never ends');
      await nap(5);
      if ($('#tl').hidden) return n;
      const go = $('#tl [data-again]') || $('#tl [data-step]') || $('#tl [data-lid]'); if (go) { go.click(); await nap(20); continue; }
      const line = $('#tl [data-line]'); if (line) { const open = $$('#tl .lsq').at(-1), q = open && !open.querySelector('.ok'); if (q) { for (const b of open.querySelectorAll('[data-sq]')) { if (!b.disabled && !open.querySelector('.ok')) b.click(); } } await until(() => !$('#tl [data-line]') || !$('#tl [data-line]').disabled, id + ' story line'); $('#tl [data-line]')?.click(); await nap(5); continue; }
      const nomic = $('#tl [data-nomic]'); if (nomic) { nomic.click(); await nap(10); continue; }
      const key = $('#tl .lq').innerText;
      if ($('#tl .lpairs')) { for (const a of $$('#tl .lpairs>div:first-child [data-p]')) { a.click(); $(`#tl .lpairs>div:last-child [data-p="${a.dataset.p}"]`).click(); } await until(() => $('#tl [data-next]'), id + ' pairs'); }
      else {
        const tiles = $$('#tl .ltiles [data-t]'), opts = $$('#tl [data-o]'), inp = $('#lin'), k = $('#tl h2').innerText + '|' + ($('#tl .lbub p')?.innerText || '') + (tiles.length ? tiles.map(t => t.innerText).sort().join() : opts.map(t => t.innerText).sort().join()), ans = know.get(k);
        if (opts.length) { if (new Set(opts.map(o => o.innerText.trim())).size < opts.length || opts.length < 3) throw new Error('bad choices: ' + opts.map(o => o.innerText)); (ans && opts.find(o => o.innerText.trim() === ans) || opts[0]).click(); }
        else if (tiles.length) { if (ans) { const left = [...tiles]; for (const w of ans.split(' ')) { const i = left.findIndex(t => norm(t.innerText) === w); if (i < 0) throw new Error('missing tile ' + w + ' of ' + ans); left.splice(i, 1)[0].click(); } } else tiles[0].click(); }
        else if (inp) { inp.value = ans || 'x'; inp.oninput(); } else throw new Error('unknown question ' + key);
        $('#tl [data-check]').click(); await nap(3); const ok = $('#tl .lf').classList.contains('ok');
        if (!ok) { if (ans && !/hear/.test(key)) throw new Error('right answer refused: ' + ans + ' / ' + key); if (opts.length) know.set(k, $('#tl [data-o].ok').innerText.trim()); else know.set(k, tiles.length ? norm($('#tl .lres p').innerText) : $('#tl .lres p').innerText.trim()); }
      }
      await until(() => $('#tl [data-next]'), id + ' next'); $('#tl [data-next]').click();
    }
  }
  window.playTrip = async (from, to) => { const out = []; for (let i = from; i < to; i++) { let b = $(`#trip [data-n="${i}"]`); if (!b) { $(`#trip [data-ci="${Math.floor(i / 13)}"]`)?.scrollIntoView(); await nap(150); b = $(`#trip [data-n="${i}"]`); } try { if (!b) throw new Error('no button'); b.click(); await nap(10); const g = $('#trip [data-go]'); if (!g) { out.push(i + ' done before'); continue; } g.click(); out.push(i + ':' + await lesson(i)); await nap(60); } catch (e) { out.push('FAIL ' + i + ' ' + e.message); $('#tl [data-x]')?.click(); await nap(60); } } return out.join('  ') + ' | errors: ' + (window.__err || []).join(); };
  window.playAll = async (kind, from, to) => { const out = []; for (let i = from; i < to; i++) { try {
    const b = $(`#lnList [data-id="${kind}${i}"]`); if (!b) { out.push('no ' + i); continue; } b.click(); await nap(20); const know = new Map(); $('#lsBody [data-start]')?.click(); let n = 0;
    while (!$('#lsBody [data-home]')) { if (++n > 150) throw new Error('never ends'); await nap(3); const opts = $$('#lsBody .opt'), tiles = $$('#lsTiles button'), inp = $('#lsType'), k = $('#lsBody .q').innerText + '|' + opts.concat(tiles).map(x => x.innerText).sort().join(), a = know.get(k);
      if (opts.length) { if (opts.length < 2 || new Set(opts.map(o => o.innerText)).size < opts.length) throw new Error('bad choices ' + k); (a && opts.find(o => o.innerText.trim() === a) || opts[0]).click(); }
      else { if (inp) inp.value = a || 'x'; else if (a) { const left = [...tiles]; for (const w of a.split(' ')) { const j = left.findIndex(t => t.innerText === w); if (j < 0) throw new Error('no tile ' + w); left.splice(j, 1)[0].click(); } } else tiles[0].click(); $('#lsBody [data-check]').click(); }
      await nap(3); if (!$('#lsFb .ok')) { if (a && !/hear/.test(k)) throw new Error('refused ' + a + ' / ' + k); know.set(k, opts.length ? $('#lsBody .opt.ok').innerText.replace('✓', '').trim() : (c => inp ? window.__ans(c, k) : c.split(' = ')[0])($('#lsFb span').innerText)); }
      $('#lsBody [data-next]').click(); }
    out.push(i + ':' + n); $('#lsBody [data-home]').click(); await nap(20);
  } catch (e) { out.push('FAIL ' + kind + i + ' ' + e.message); $('#lsX').click(); await nap(30); } } return out.join('  ') + ' | errors: ' + (window.__err || []).join(); };
  window.__ans = (full, k) => { const q = k.split('\n').find(l => l.includes('___')); if (!q) return full.split(' = ')[0]; const [a, b] = q.split('___'); return full.slice(a.length, full.length - b.length || undefined).trim(); };
})();
