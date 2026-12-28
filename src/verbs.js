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

