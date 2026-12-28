/* Run: node tests.js            (everything)
        node tests.js --part 1/3 (one third of the checks, so parts can run side by side)
   Prints quote ids and pass/fail only. Never print plaintext, translations or error text that could hold them. */
'use strict';
require('./quotes.js');
const C = require('./ciphers.js');
const { QUOTE_BANK, KEYWORDS, FIVE_LETTER_KEYWORDS } = globalThis;

const part = /^(\d+)\/(\d+)$/.exec(process.argv[process.argv.indexOf('--part') + 1] || '');
let passed = 0, failed = 0, count = 0;
function check(name, fn) {
  if (part && count++ % part[2] !== part[1] - 1) return;
  let bad;
  try { const r = fn(); bad = Array.isArray(r) ? r : r === true ? [] : ['failed']; }
  catch (e) { bad = ['threw']; }
  if (bad.length) { failed++; console.log(`FAIL  ${name}: ${bad.slice(0, 20).join(', ')}${bad.length > 20 ? ` (+${bad.length - 20})` : ''}`); }
  else { passed++; console.log(`pass  ${name}`); }
}
// Runs fn per quote and returns the ids that did not pass.
const perQuote = (use, fn) => QUOTE_BANK.filter(q => q.use === use).filter(q => {
  try { return !fn(C.decodeB64(q.b64).toUpperCase(), q); } catch (e) { return true; }
}).map(q => q.id);

