/* Pure cipher functions: no DOM, no storage. Loads in the browser (window.Ciphers) and in Node. */
(function (root) {
  'use strict';

  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const SPANISH = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'; // xenocrypt tables have an Ñ column

  const MORSE = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..',
    J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
    S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..'
  };
  const UNMORSE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

  // The 26 groups in order, dot < dash < x, without xxx.
  const TRIOS = [];
  for (const a of '.-x') for (const b of '.-x') for (const c of '.-x') {
    if (a + b + c !== 'xxx') TRIOS.push(a + b + c);
  }

  // Which quotes each puzzle type draws from.
  const TYPES = {
    k1: { name: 'K1 Aristocrat', use: 'aristo', kinds: ['K1'] },
    k2: { name: 'K2 Aristocrat', use: 'aristo', kinds: ['K2'] },
    k3: { name: 'K3 Aristocrat', use: 'aristo', kinds: ['K3'] },
    patristocrat: { name: 'Patristocrat', use: 'aristo', kinds: ['K1', 'K2'] },
    xenocrypt: { name: 'Xenocrypt', use: 'xeno', kinds: ['K1', 'K2'], alphabet: SPANISH },
    checkerboard: { name: 'Checkerboard', use: 'checker' },
    morse: { name: 'Fractionated Morse', use: 'morse' }
  };

  /* ---------- helpers ---------- */

  const lettersOnly = t => t.toUpperCase().replace(/[^A-ZÑ]/g, '');
  const mergeJ = t => t.replace(/J/g, 'I');
  const unique = t => [...new Set(t)].join('');
  const pick = (list, rng) => list[Math.floor(rng() * list.length)];

  function shuffle(list, rng) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function decodeB64(b64) {
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    return new TextDecoder('utf-8').decode(bytes);
  }

  /* ---------- K1, K2, K3 ---------- */

  const keyedAlphabet = (keyword, abc = AZ) => unique(lettersOnly(keyword) + abc);
  const rotate = (row, s) => row.slice(s) + row.slice(0, s);

  function monoRows(kind, keyword, s, abc = AZ) {
    const keyed = keyedAlphabet(keyword, abc);
    if (kind === 'K1') return { plain: rotate(keyed, s), cipher: abc };
    if (kind === 'K2') return { plain: abc, cipher: rotate(keyed, s) };
    if (kind === 'K3') return { plain: keyed, cipher: rotate(keyed, s) };
    throw new Error('unknown alphabet kind');
  }

  function substitute(text, from, to) {
    const table = [];
    for (let i = 0; i < from.length; i++) table[from.charCodeAt(i)] = to.charCodeAt(i);
    const src = text.toUpperCase(), out = new Array(src.length);
    for (let i = 0; i < src.length; i++) {
      const c = src.charCodeAt(i);
      out[i] = table[c] || c;
    }
    return String.fromCharCode.apply(null, out);
  }
  const monoEncrypt = (text, rows) => substitute(text, rows.plain, rows.cipher);
  const monoDecrypt = (text, rows) => substitute(text, rows.cipher, rows.plain);

  const hasSelfMap = rows => [...rows.plain].some((c, i) => c === rows.cipher[i]);

  function validShifts(kind, keyword, abc = AZ) {
    const out = [];
    for (let s = kind === 'K3' ? 1 : 0; s < abc.length; s++) {
      if (!hasSelfMap(monoRows(kind, keyword, s, abc))) out.push(s);
    }
    return out;
  }

  // Different keyword letters the solver has no evidence for.
  function missingKeywordLetters(kind, keyword, plain, cipher) {
    const seen = new Set(
      (kind === 'K2' ? '' : lettersOnly(plain)) + (kind === 'K1' ? '' : lettersOnly(cipher)));
    return [...unique(lettersOnly(keyword))].filter(c => !seen.has(c)).length;
  }

  const groupFives = text => (lettersOnly(text).match(/.{1,5}/g) || []).join(' ');

  // Chains from the solver's own entries. map is {cipher letter: plain letter}.
  function buildChains(map) {
    const next = {}, clash = new Set();
    for (const [c, p] of Object.entries(map)) {
      if (!p) continue;
      if (next[p]) clash.add(p); else next[p] = c;
    }
    clash.forEach(p => delete next[p]);
    const targets = new Set(Object.values(next)), used = new Set(), chains = [];
    const walk = start => {
      const chain = [start];
      let at = start;
      used.add(at);
      while (next[at] && !used.has(next[at])) { at = next[at]; used.add(at); chain.push(at); }
      chains.push({ letters: chain, loop: next[at] === start });
    };
    const starts = Object.keys(next).sort();
    starts.filter(p => !targets.has(p)).forEach(walk);
    starts.forEach(p => { if (!used.has(p)) walk(p); });
    chains.sort((a, b) => b.letters.length - a.letters.length);
    return { chains, clashes: [...clash].sort() };
  }

  /* ---------- 5x5 checkerboard ---------- */

  const polybiusSquare = key => unique(mergeJ(lettersOnly(key) + AZ));

  function checkerEncrypt(text, polyKey, rows, cols) {
    const sq = polybiusSquare(polyKey);
    return [...mergeJ(lettersOnly(text))].map(c => {
      const i = sq.indexOf(c);
      return rows[Math.floor(i / 5)] + cols[i % 5];
    });
  }
  function checkerDecrypt(pairs, polyKey, rows, cols) {
    const sq = polybiusSquare(polyKey);
    return pairs.map(p => sq[rows.indexOf(p[0]) * 5 + cols.indexOf(p[1])]).join('');
  }
  const checkerCovers = (pairs, rows, cols) =>
    [...rows].every(r => pairs.some(p => p[0] === r)) &&
    [...cols].every(c => pairs.some(p => p[1] === c));

  /* ---------- Fractionated Morse ---------- */

  const morseWords = text =>
    text.toUpperCase().replace(/[^A-Z ]/g, '').trim().split(/ +/).filter(Boolean);
  const toMorse = text =>
    morseWords(text).map(w => [...w].map(c => MORSE[c]).join('x')).join('xx');

  function morseEncrypt(text, keyword) {
    let m = toMorse(text);
    while (m.length % 3) m += 'x';
    const keyed = keyedAlphabet(keyword);
    return (m.match(/.{3}/g) || []).map(t => keyed[TRIOS.indexOf(t)]).join('');
  }
  function morseDecrypt(cipher, keyword) {
    const keyed = keyedAlphabet(keyword);
    return [...cipher].map(c => TRIOS[keyed.indexOf(c)]).join('').replace(/x+$/, '')
      .split('xx').map(w => w.split('x').map(m => UNMORSE[m]).join('')).join(' ');
  }

  // 4 to 6 consecutive plaintext letters. Any space inside the run is kept, since it changes the Morse.
  function pickCrib(text, hard, rng) {
    const clean = morseWords(text).join(' ');
    const at = [...clean].map((c, i) => (c === ' ' ? -1 : i)).filter(i => i >= 0);
    const n = Math.min(at.length, 4 + Math.floor(rng() * 3));
    const start = hard ? Math.floor(rng() * (at.length - n + 1)) : 0;
    return clean.slice(at[start], at[start + n - 1] + 1);
  }

  // One whole word of the plaintext, at least 5 letters long when there is one.
  function pickWord(text, rng) {
    const words = text.toUpperCase().split(/[^A-Z]+/).filter(Boolean);
    const long = words.filter(w => w.length >= 5);
    return long.length ? pick(long, rng) : words.sort((a, b) => b.length - a.length)[0];
  }

  /* ---------- grading ---------- */

  function editDistance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = row;
    }
    return prev[b.length];
  }

  // Letters of a partial answer that cannot be lined up, in order, with the truth.
  function strayLetters(entered, truth) {
    let prev = new Array(truth.length + 1).fill(0);
    for (const ch of entered) {
      const row = [0];
      for (let j = 1; j <= truth.length; j++) {
        row[j] = ch === truth[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], row[j - 1]);
      }
      prev = row;
    }
    return entered.length - prev[truth.length];
  }

  /* ---------- quote rotation ---------- */

  // Quotes that may come next. When all have been seen a new cycle starts, without an instant repeat.
  function rotationPool(ids, seen, last) {
    const seenSet = new Set(seen);
    const fresh = ids.filter(id => !seenSet.has(id));
    if (fresh.length) return { ids: fresh, newCycle: false };
    const rest = ids.filter(id => id !== last);
    return { ids: rest.length ? rest : ids.slice(), newCycle: true };
  }

  /* ---------- puzzle generation ---------- */

  // opts: {type, quotes, keywords, fives, question: message|keyword|random, hints, hardCrib, patristocratCrib, rng}
  function generate(opts) {
    const rng = opts.rng || Math.random;
    const type = TYPES[opts.type];
    if (!type) throw new Error('unknown puzzle type');
    for (let attempt = 0; attempt < 20000; attempt++) {
      const quote = pick(opts.quotes, rng);
      const text = decodeB64(quote.b64).toUpperCase();
      const base = { type: opts.type, name: type.name, quoteId: quote.id, question: 'message' };

      if (opts.type === 'checkerboard') {
        // Which rows and columns get used depends on the Polybius key, so it is redrawn as well.
        const polyKey = pick(opts.keywords, rng);
        const [rows, cols] = shuffle(opts.fives, rng);
        const pairs = checkerEncrypt(text, polyKey, rows, cols);
        if (rows === cols || !checkerCovers(pairs, rows, cols)) continue;
        return { ...base, plain: text, polyKey, rows, cols, pairs };
      }

      const keyword = pick(opts.keywords, rng);

      if (opts.type === 'morse') {
        return {
          ...base, plain: morseWords(text).join(' '), keyword,
          cipher: morseEncrypt(text, keyword),
          crib: pickCrib(text, !!opts.hardCrib, rng), hardCrib: !!opts.hardCrib
        };
      }

      const kind = pick(type.kinds, rng);
      const shifts = validShifts(kind, keyword, type.alphabet);
      if (!shifts.length) continue;
      const shift = pick(shifts, rng);
      const rows = monoRows(kind, keyword, shift, type.alphabet);
      let cipher = monoEncrypt(text, rows);
      let question = 'message';
      if (type.kinds.length === 1 && opts.question && opts.question !== 'message') {
        // Decide once, so that retries do not skew "random" toward message questions.
        if (opts.question === 'random') opts = { ...opts, question: rng() < 0.5 ? 'message' : 'keyword' };
        question = opts.question;
      }
      if (question === 'keyword' && missingKeywordLetters(kind, keyword, text, cipher) > 1) continue;
      if (opts.type === 'patristocrat') cipher = groupFives(cipher);
      const given = opts.hints
        ? shuffle([...unique(lettersOnly(cipher))], rng).slice(0, 3).sort()
          .map(c => [c, rows.plain[rows.cipher.indexOf(c)]])
        : [];
      const puzzle = { ...base, kind, question, plain: text, keyword, shift, rows, cipher, given };
      if (opts.type === 'patristocrat' && opts.patristocratCrib) puzzle.crib = pickWord(text, rng);
      if (quote.translation_b64) puzzle.translation = decodeB64(quote.translation_b64);
      return puzzle;
    }
    throw new Error('no valid puzzle found');
  }

  const api = {
    AZ, SPANISH, MORSE, TRIOS, TYPES, lettersOnly, mergeJ, unique, decodeB64,
    keyedAlphabet, rotate, monoRows, monoEncrypt, monoDecrypt, hasSelfMap, validShifts,
    missingKeywordLetters, groupFives, buildChains,
    polybiusSquare, checkerEncrypt, checkerDecrypt, checkerCovers,
    toMorse, morseWords, morseEncrypt, morseDecrypt, pickCrib,
    editDistance, strayLetters, rotationPool, generate
  };
  root.Ciphers = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
