/* UI and state. The current puzzle lives only in closures here, never on window, so that
   the plaintext, keyword and shift stay out of the DOM and console until Submit or Reveal. */
(function () {
  'use strict';
  const C = window.Ciphers;
  const AZ = [...C.AZ];
  const main = document.getElementById('main');

  /* ---------- small DOM helpers ---------- */

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'checked' || k === 'value') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    el.append(...kids.flat(Infinity).filter(x => x != null && x !== false));
    return el;
  }
  const button = (label, onclick, attrs) => h('button', { type: 'button', onclick, ...attrs }, label);
  const box = label => h('input', {
    class: 'box', type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', 'aria-label': label
  });
  const clock = ms => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const symbols = m => m.replace(/\./g, '•').replace(/-/g, '–').replace(/x/g, '×');

  /* ---------- storage ---------- */

  const KEY = 'codebusters-practice-v1';
  const state = {
    settings: { types: ['k1', 'k2'], mixed: true, question: 'message', hints: false, patristocratCrib: true, hardCrib: false, setSize: 5 },
    seen: {}, last: {}, stats: []
  };
  const isRecord = r => r && typeof r === 'object' && Object.hasOwn(C.TYPES, r.type) &&
    [r.at, r.ms, r.errors, r.hints].every(n => Number.isFinite(n) && n >= 0);
  const cleanRecord = r => ({
    at: r.at, type: r.type, question: r.question === 'keyword' ? 'keyword' : 'message',
    ms: r.ms, errors: r.errors, hints: r.hints, revealed: !!r.revealed
  });
  const cleanStats = list => (Array.isArray(list) ? list.filter(isRecord).map(cleanRecord) : []);

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY)) || {};
      const s = { ...state.settings, ...saved.settings };
      s.types = (Array.isArray(s.types) ? s.types : []).filter(t => Object.hasOwn(C.TYPES, t));
      state.settings = s;
      for (const [use, ids] of Object.entries(saved.seen || {})) if (Array.isArray(ids)) state.seen[use] = ids;
      state.last = { ...saved.last };
      state.stats = cleanStats(saved.stats);
    } catch (e) { /* storage blocked or damaged: carry on in memory */ }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ }
  }

  /* ---------- puzzles ---------- */

  function newPuzzle(type) {
    const use = C.TYPES[type].use;
    const all = QUOTE_BANK.filter(q => q.use === use);
    const pool = C.rotationPool(all.map(q => q.id), state.seen[use] || [], state.last[use]);
    const p = C.generate({
      type, quotes: all.filter(q => pool.ids.includes(q.id)), keywords: KEYWORDS, fives: FIVE_LETTER_KEYWORDS,
      question: state.settings.question, hints: state.settings.hints, hardCrib: state.settings.hardCrib,
      patristocratCrib: state.settings.patristocratCrib
    });
    state.seen[use] = pool.newCycle ? [p.quoteId] : [...(state.seen[use] || []), p.quoteId];
    state.last[use] = p.quoteId;
    save();
    return p;
  }

  let turn = 0;
  function nextType() {
    const { types, mixed } = state.settings;
    return mixed ? types[Math.floor(Math.random() * types.length)] : types[turn++ % types.length];
  }

  /* ---------- keyboard movement between single-letter boxes ---------- */

  // o.get(i), o.set(i, letter or ''), o.full: box to visit once this group is filled,
  // o.enye: accept Ñ. o.near: every box reachable with the arrow keys (default: this group)
  function bindBoxes(inputs, o) {
    let typedAt = -1; // box typed in just before focus jumped ahead, so Backspace can undo it
    const near = () => (o.near ? o.near() : inputs);
    const go = el => { if (el) { el.focus(); el.select(); } };
    const nextEmpty = (i, step) => {
      for (let j = i + step; j >= 0 && j < inputs.length; j += step) if (!o.get(j)) return j;
      return -1;
    };
    inputs.forEach((el, i) => {
      el.addEventListener('focus', () => { el.select(); if (o.focus) o.focus(i); });
      el.addEventListener('mousedown', () => { typedAt = -1; });
      el.addEventListener('input', e => {
        let typed = (e.data || el.value).toUpperCase();
        if (o.enye) typed = typed.replace(/;/g, 'Ñ'); // where Ñ sits on a Spanish keyboard
        const ch = typed.replace(o.enye ? /[^A-ZÑ]/g : /[^A-Z]/g, '').slice(-1);
        if (!ch) { o.set(i, el.value ? o.get(i) : ''); return; }
        o.set(i, ch);
        let j = nextEmpty(i, 1);
        if (j < 0) j = nextEmpty(-1, 1);
        if (j >= 0) { go(inputs[j]); typedAt = i; } else if (o.full && o.full()) go(o.full()); else el.select();
      });
      el.addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const all = near(), at = all.indexOf(el);
        if (e.key === 'ArrowRight') go(all[at + 1]);
        else if (e.key === 'ArrowLeft') go(all[at - 1]);
        else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') go(verticalNeighbor(el, all, e.key === 'ArrowUp' ? -1 : 1));
        else if (e.key === 'Tab') {
          const j = nextEmpty(i, e.shiftKey ? -1 : 1);
          if (j < 0) return; // nothing left to fill this way: let Tab leave normally
          go(inputs[j]);
        } else if (e.key === 'Delete') o.set(i, '');
        else if (e.key === 'Backspace') {
          if (o.get(i)) o.set(i, '');
          else if (typedAt >= 0) { const j = typedAt; o.set(j, ''); go(inputs[j]); }
          else go(inputs[i - 1]);
        } else return;
        typedAt = -1;
        e.preventDefault();
      });
    });
  }

  function verticalNeighbor(el, all, dir) {
    const mid = r => [r.left + r.width / 2, r.top + r.height / 2];
    const [x, y] = mid(el.getBoundingClientRect());
    let best = null, score = Infinity;
    for (const other of all) {
      const [ox, oy] = mid(other.getBoundingClientRect());
      const dy = (oy - y) * dir;
      if (dy < 12) continue;
      const s = dy * 1000 + Math.abs(ox - x);
      if (s < score) { score = s; best = other; }
    }
    return best;
  }

  /* ---------- shared pieces ---------- */

  const row = (label, cells) => h('tr', {}, h('th', { scope: 'row' }, label), cells);
  const td = (text, cls) => h('td', { class: cls }, text);
  const table26 = (...rows) => h('div', { class: 'scroll' }, h('table', { class: 'grid26' }, h('tbody', {}, rows)));
  const morseChart = () => h('div', { class: 'morsechart' },
    AZ.map(c => h('div', {}, h('b', {}, c), symbols(C.MORSE[c]))));

  // Splits ciphertext into unbreakable words. cell(letter) makes a letter cell.
  const layoutWords = (cipher, cell) => cipher.split(' ').map(w => h('span', { class: 'word' },
    [...w].map(ch => (/[A-ZÑ]/.test(ch) ? cell(ch) : h('span', { class: 'cell punct' }, h('span', { class: 'c' }, ch))))));

  const alphabetOf = p => [...(C.TYPES[p.type].alphabet || C.AZ)];
  // Laid out like the paper: K2 has the replacement row on top, the others have it at the bottom.
  function frequencyTable(p, heads, replacements) {
    const letters = [...C.lettersOnly(p.cipher)];
    const head = row(p.kind, heads);
    const count = row('Frequency', alphabetOf(p).map(c => td(String(letters.filter(x => x === c).length || ''), 'count')));
    const mine = row('Replacement', replacements);
    return table26(...(p.kind === 'K2' ? [mine, head, count] : [head, count, mine]));
  }

  // Five pairs to a group.
  const groupPairs = cells => Array.from({ length: Math.ceil(cells.length / 5) }, (_, i) =>
    h('span', { class: 'word' }, cells.slice(i * 5, i * 5 + 5)));

  /* Each solving screen returns:
     el, focus(), lock(), errors() for grading, stray() = wrong letters among those entered so far */

  /* ---------- aristocrat, patristocrat, xenocrypt ---------- */

  function monoScreen(p, ui) {
    const map = {}; // my entries: cipher letter -> plain letter
    const letters = [...C.lettersOnly(p.cipher)];
    const truth = [...C.lettersOnly(p.plain)];
    const ABC = alphabetOf(p);
    const cells = [];
    const text = h('div', { class: 'cipher' }, layoutWords(p.cipher, ch => {
      const input = box(`Plain letter for cipher ${ch}`);
      const cell = h('span', { class: 'cell' }, h('span', { class: 'c' }, ch), input);
      cells.push({ cell, input });
      return cell;
    }));

    const freqHead = ABC.map(c => td(c));
    const freqIn = ABC.map(c => box(`Replacement for cipher ${c}`));
    const freqTd = freqIn.map(i => h('td', {}, i));
    const freq = frequencyTable(p, freqHead, freqTd);

    let sortBy = 'cipher', current = '';
    const strip = h('div');
    const sorters = ['cipher', 'plain'].map(k => button(`By ${k} A–Z`, () => { sortBy = k; refresh(); }));

    const chainOut = h('div', { class: 'chains', 'aria-live': 'polite' });
    let chainsOn = false;
    const chainButton = p.kind === 'K3' && p.type === 'k3' && button('Show my chains', () => {
      chainsOn = !chainsOn;
      chainButton.textContent = chainsOn ? 'Hide my chains' : 'Show my chains';
      refresh();
    });

    // Always the same number of boxes, so the keyword's length is not given away.
    const keyBoxes = p.question === 'keyword' && Array.from({ length: Math.max(...KEYWORDS.map(k => k.length)) },
      (_, i) => box(`Keyword letter ${i + 1}`));
    const keyword = () => keyBoxes.map(b => b.value).join('');
    if (keyBoxes) {
      bindBoxes(keyBoxes, { get: i => keyBoxes[i].value, set: (i, ch) => { keyBoxes[i].value = ch; } });
      keyBoxes.forEach(b => b.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.ctrlKey && keyword()) ui.submit(); }));
    }

    function refresh() {
      const byPlain = {};
      for (const c of ABC) if (map[c]) (byPlain[map[c]] = byPlain[map[c]] || []).push(c);
      const clash = c => !!map[c] && byPlain[map[c]].length > 1;
      const mark = (el, c) => {
        el.classList.toggle('same', c === current);
        el.classList.toggle('bad', clash(c));
      };
      cells.forEach(({ cell, input }, i) => { input.value = map[letters[i]] || ''; mark(cell, letters[i]); });
      ABC.forEach((c, i) => { freqIn[i].value = map[c] || ''; mark(freqTd[i], c); freqHead[i].classList.toggle('same', c === current); });
      sorters.forEach((b, i) => b.setAttribute('aria-pressed', String((i ? 'plain' : 'cipher') === sortBy)));
      strip.replaceChildren(sortBy === 'cipher'
        ? table26(row('Cipher', ABC.map(c => td(c))), row('Plain', ABC.map(c => td(map[c] || '', clash(c) ? 'bad' : ''))))
        : table26(row('Plain', ABC.map(c => td(c))), row('Cipher', ABC.map(c => td((byPlain[c] || []).join(''), byPlain[c] && byPlain[c].length > 1 ? 'bad' : '')))));
      if (chainsOn) {
        const { chains, clashes } = C.buildChains(map);
        chainOut.replaceChildren(
          ...chains.map(c => h('div', {}, c.letters.join(' → ') + (c.loop ? ` → ${c.letters[0]} (loop)` : ''))),
          chains.length ? '' : h('div', { class: 'muted' }, 'No entries to chain yet.'),
          clashes.length ? h('div', { class: 'error' }, `Left out, two cipher letters each: ${clashes.join(', ')}`) : '');
      } else chainOut.replaceChildren();
    }

    const bind = (inputs, list) => bindBoxes(inputs, {
      enye: p.type === 'xenocrypt',
      get: i => map[list[i]] || '',
      set: (i, ch) => { map[list[i]] = ch; refresh(); },
      focus: i => { current = list[i]; refresh(); }
    });
    const inputs = cells.map(c => c.input);
    bind(inputs, letters);
    bind(freqIn, ABC);
    refresh();

    const answer = () => letters.map(c => map[c] || '');
    return {
      el: [
        keyBoxes && h('div', { class: 'keybox' }, h('strong', {}, 'Enter the Keyword here'), h('div', { class: 'word' }, keyBoxes.map(b => h('span', { class: 'cell' }, b))), h('strong', {}, 'Cipher:')),
        text,
        h('div', { class: 'tool' }, freq),
        h('div', { class: 'tool' }, h('div', { class: 'row' }, h('h2', {}, 'Alphabet strip'), sorters, chainButton), strip, chainOut)
      ],
      focus: () => inputs[0].focus(),
      lock() {
        [...inputs, ...freqIn, ...(keyBoxes || [])].forEach(i => { i.disabled = true; });
        current = '';
        refresh();
        cells.forEach(({ cell }, i) => cell.classList.toggle('bad', !!map[letters[i]] && map[letters[i]] !== truth[i]));
      },
      errors: () => (keyBoxes ? C.editDistance(keyword(), p.keyword) : answer().filter((a, i) => a !== truth[i]).length),
      stray: () => (keyBoxes ? (keyword() ? C.editDistance(keyword(), p.keyword) : 0) : answer().filter((a, i) => a && a !== truth[i]).length)
    };
  }

  /* ---------- 5x5 checkerboard ---------- */

  // cols: 5 cells, rows: 5 cells, inner: 25 cells
  const squareTable = (cols, rows, inner) => h('table', { class: 'square' }, h('tbody', {},
    h('tr', {}, h('td', { class: 'corner' }), cols.map(c => h('th', {}, c))),
    rows.map((r, i) => h('tr', {}, h('th', {}, r), inner.slice(i * 5, i * 5 + 5).map(c => h('td', {}, c))))));
  const solvedSquare = p => squareTable([...p.cols], [...p.rows], [...C.polybiusSquare(p.polyKey)]);

  function checkerScreen(p, ui) {
    const truth = [...C.mergeJ(C.lettersOnly(p.plain))];
    const map = {}; // my entries: pair -> plain letter
    // I and J share a square, so either one shows as I/J.
    const put = (input, ch) => {
      const both = ch === 'I' || ch === 'J' || ch === 'I/J';
      input.value = both ? 'I/J' : ch;
      input.classList.toggle('ij', both);
    };
    let current = '';
    const cells = p.pairs.map(pair => {
      const input = box(`Plain letter for pair ${pair}`);
      return { input, cell: h('span', { class: 'cell pair' }, h('span', { class: 'c' }, pair), input) };
    });
    const inputs = cells.map(c => c.input);
    const pairsNow = () => p.pairs.map(x => map[x] || '');
    function refresh() {
      cells.forEach(({ cell, input }, i) => {
        put(input, map[p.pairs[i]] || '');
        cell.classList.toggle('same', p.pairs[i] === current);
      });
    }
    bindBoxes(inputs, {
      get: i => map[p.pairs[i]] || '',
      set: (i, ch) => { map[p.pairs[i]] = ch; refresh(); },
      focus: i => { current = p.pairs[i]; refresh(); }
    });

    const make = (n, label) => Array.from({ length: n }, (_, i) => box(label(i)));
    const cols = make(5, i => `Column ${i + 1} keyword letter`);
    const rows = make(5, i => `Row ${i + 1} keyword letter`);
    const inner = make(25, i => `Grid row ${Math.floor(i / 5) + 1} column ${(i % 5) + 1}`);
    const near = () => [...cols, ...rows.flatMap((r, i) => [r, ...inner.slice(i * 5, i * 5 + 5)])];
    for (const group of [cols, rows, inner]) {
      bindBoxes(group, { near, full: () => [...cols, ...rows, ...inner].find(b => !b.value), get: i => group[i].value, set: (i, ch) => { if (group === inner) put(group[i], ch); else group[i].value = ch; } });
    }

    const lists = h('div', { class: 'mono', 'aria-live': 'polite' });
    const listB = button('List row and column letters (hint)', () => {
      ui.hint();
      listB.disabled = true;
      const distinct = n => [...new Set(p.pairs.map(x => x[n]))].sort().join(' ');
      lists.replaceChildren(h('div', {}, `First letters: ${distinct(0)}`), h('div', {}, `Second letters: ${distinct(1)}`));
    });

    // Reads only the grid as typed, right or wrong, so it gives nothing away and is not a hint.
    const fillNote = h('div', { class: 'muted', role: 'status' });
    const fillB = button('Autofill from my grid', () => {
      const values = group => group.map(b => b.value);
      const top = values(cols), side = values(rows), square = values(inner);
      if ([...top, ...side, ...square].some(v => !v)) { fillNote.textContent = 'Fill in every box of the grid first.'; return; }
      if (new Set(top).size < 5 || new Set(side).size < 5) { fillNote.textContent = 'A row or column letter is repeated.'; return; }
      let missing = 0;
      for (const pair of p.pairs) {
        const r = side.indexOf(pair[0]), c = top.indexOf(pair[1]);
        if (r < 0 || c < 0) missing++;
        map[pair] = r < 0 || c < 0 ? '' : square[r * 5 + c][0]; // I/J is kept as I
      }
      fillNote.textContent = missing ? `${plural(missing, 'pair')} not on your grid, left blank.` : '';
      refresh();
    }, { title: 'Decodes every pair with the grid you typed. Not a hint.' });

    return {
      el: h('div', { class: 'split' },
        h('div', { class: 'cipher pairs' }, groupPairs(cells.map(c => c.cell))),
        h('div', { class: 'tool' }, squareTable(cols, rows, inner), fillB, fillNote, listB, lists)),
      focus: () => inputs[0].focus(),
      lock() {
        [...inputs, ...cols, ...rows, ...inner, listB, fillB].forEach(i => { i.disabled = true; });
        current = '';
        refresh();
        cells.forEach(({ cell }, i) => cell.classList.toggle('bad', !!map[p.pairs[i]] && C.mergeJ(map[p.pairs[i]]) !== truth[i]));
      },
      errors: () => pairsNow().filter((a, i) => C.mergeJ(a) !== truth[i]).length,
      stray: () => pairsNow().filter((a, i) => a && C.mergeJ(a) !== truth[i]).length
    };
  }

  /* ---------- Fractionated Morse ---------- */

  const trioRows = () => [0, 1, 2].map(n => row(n === 1 ? 'Morse' : '', C.TRIOS.map(t => td(symbols(t[n]), 'sym'))));

  function morseScreen(p) {
    const truth = C.lettersOnly(p.plain);
    const keys = C.TRIOS.map(t => box(`Letter for ${[...t].map(s => ({ '.': 'dot', '-': 'dash', x: 'x' })[s]).join(' ')}`));
    const keyTds = keys.map(k => h('td', {}, k));
    let current = '';
    const cells = [...p.cipher].map((ch, i) => {
      const trio = h('span', { class: 'trio' });
      const input = box(`Plaintext under cipher letter ${i + 1}, ${ch}`);
      input.maxLength = 3;
      return { ch, trio, input, cell: h('span', { class: 'cell fm' }, h('span', { class: 'c' }, ch), trio, input) };
    });
    const inputs = cells.map(c => c.input);

    function refresh() {
      const where = {};
      keys.forEach((k, i) => { if (k.value) (where[k.value] = where[k.value] || []).push(i); });
      keys.forEach((k, i) => keyTds[i].classList.toggle('bad', !!k.value && where[k.value].length > 1));
      cells.forEach(({ ch, trio, cell }) => {
        const at = where[ch] || [];
        trio.textContent = at.length === 1 ? symbols(C.TRIOS[at[0]]) : at.length ? '?' : '\u00a0';
        trio.classList.toggle('bad', at.length > 1);
        cell.classList.toggle('same', ch === current);
      });
    }
    bindBoxes(keys, {
      get: i => keys[i].value,
      set: (i, ch) => { keys[i].value = ch; refresh(); },
      focus: i => { current = keys[i].value; refresh(); }
    });

    // Up to three plaintext letters can sit under one trio, so these boxes move on Space, arrows or Tab.
    const go = el => { if (el) { el.focus(); el.select(); } };
    inputs.forEach((el, i) => {
      el.addEventListener('focus', () => { current = cells[i].ch; refresh(); });
      el.addEventListener('input', () => { el.value = C.lettersOnly(el.value); });
      el.addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === 'ArrowRight' || e.key === ' ') go(inputs[i + 1]);
        else if (e.key === 'ArrowLeft') go(inputs[i - 1]);
        else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') go(verticalNeighbor(el, inputs, e.key === 'ArrowUp' ? -1 : 1));
        else if (e.key === 'Backspace' && !el.value) go(inputs[i - 1]);
        else return;
        e.preventDefault();
      });
    });

    /* Crib tool: works only on what I type */
    let shift = 0;
    const cribIn = h('input', { type: 'text', class: 'cribin', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Crib', placeholder: 'Type the crib', oninput: () => drawCrib() });
    const cribOut = h('div', { class: 'cribout' });
    const shiftBs = [0, 1, 2].map(n => button(String(n), () => { shift = n; drawCrib(); }, { 'aria-label': `Shift ${n}` }));
    function drawCrib() {
      shiftBs.forEach((b, n) => b.setAttribute('aria-pressed', String(n === shift)));
      const m = C.toMorse(cribIn.value);
      const slots = m ? [...' '.repeat(shift), ...m] : [];
      while (slots.length % 3) slots.push(' ');
      const groups = [];
      for (let i = 0; i < slots.length; i += 3) {
        groups.push(h('span', { class: 'crib3' }, slots.slice(i, i + 3).map(s =>
          h('span', { class: s === 'x' ? 'sep' : s === ' ' ? 'open' : '' }, s === ' ' ? '_' : symbols(s)))));
      }
      cribOut.replaceChildren(...groups);
    }
    drawCrib();

    const chart = h('div', { hidden: true }, morseChart());
    const chartB = button('Show Morse chart', () => {
      chart.hidden = !chart.hidden;
      chartB.textContent = chart.hidden ? 'Show Morse chart' : 'Hide Morse chart';
    });

    refresh();
    const entered = () => inputs.map(i => C.lettersOnly(i.value)).join('');
    return {
      el: [
        table26(row('Letter', keyTds), ...trioRows()),
        h('div', { class: 'cipher fmtext' }, cells.map(c => c.cell)),
        h('div', { class: 'row' }, h('h2', {}, 'Crib tool'), cribIn, h('span', { class: 'muted' }, 'Shift'), shiftBs, cribOut),
        h('div', { class: 'tool' }, h('div', {}, chartB), chart)
      ],
      focus: () => keys[0].focus(),
      lock() {
        [...keys, ...inputs, cribIn, ...shiftBs].forEach(i => { i.disabled = true; });
        current = '';
        refresh();
      },
      errors: () => C.editDistance(entered(), truth),
      stray: () => C.strayLetters(entered(), truth)
    };
  }

  const SCREENS = { k1: monoScreen, k2: monoScreen, k3: monoScreen, patristocrat: monoScreen, xenocrypt: monoScreen, checkerboard: checkerScreen, morse: morseScreen };

  // Worded like a competition paper.
  function promptFor(p) {
    const ask = t => h('strong', {}, ` ${t}`);
    const mono = t => h('span', { class: 'mono' }, t);
    const says = ask('What does it say?');
    if (p.type === 'checkerboard') {
      return ['This quote has been encoded as a Checkerboard with a polybius key of ', mono(p.polyKey), '.', says];
    }
    if (p.type === 'morse') {
      return ['This phrase has been encoded as a Fractionated Morse. You are told that the deciphered text ',
        p.hardCrib ? 'contains ' : 'starts with ', mono(p.crib), '.', says];
    }
    const using = ` using a ${p.kind} alphabet.`;
    return [
      p.type === 'patristocrat' ? `This phrase has been encoded using the Patristocrat Cipher${using}`
        : p.type === 'xenocrypt' ? `This is a quote in Spanish, written as a Xenocrypt${using}`
          : `This quote has been encoded as an Aristocrat${using}`,
      p.crib && [' You are told that the cipher contains ', mono(p.crib), '.'],
      p.given.length > 0 && [' You are told that (cipher = plain) ', mono(p.given.map(([c, pl]) => `${c} = ${pl}`).join(', ')), '.'],
      p.question === 'keyword' ? ask(`What was the ${p.kind} Keyword used to encode it?`) : says
    ];
  }

  // Everything the solver sees after Submit or Reveal. Also used by the printed answer key.
  function solution(p) {
    const items = [['Plaintext', p.plain]];
    if (p.translation) items.push(['English', p.translation]);
    if (p.type === 'checkerboard') items.push(['Polybius key', p.polyKey], ['Row keyword', p.rows], ['Column keyword', p.cols]);
    else items.push(['Keyword', p.keyword]);
    if (p.rows && p.kind) items.push(['Alphabet', p.kind], ['Shift', String(p.shift)]);
    const rows = p.type === 'checkerboard' ? null
      : p.type === 'morse'
        ? [row('Letter', [...C.keyedAlphabet(p.keyword)].map(c => td(c))), ...trioRows()]
        : [row('Plain', [...p.rows.plain].map(c => td(c))), row('Cipher', [...p.rows.cipher].map(c => td(c)))];
    return { list: items, table: rows ? table26(...rows) : solvedSquare(p) };
  }

  /* ---------- puzzle page ---------- */

  let leave = null; // stops the running puzzle when another page opens

  function show(...content) {
    if (leave) leave();
    leave = null;
    main.replaceChildren(...content);
    window.scrollTo(0, 0);
  }

  function puzzlePage() {
    const p = newPuzzle(nextType());
    let hints = p.given && p.given.length ? 1 : 0;
    let banked = 0, since = performance.now(), paused = false, done = false;
    const elapsed = () => banked + (paused || done ? 0 : performance.now() - since);

    const time = h('span', { class: 'timer', role: 'timer', 'aria-label': 'Time' }, '0:00');
    const hintCount = h('span', { class: 'muted' });
    const message = h('p', { class: 'message', role: 'status' });
    const result = h('div');
    const countHint = () => { hints++; showHints(); };
    const showHints = () => { hintCount.textContent = hints ? `Hints used: ${hints}` : ''; };

    const ui = { submit: () => finish(false), hint: countHint };
    const screen = SCREENS[p.type](p, ui);

    const pauseB = button('Pause', () => {
      if (done) return;
      if (paused) since = performance.now(); else banked = elapsed();
      paused = !paused;
      pauseB.textContent = paused ? 'Resume' : 'Pause';
      puzzle.hidden = paused;
      cover.hidden = !paused;
      [checkB, submitB, revealB].forEach(b => { b.disabled = paused; });
      if (paused) pauseB.focus(); else screen.focus();
    }, { title: 'Esc' });
    const checkB = button('Check', () => {
      countHint();
      message.textContent = `${plural(screen.stray(), 'entered letter')} wrong.`;
    }, { title: 'Counts as a hint' });
    const submitB = button('Submit', () => finish(false), { class: 'primary', title: 'Ctrl+Enter' });
    const revealB = button('Reveal', () => finish(true));
    const nextB = button('Next', puzzlePage, { title: 'Skips without recording if you have not submitted' });

    const cover = h('div', { class: 'paused', hidden: true }, 'Paused. The puzzle is hidden.');
    const puzzle = h('div', {}, h('p', { class: 'prompt' }, promptFor(p)), message, result, h('div', { class: 'body' }, screen.el));

    function finish(revealed) {
      if (done || paused) return;
      const errors = screen.errors();
      banked = elapsed();
      done = true;
      const record = { at: Date.now(), type: p.type, question: p.question, ms: Math.round(banked), errors, hints, revealed };
      state.stats.push(record);
      save();
      tick();
      screen.lock();
      [pauseB, checkB, submitB, revealB].forEach(b => { b.disabled = true; });
      message.textContent = '';
      const s = solution(p);
      const clean = !revealed && errors === 0;
      const items = [...s.list, ['Time', clock(banked)], ['Letter errors', String(errors)], ['Hints used', String(hints)]];
      result.replaceChildren(h('section', { class: `result${clean ? '' : ' wrong'}` },
        h('h2', {}, revealed ? 'Revealed' : clean ? 'Correct' : plural(errors, 'letter error')),
        h('dl', {}, items.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])), s.table));
      submitB.classList.remove('primary');
      nextB.classList.add('primary');
      nextB.focus();
      window.scrollTo(0, 0);
    }

    const tick = () => { time.textContent = clock(elapsed()); };
    const timer = setInterval(tick, 250);
    const keys = e => {
      if (e.key === 'Escape') { e.preventDefault(); pauseB.click(); }
      else if (e.key === 'Enter' && e.ctrlKey) { e.preventDefault(); finish(false); }
    };
    document.addEventListener('keydown', keys);

    show(
      h('div', { class: 'bar' },
        h('div', { class: 'row' }, h('h1', {}, p.name), time, pauseB, hintCount),
        h('div', { class: 'row' }, checkB, submitB, revealB, nextB)),
      cover, puzzle);
    leave = () => { clearInterval(timer); document.removeEventListener('keydown', keys); };
    showHints();
    screen.focus();
  }

  /* ---------- home ---------- */

  function homePage() {
    const s = state.settings;
    const error = h('p', { class: 'error', role: 'alert' });
    const typeBoxes = Object.entries(C.TYPES).map(([id, t]) => h('label', {},
      h('input', {
        type: 'checkbox', checked: s.types.includes(id), onchange: e => {
          s.types = Object.keys(C.TYPES).filter(k => (k === id ? e.target.checked : s.types.includes(k)));
          error.textContent = '';
          save();
        }
      }), t.name));
    const toggle = (key, label) => h('label', { class: 'check' },
      h('input', { type: 'checkbox', checked: s[key], onchange: e => { s[key] = e.target.checked; save(); } }), label);
    const choose = (label, id, options, value, set) => [
      h('label', { for: id }, label),
      h('select', { id, onchange: e => { set(e.target.value); save(); } },
        options.map(([v, t]) => h('option', { value: v, selected: v === value }, t)))];
    const ready = () => {
      if (s.types.length) return true;
      error.textContent = 'Check at least one cipher type.';
      return false;
    };
    const size = h('input', { id: 'set-n', type: 'number', min: 1, max: 30, required: true, value: s.setSize });
    const printB = button('Print set', () => {
      if (!ready() || !size.reportValidity()) return;
      s.setSize = Math.round(Number(size.value));
      save();
      turn = 0;
      printSet(s.setSize);
    });
    const start = h('button', { class: 'primary', type: 'submit' }, 'Start');
    show(h('form', { class: 'home', onsubmit: e => { e.preventDefault(); if (ready()) { turn = 0; puzzlePage(); } } },
      h('fieldset', {}, h('legend', {}, 'Cipher types'), h('div', { class: 'types' }, typeBoxes)),
      h('fieldset', {}, h('legend', {}, 'Settings'), h('div', { class: 'settings' },
        choose('K1, K2, K3 questions', 'set-q', [['message', 'Decode the message'], ['keyword', 'Find the keyword'], ['random', 'Random']],
          s.question, v => { s.question = v; }),
        choose('Fractionated Morse crib', 'set-crib', [['easy', 'Easy: starts the message'], ['hard', 'Hard: position not given']],
          s.hardCrib ? 'hard' : 'easy', v => { s.hardCrib = v === 'hard'; }),
        toggle('mixed', 'Mixed: pick randomly from the checked types (off: take them in turn)'),
        toggle('hints', 'Hints: give 3 letter mappings on aristocrats, patristocrats and xenocrypts (counts as 1 hint)'),
        toggle('patristocratCrib', 'Patristocrat crib: give one word of the plaintext'))),
      h('div', { class: 'row' }, start, error),
      h('fieldset', {}, h('legend', {}, 'Paper mode'), h('div', { class: 'row' },
        h('label', { for: 'set-n' }, 'Puzzles'), size, printB,
        h('span', { class: 'muted' }, 'Uses the types and settings above. The answer key prints last, and is visible in the print preview.')))));
    start.focus();
  }

  /* ---------- stats ---------- */

  function summarize() {
    return Object.entries(C.TYPES).map(([id, t]) => {
      const all = state.stats.filter(r => r.type === id);
      const clean = all.filter(r => !r.revealed && r.errors === 0 && r.hints === 0);
      const times = clean.map(r => r.ms).sort((a, b) => a - b), mid = times.length >> 1;
      return {
        name: t.name, attempts: all.length, solved: all.length ? clean.length / all.length : null,
        median: !times.length ? null : times.length % 2 ? times[mid] : (times[mid - 1] + times[mid]) / 2,
        best: times.length ? times[0] : null
      };
    }).sort((a, b) =>
      (a.attempts ? 0 : 1) - (b.attempts ? 0 : 1) ||
      a.solved - b.solved ||
      (b.median || 0) - (a.median || 0));
  }

  function statsPage(note) {
    const message = h('p', { role: 'status' }, note || '');
    const time = ms => (ms == null ? '–' : clock(ms));
    const file = h('input', { type: 'file', accept: '.json,application/json', 'aria-label': 'Stats file', onchange: () => importStats(file.files[0], message), hidden: true });
    const actions = h('div', { class: 'row' });
    const normal = () => actions.replaceChildren(
      button('Export JSON', exportStats), button('Import JSON', () => file.click()),
      button('Reset stats', () => {
        const yes = button(`Delete ${plural(state.stats.length, 'attempt')}`, () => { state.stats = []; save(); statsPage('Stats deleted.'); });
        const no = button('Keep them', () => { normal(); actions.lastChild.focus(); });
        actions.replaceChildren(h('span', {}, 'Delete all stats? This cannot be undone.'), yes, no);
        no.focus();
      }, { disabled: !state.stats.length }));
    normal();
    show(h('div', { class: 'stats' }, h('h1', {}, 'Stats'),
      h('div', { class: 'scroll' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Cipher type', 'Attempts', 'Solved', 'Median time', 'Best time'].map(t => h('th', { scope: 'col' }, t)))),
        h('tbody', {}, summarize().map(r => h('tr', {},
          td(r.name), td(String(r.attempts)), td(r.solved == null ? '–' : `${Math.round(r.solved * 100)}%`), td(time(r.median)), td(time(r.best))))))),
      h('p', { class: 'muted' }, 'Weakest type first. Solved means submitted with zero errors and no hints, and times come from those solves only. Reveal counts as an unsolved attempt. Skipped puzzles are not counted.'),
      actions, file, message));
  }

  function exportStats() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: 'codebusters-practice', version: 1, stats: state.stats }, null, 1)], { type: 'application/json' }));
    h('a', { href: url, download: 'codebusters-stats.json' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Adds attempts from a file. Ones already here are skipped, so importing twice is harmless.
  async function importStats(f, message) {
    if (!f) return;
    let incoming = null;
    try { incoming = JSON.parse(await f.text()).stats; } catch (e) { /* handled below */ }
    if (!Array.isArray(incoming)) { message.textContent = 'That file is not a stats export. Nothing was changed.'; return; }
    const valid = cleanStats(incoming), have = new Set(state.stats.map(r => JSON.stringify(cleanRecord(r))));
    const fresh = valid.filter(r => { const k = JSON.stringify(r); return !have.has(k) && have.add(k); });
    state.stats = [...state.stats, ...fresh].sort((a, b) => a.at - b.at);
    save();
    const bad = incoming.length - valid.length;
    statsPage(`Imported ${plural(fresh.length, 'attempt')}. ${valid.length - fresh.length} already here.${bad ? ` ${bad} unreadable.` : ''}`);
  }

  /* ---------- paper mode ---------- */

  const printArea = document.getElementById('print');

  // The sheet, answer key included, is in the page only while the print dialog is open.
  function printSet(n) {
    const set = Array.from({ length: n }, () => newPuzzle(nextType()));
    printArea.replaceChildren(
      h('h1', {}, 'Codebusters practice set'),
      h('p', { class: 'sheet-info' }, 'Start ____________   End ____________   Total ____________'),
      ...set.map((p, i) => h('section', { class: 'sheet' },
        h('h2', {}, `${i + 1}. ${p.name}`), h('p', {}, promptFor(p)), paperBody(p))),
      h('section', { class: 'key' }, h('h1', {}, 'Answer key'), set.map((p, i) => {
        const alphabets = p.rows && p.kind ? [['Plain', p.rows.plain], ['Cipher', p.rows.cipher]]
          : p.type === 'morse' ? [['Trio letters', C.keyedAlphabet(p.keyword)]] : [];
        return h('div', { class: 'answer' }, h('h2', {}, `${i + 1}. ${p.name}`),
          h('dl', {}, [...solution(p).list, ...alphabets].map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));
      })));
    document.body.classList.add('printing');
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('printing');
      printArea.replaceChildren();
    }, { once: true });
    window.print();
  }

  function paperBody(p) {
    const empty = n => Array.from({ length: n }, () => td(''));
    if (p.type === 'checkerboard') {
      return h('div', { class: 'paper pairs' }, squareTable(Array(5).fill(''), Array(5).fill(''), Array(25).fill('')),
        (p.pairs.join(' ').match(/(?:.. ?){1,5}/g) || []).map(g => [h('span', { class: 'pairgroup' }, g.trim()), ' ']));
    }
    if (p.type === 'morse') {
      return [table26(row('Letter', empty(26)), ...trioRows()),
        h('div', { class: 'cipher fmtext' }, [...p.cipher].map(c =>
          h('span', { class: 'cell fm' }, h('span', { class: 'c' }, c), h('span', { class: 'trio' }), h('span', { class: 'blank' }))))];
    }
    return [
      p.question === 'keyword' && [h('strong', {}, 'Enter the Keyword here'),
        h('table', { class: 'keyrow' }, h('tbody', {}, h('tr', {}, empty(Math.max(...KEYWORDS.map(k => k.length)))))),
        h('strong', {}, 'Cipher:')],
      h('div', { class: 'paper' }, p.cipher),
      frequencyTable(p, alphabetOf(p).map(c => td(c)), alphabetOf(p).map(() => td('')))];
  }

  /* ---------- resources ---------- */

  const ENGLISH = 'E 12.7 T 9.1 A 8.2 O 7.5 I 7.0 N 6.7 S 6.3 H 6.1 R 6.0 D 4.3 L 4.0 C 2.8 U 2.8 M 2.4 W 2.4 F 2.2 G 2.0 Y 2.0 P 1.9 B 1.5 V 1.0 K 0.8 J 0.15 X 0.15 Q 0.10 Z 0.07';
  const SPANISH = 'E 14.08 A 12.16 O 9.20 S 7.20 N 6.83 R 6.4 I 5.98 L 5.24 U 4.69 D 4.67 T 4.60 C 3.8 M 3.08 P 2.89 B 1.49 H 1.18 Q 1.1 Y 1.09 V 1.05 G 1.00 F 0.69 J 0.52';
  const freqList = data => h('div', { class: 'freqlist' },
    data.match(/[A-Z] [\d.]+/g).map(x => h('div', {}, h('b', {}, x[0]), h('span', {}, x.slice(2)))));

  const resources = document.getElementById('resources');
  resources.append(
    h('section', {}, h('h2', {}, 'English letter frequency (%)'), freqList(ENGLISH)),
    h('section', {}, h('h2', {}, 'Spanish letter frequency (%)'), freqList(SPANISH)),
    h('section', {}, h('h2', {}, 'Morse'), morseChart()));
  const resB = document.getElementById('nav-res');
  resB.addEventListener('click', () => {
    resources.hidden = !resources.hidden;
    resB.setAttribute('aria-expanded', String(!resources.hidden));
  });

  document.getElementById('nav-home').addEventListener('click', homePage);
  document.getElementById('nav-stats').addEventListener('click', () => statsPage(''));

  load();
  homePage();
})();