// Repeatable random numbers.
function seeded(a) {
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = seeded(20260214);
const bank = use => QUOTE_BANK.filter(q => q.use === use);
const gen = (type, extra) => C.generate({
  type, quotes: bank(C.TYPES[type].use), keywords: KEYWORDS, fives: FIVE_LETTER_KEYWORDS, rng, ...extra
});

/* Test vectors */
const PIER = 'MEET AT NOON BY THE OLD PIER';
const enc = (k, s) => C.monoEncrypt(PIER, C.monoRows(k, 'ROBOTICS', s));
check('keyed alphabet', () => C.keyedAlphabet('ROBOTICS') === 'ROBTICSADEFGHJKLMNPQUVWXYZ');
check('vector K1 s=2', () => enc('K1', 2) === 'OHHB FB PZZP AW BKH ZNG QCHY');
check('vector K2 s=2', () => enc('K2', 2) === 'KSSV BV LMML TR VES MJC NFSQ');
check('vector K3 s=3', () => enc('K3', 3) === 'QHHS FS UIIU CO SLH IPG VAHT');
check('vector checkerboard', () =>
  C.checkerEncrypt('THE QUICK TEAM', 'ROBOTICS', 'BLACK', 'WHITE').join(' ') === 'BT AI LE CT CE BE LW AT BT LE LI CW');
check('vector morse 1', () => C.morseEncrypt('SEND HELP', 'ROBOTICS') === 'RUGEYRUTSH');
check('vector morse 2', () => C.morseEncrypt('MEET AT NOON', 'ROBOTICS') === 'KSXQXVWMKG');
check('trio table', () => C.TRIOS.length === 26 && C.TRIOS.slice(0, 4).join() === '...,..-,..x,.-.' && C.TRIOS.slice(-2).join() === 'xx.,xx-');

/* Data */
check('quote bank counts', () => bank('aristo').length === 100 && bank('checker').length === 30 &&
  bank('morse').length === 30 && bank('xeno').length === 40 && new Set(QUOTE_BANK.map(q => q.id)).size === 200);

/* Every quote, every keyword, every allowed shift */
const allRows = (kind, abc) => KEYWORDS.map(k => C.validShifts(kind, k, abc).map(s => C.monoRows(kind, k, s, abc)));
for (const [use, kinds] of [['aristo', ['K1', 'K2', 'K3']], ['xeno', ['K1', 'K2']]]) {
  for (const kind of kinds) {
    check(`${kind} round trip, no self-mapping: ${use}`, () => {
      const sets = allRows(kind, use === 'xeno' ? C.SPANISH : C.AZ);
      return perQuote(use, t => sets.length === KEYWORDS.length && sets.every(set => set.length > 0 && set.every(rows => {
        const c = C.monoEncrypt(t, rows);
        if (C.monoDecrypt(c, rows) !== t || c.length !== t.length) return false;
        for (let i = 0; i < t.length; i++) {
          const letter = t[i] >= 'A' && t[i] <= 'Z';
          if (letter === (c[i] === t[i])) return false; // letters must change, everything else must not
        }
        return true;
      })));
    });
  }
}
check('K3 allows exactly shifts 1 to 25', () => KEYWORDS.every(k => C.validShifts('K3', k).length === 25));
check('patristocrat round trip and grouping: aristo', () => {
  const sets = [...allRows('K1'), ...allRows('K2')].map(set => set[0]);
  return perQuote('aristo', t => sets.every(rows => {
    const c = C.groupFives(C.monoEncrypt(t, rows));
    return /^([A-Z]{5} )*[A-Z]{1,5}$/.test(c) && C.lettersOnly(C.monoDecrypt(c, rows)) === C.lettersOnly(t);
  }));
});
check('checkerboard round trip: checker', () => perQuote('checker', t => KEYWORDS.every((k, i) => {
  const r = FIVE_LETTER_KEYWORDS[i], c = FIVE_LETTER_KEYWORDS[(i + 1) % 50];
  return C.checkerDecrypt(C.checkerEncrypt(t, k, r, c), k, r, c) === C.mergeJ(C.lettersOnly(t));
})));
check('fractionated morse round trip: morse', () => perQuote('morse', t => KEYWORDS.every(k =>
  C.morseDecrypt(C.morseEncrypt(t, k), k) === C.morseWords(t).join(' '))));

/* Every quote can actually be served */
check('every checker quote has a usable Polybius key', () => perQuote('checker', t => KEYWORDS.some(k =>
  C.checkerCovers(C.checkerEncrypt(t, k, 'BLACK', 'WHITE'), 'BLACK', 'WHITE'))));
for (const kind of ['K1', 'K2', 'K3']) {
  check(`every aristo quote has a usable ${kind} keyword question`, () => perQuote('aristo', t => KEYWORDS.some(k =>
    C.validShifts(kind, k).some(s => C.missingKeywordLetters(kind, k, t, C.monoEncrypt(t, C.monoRows(kind, k, s))) <= 1))));
}

/* Generated puzzles */
const many = (n, make, ok) => {
  const bad = [];
  for (let i = 0; i < n; i++) { let p; try { p = make(i); if (!ok(p)) bad.push(p.quoteId); } catch (e) { bad.push(p ? p.quoteId : 'generate'); } }
  return bad;
};
check('1000 checkerboards: letter rule, different keywords', () => many(1000, () => gen('checkerboard'), p =>
  p.rows !== p.cols && new Set(p.pairs.map(x => x[0])).size === 5 && new Set(p.pairs.map(x => x[1])).size === 5 &&
  C.checkerDecrypt(p.pairs, p.polyKey, p.rows, p.cols) === C.mergeJ(C.lettersOnly(p.plain))));
for (const type of ['k1', 'k2', 'k3']) {
  check(`1000 ${type} keyword questions: missing-letter limit`, () => many(1000, () => gen(type, { question: 'keyword' }), p => {
    const pl = p.plain, ci = p.cipher, set = type === 'k1' ? pl : type === 'k2' ? ci : pl + ci;
    return p.question === 'keyword' && [...new Set(p.keyword)].filter(c => !set.includes(c)).length <= 1 && !C.hasSelfMap(p.rows);
  }));
}
check('random question type gives both', () => {
  const n = Array.from({ length: 400 }, () => gen('k1', { question: 'random' })).filter(p => p.question === 'keyword').length;
  return n > 140 && n < 260;
});
check('patristocrat and xenocrypt: K1/K2 only, message only', () => ['patristocrat', 'xenocrypt'].flatMap(t =>
  many(300, () => gen(t, { question: 'keyword' }), p => ['K1', 'K2'].includes(p.kind) && p.question === 'message' &&
    (t === 'patristocrat' || !!p.translation))));
check('hints: 3 true mappings, none when off', () => many(300, i => gen('k2', { hints: i % 2 === 0 }), p =>
  p.given.length === 0 || (p.given.length === 3 && p.given.every(([c, pl]) => p.cipher.includes(c) && C.monoDecrypt(c, p.rows) === pl))) );
check('xenocrypts use the 27-letter alphabet', () => {
  let withEnye = 0;
  const bad = many(300, () => gen('xenocrypt'), p => {
    if (p.cipher.includes('Ñ')) withEnye++;
    return p.rows.plain.length === 27 && p.rows.cipher.length === 27 && C.monoDecrypt(p.cipher, p.rows) === p.plain;
  });
  return withEnye ? bad : ['no Ñ in any ciphertext'];
});
check('patristocrat crib is a word of the plaintext, and optional', () => many(300, i => gen('patristocrat', { patristocratCrib: i % 2 === 0 }), p =>
  p.crib === undefined || (p.crib.length >= 5 && p.plain.split(/[^A-Z]+/).includes(p.crib))));
for (const hard of [false, true]) {
  check(`cribs, ${hard ? 'hard' : 'easy'}`, () => many(1000, () => gen('morse', { hardCrib: hard }), p =>
    C.lettersOnly(p.crib).length >= 4 && (hard ? p.plain.includes(p.crib) : p.plain.startsWith(p.crib)) &&
    C.toMorse(p.plain).includes(C.toMorse(p.crib))));
}

/* Helpers used by the screens */
check('rotation shows every quote once per cycle', () => ['aristo', 'checker', 'morse', 'xeno'].every(use => {
  const ids = bank(use).map(q => q.id);
  let seen = [], last = null;
  for (let cycle = 0; cycle < 3; cycle++) {
    const got = [];
    for (let i = 0; i < ids.length; i++) {
      const pool = C.rotationPool(ids, seen, last);
      if (pool.newCycle) seen = [];
      const id = pool.ids[Math.floor(rng() * pool.ids.length)];
      if (id === last) return false;
      seen.push(id); got.push(id); last = id;
    }
    if (new Set(got).size !== ids.length) return false;
  }
  return true;
}));
check('chains', () => {
  const show = m => { const r = C.buildChains(m); return r.chains.map(c => c.letters.join('') + (c.loop ? '*' : '')).join() + '|' + r.clashes.join(''); };
  return show({ B: 'A', C: 'B', Z: 'Y' }) === 'ABC,YZ|' && show({ B: 'A', A: 'B' }) === 'AB*|' &&
    show({ B: 'A', C: 'A', E: 'D' }) === 'DE|A' && show({}) === '|';
});
check('grading helpers', () => C.editDistance('ROBTICS', 'ROBOTICS') === 1 && C.editDistance('', 'ABC') === 3 &&
  C.strayLetters('MEXT', 'MEET') === 1 && C.strayLetters('NOON', 'MEETATNOON') === 0 && C.strayLetters('', 'A') === 0);

console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
