// Defterim Kurmancî — what belongs to Kurmancî in more.js: why an answer is wrong, and words that sound alike. Explanations are in Turkish.
// A rule speaks only when it is sure; otherwise it stays silent. {…} can be tapped to hear it.
window.TRIP_RULES = (() => {
  const EZ = ['ez', 'tu', 'ew', 'em', 'hûn'], MIN = ['min', 'te', 'wî', 'me', 'we'], PRE = ['ji', 'li', 'bi', 'bo', 'di', 'ber'];
  return {
    tenses: ['şimdiki zaman', 'olumsuz', 'geçmiş zaman', 'gelecek ya da istek'],
    who: ['ez', 'tu', 'ew', 'em', 'hûn'], person: { ez: [0], tu: [1], ew: [2], em: [3], 'hûn': [4] },
    noun: () => null,
    why({ G, W, before, after, all, help, isVerb }) {
      const a = EZ.indexOf(G), b = MIN.indexOf(W), last = (before[before.length - 1] || '').toLowerCase(), did = all.find(w => help(w) === 't');
      if (a >= 0 && a === b) { if (PRE.includes(last)) return `{${last}} kelimesinden sonra {${W}} gelir, {${G}} değil.`; if (did && !before.length) return `{${did}} bir iş anlatır. Geçmişte böyle fiillerde {${G}} yerine {${W}} gelir.`; }
      const s = /^(.{2,}?)(ê|a|ên)$/.exec(W), t = /^(.{2,}?)(ê|a|ên)$/.exec(G);
      if (s && t && s[1] === t[1] && s[2] !== t[2] && !isVerb(W) && !isVerb(G) && /^(min|te|wî|wê|me|we|wan)$/i.test(after[0] || '')) return `Sahiplik eki erkek kelimede -ê, dişi kelimede -a, çoğulda -ên olur. Burada {${W}}.`;
      if (/^(heye|hene)$/.test(G) && /^(heye|hene)$/.test(W)) return '{heye} bir şey için, {hene} birden çok şey için.';
      if (/^(bi|bê)$/.test(G) && /^(bi|bê)$/.test(W)) return '{bi} ile demek, {bê} -siz demek.';
      return '';
    },
    say: {
      and: ' ve ', order: 'Kelimeler doğru, sıraları farklı.', missing: (r, m) => `${r} eksik${m ? `: “${m}”` : ''}.`, extra: g => `${g} burada gerekmiyor.`,
      means: (g, a, r, b) => `${g}: “${a}”.${b ? ` Burada ${r} olmalı: “${b}”.` : ''}`, is: (fr, en) => `${fr} = “${en}”.`, answers: o => `Bu, başka bir sorunun cevabı: ${o}`,
      person: (who, r, g, mine) => `${who} ile ${r} olur. ${g} ise ${mine} ile kullanılır.`, goes: (g, mine) => `${g}, ${mine} ile kullanılır.`, tense: (g, a, b) => `${g}: ${a}.${b ? ` Burada gereken: ${b}.` : ''}`
    },
    sounds: [
      ['{ê} uzun ve ince, {e} kısa ve açık söylenir.', 'kêr|bıçak / ker|eşek ; xwê|tuz / xwe|kendi'],
      ['{û} uzun, {u} çok kısa söylenir.', 'kûr|derin / kur|oğul'],
      ['{î} uzun bir i, {i} ise Türkçedeki ı gibi kısa.', 'jî|de, da / ji|-den'],
      ['{a} uzun ve açık, {e} kısa.', 'kar|iş / ker|eşek ; sar|soğuk / ser|baş'],
      ['{o} yuvarlak, {e} düz söylenir.', 'sor|kırmızı / ser|baş ; zor|zor / zer|sarı'],
      ['{v} dişle dudak arasında, {w} iki dudakla, yuvarlak söylenir.', 'ev|bu / ew|o'],
      ['{s} ince bir ıslık, {ş} Türkçedeki ş.', 'sêv|elma / şev|gece'],
      ['Sondaki {ft} ve {şt} seslerini ayır.', 'heft|yedi / heşt|sekiz'],
      ['{k} ve {g}: {g} boğazda titreşir.', 'kur|oğul / gur|kurt']
    ]
  };
})();
