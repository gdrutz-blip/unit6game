/*
 * Drip Counter (Lesson 1: metric prefixes, powers of 10 and scientific notation, E2.1)
 * Key move: each prefix step on the chart (tera, giga, mega, kilo, unit, milli, micro, nano, pico) is × 1000 or ÷ 1000.
 * Bigger unit → more of the smaller unit, so multiply. Smaller unit → fewer of the bigger unit, so divide.
 * Traps: one step when it is two (ML → L is × 1 000 000), multiplying the wrong way, counting zeros wrong.
 */
(function () {
  'use strict';
  var U = window.U6, f = U.fmt, c = U.clean;

  // power of 10 for each prefix
  var P = { T: 12, G: 9, M: 6, k: 3, '': 0, m: -3, 'µ': -6, n: -9, p: -12 };
  var NAME = { T: 'tera', G: 'giga', M: 'mega', k: 'kilo', '': '', m: 'milli', 'µ': 'micro', n: 'nano', p: 'pico' };
  function big(n) { return U.clean(n); }

  function bigToBaseQ(name) {
    var pre = U.pick(['M', 'G', 'k']), unit = U.pick([['L', 'litres'], ['W', 'watts'], ['m', 'metres']]);
    if (pre === 'G' && unit[0] === 'm') unit = ['L', 'litres'];
    var x = pre === 'k' ? U.randInt(12, 95) / 10 * 10 : U.randInt(12, 98) / 10;
    var ans = big(x * Math.pow(10, P[pre]));
    var one = big(x * 1000);
    return new U.Q({
      prompt: name + ' reads the meter at Kaya’s Water Park: ' + f(x) + ' ' + pre + unit[0] + '. Write this in ' + unit[1] + '.',
      fields: [{ label: unit[1], kind: 'num', answer: ans, suffix: unit[0],
        mistakes: [{ value: one, msg: pre === 'k' ? 'Check your zeros: kilo is × 1000.' : NAME[pre] + ' is more than one step from the unit. Each step is × 1000.' },
          { value: big(x / Math.pow(10, P[pre])), msg: 'A ' + NAME[pre] + unit[1].replace(/s$/, '') + ' is bigger than one ' + unit[1].replace(/s$/, '') + ', so you get more of them: multiply.' }] }],
      success: NAME[pre] + ' = ' + f(Math.pow(10, P[pre])) + ', so ' + f(x) + ' ' + pre + unit[0] + ' = ' + f(ans) + ' ' + unit[0] + '.',
      hint: '<p>How many ' + unit[1] + ' are in 1 ' + pre + unit[0] + '? Use the prefix chart in the Toolkit. Bigger unit → smaller unit: multiply.</p>',
      solution: U.steps(['1 ' + pre + unit[0] + ' = ' + f(Math.pow(10, P[pre])) + ' ' + unit[0],
        f(x) + ' × ' + f(Math.pow(10, P[pre])) + ' = <strong>' + f(ans) + ' ' + unit[0] + '</strong>'])
    });
  }

  var SMALL = [['µm', 'nm', 1000, 'micrometres', 'nanometres'], ['nm', 'µm', 0.001, 'nanometres', 'micrometres'],
    ['mm', 'µm', 1000, 'millimetres', 'micrometres'], ['µm', 'mm', 0.001, 'micrometres', 'millimetres']];
  function smallQ(name) {
    var s = U.pick(SMALL), x;
    if (s[2] > 1) x = U.randInt(2, 90) / (Math.random() < 0.5 ? 10 : 1); else x = U.randInt(15, 950) * (Math.random() < 0.5 ? 10 : 1);
    var ans = big(x * s[2]), wrong = big(x / s[2]);
    return new U.Q({
      prompt: name + ' looks at a water drop under a microscope. Something in it is ' + f(x) + ' ' + s[0] + ' long. Write this in ' + s[4] + '.',
      fields: [{ label: s[4], kind: 'num', answer: ans, suffix: s[1],
        mistakes: [{ value: wrong, msg: s[2] > 1 ? 'You’re going to a smaller unit, so you need more of them: multiply by 1000.' : 'You’re going to a bigger unit, so you need fewer of them: divide by 1000.' }] }],
      success: s[0] + ' and ' + s[1] + ' are one step apart: ' + (s[2] > 1 ? '× 1000' : '÷ 1000') + ' gives ' + f(ans) + ' ' + s[1] + '.',
      hint: '<p>' + s[3] + ' and ' + s[4] + ' are next to each other on the chart, so it’s one step: × 1000 or ÷ 1000. Which way?</p>',
      solution: U.steps(['1 ' + (s[2] > 1 ? s[0] + ' = 1000 ' + s[1] : s[1] + ' = 1000 ' + s[0]),
        f(x) + (s[2] > 1 ? ' × ' : ' ÷ ') + '1000 = <strong>' + f(ans) + ' ' + s[1] + '</strong>'])
    });
  }

  function powerQ(name) {
    var keys = ['T', 'G', 'M', 'k', 'm', 'µ', 'n', 'p'];
    var a = U.pick(keys.slice(0, 7)), b;
    do { b = U.pick(keys.concat([''])); } while (P[b] >= P[a]);
    var d = P[a] - P[b];
    var un = U.pick(['litre', 'metre', 'gram']), sym = { litre: 'L', metre: 'm', gram: 'g' }[un];
    var nm = function (k) { return (NAME[k] || '') + un; };
    return new U.Q({
      prompt: name + ' asks: how many ' + nm(b) + 's are in one ' + nm(a) + '? Write the answer as a power of 10.',
      fields: [{ label: '10 to the power', kind: 'num', answer: d,
        mistakes: [{ value: -d, msg: 'A ' + nm(a) + ' is the bigger unit, so lots of ' + nm(b) + 's fit in it. The power is positive.' },
          { value: d / 3, msg: 'Each prefix step is 1000, which is 10³. Count the steps and multiply by 3.' }] }],
      success: nm(a) + ' is 10' + sup(P[a]) + ' ' + sym + ' and ' + nm(b) + ' is 10' + sup(P[b]) + ' ' + sym + ': ' + P[a] + ' − (' + P[b] + ') = ' + d + ', so 10' + sup(d) + '.',
      hint: '<p>Find both prefixes on the chart. Each step is 10³. How many steps apart are they?</p>',
      solution: U.steps(['1 ' + nm(a) + ' = 10' + sup(P[a]) + ' ' + sym + ', 1 ' + nm(b) + ' = 10' + sup(P[b]) + ' ' + sym,
        'Subtract the powers: ' + P[a] + ' − (' + P[b] + ') = ' + d, 'There are <strong>10' + sup(d) + '</strong> ' + nm(b) + 's in one ' + nm(a) + '.'])
    });
  }
  var SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }

  function sciQ(name) {
    var a = U.randInt(11, 99) / 10, small = Math.random() < 0.4, n = small ? -U.randInt(4, 8) : U.randInt(5, 10);
    var x = big(a * Math.pow(10, n));
    var what = small ? 'A speck of grit in the filter is ' + f(x) + ' m wide.' : 'The park’s water bill counts ' + f(x) + ' drops in a year.';
    return new U.Q({
      prompt: name + ' sees this: ' + what + ' Write the number in scientific notation: a number from 1 to 10, times 10 to a power.',
      fields: [{ label: 'Number (1 to 10)', kind: 'num', answer: a,
        mistakes: [{ test: function (v) { return v >= 10 || v < 1; }, msg: 'The first part has to be at least 1 and less than 10: one digit before the decimal point.' }] },
        { label: '× 10 to the power', kind: 'num', answer: n,
          mistakes: [{ value: -n, msg: small ? 'The number is less than 1, so the power is negative.' : 'The number is big, so the power is positive.' },
            { value: n + (small ? -1 : 1), msg: 'Count the jumps of the decimal point again.' }, { value: n - (small ? -1 : 1), msg: 'Count the jumps of the decimal point again.' }] }],
      success: f(x) + ' = ' + f(a) + ' × 10' + sup(n) + '.',
      hint: '<p>Move the decimal point until there is one digit in front of it. Count the jumps. ' + (small ? 'A number less than 1 gets a negative power.' : 'A big number gets a positive power.') + '</p>',
      solution: U.steps(['Put the decimal point after the first digit: ' + f(a), 'It moved ' + Math.abs(n) + ' places, so the power is ' + n,
        '<strong>' + f(a) + ' × 10' + sup(n) + '</strong>'])
    });
  }

  function dropsQ(name) {
    var d, n, a, V;
    for (var t = 0; t < 200; t++) {
      d = U.pick([20, 25, 40, 50]); n = U.pick([10, 11]); a = U.randInt(11, 99) / 10;
      V = c(a * Math.pow(10, n) * d / 1e12);
      if (Math.abs(V * 100 - Math.round(V * 100)) < 1e-9 && V >= 0.5 && V <= 60) break;
    }
    var perL = 1000000 / d;
    return new U.Q({
      prompt: 'A drop of water is about ' + d + ' µL. The wave pool holds ' + f(V) + ' ML. ' + name + ' wants to know: about how many drops fill the wave pool? Write it in scientific notation.',
      fields: [{ label: 'Number (1 to 10)', kind: 'num', answer: a,
        mistakes: [{ test: function (v) { return v >= 10 || v < 1; }, msg: 'The first part has to be at least 1 and less than 10.' }] },
        { label: '× 10 to the power', kind: 'num', answer: n,
          mistakes: [{ value: n - 6, msg: 'That is the number of drops in ' + f(V) + ' L, not ' + f(V) + ' ML. Mega to micro is 12 places.' },
            { value: n - 3, msg: 'Check the steps from mega to micro: M, k, unit, m, µ. That is 4 steps of × 1000.' }] }],
      success: f(V) + ' ML = ' + f(V) + ' × 10¹² µL, and ÷ ' + d + ' gives ' + f(a) + ' × 10' + sup(n) + ' drops.',
      hint: '<p>Change the pool to microlitres first: 1 ML = 1 000 000 L and 1 L = 1 000 000 µL. Then divide by the size of one drop.</p>',
      solution: U.steps(['1 L = 1 000 000 µL, so 1 L is ' + f(perL) + ' drops', f(V) + ' ML = ' + f(c(V * 1000000)) + ' L',
        f(c(V * 1000000)) + ' × ' + f(perL) + ' = ' + f(a) + ' × 10' + sup(n), '<strong>' + f(a) + ' × 10' + sup(n) + ' drops</strong>'])
    });
  }

  function filterQ(name) {
    var hole = U.randInt(10, 90), caught = Math.random() < 0.5;
    var sand = caught ? U.randInt(hole + 10, 400) : U.randInt(2, hole - 3);
    var sandMm = big(sand / 1000);
    var why = f(sandMm) + ' mm = ' + f(sand) + ' µm, which is ' + (caught ? 'bigger' : 'smaller') + ' than the ' + hole + ' µm holes, so it ' + (caught ? 'gets caught.' : 'goes through.');
    return new U.Q({
      prompt: 'The pool filter has holes ' + hole + ' µm wide. ' + name + ' finds a grain of grit ' + f(sandMm) + ' mm wide. What happens to it?',
      fields: [{ label: 'The grit…', kind: 'choice', options: ['Gets caught (bigger than a hole)', 'Goes through (smaller than a hole)'], answer: caught ? 0 : 1,
        mistakes: [{ test: function () { return true; }, msg: 'Put both sizes in the same unit first. 1 mm = 1000 µm.' }] }],
      success: why,
      hint: '<p>You can’t compare mm and µm until they’re the same unit. 1 mm = 1000 µm.</p>',
      solution: '<p>' + why + '</p>'
    });
  }

  function countQ(name) {
    var bug = U.pick([200, 250, 500]), times = U.randInt(6, 60), holeNm = bug * times;
    if (holeNm % 1000) { times = times + (1000 - holeNm % 1000) / bug; holeNm = bug * times; }
    var hole = holeNm / 1000;
    return new U.Q({
      prompt: 'A filter hole is ' + f(hole) + ' µm wide. A germ is ' + bug + ' nm long. How many germs lined up end to end match the width of one hole? (' + name + ' wants to know.)',
      fields: [{ label: 'Germs', kind: 'num', answer: times,
        mistakes: [{ value: big(hole / bug), msg: 'Get both sizes in the same unit before you divide. 1 µm = 1000 nm.' },
          { value: big(hole * 1000 * bug), msg: 'Divide the hole by the germ, don’t multiply.' }] }],
      success: f(hole) + ' µm = ' + f(holeNm) + ' nm, and ' + f(holeNm) + ' ÷ ' + bug + ' = ' + times + ' germs.',
      hint: '<p>Change the hole width to nanometres first (× 1000), then divide by the germ length.</p>',
      solution: U.steps([f(hole) + ' µm × 1000 = ' + f(holeNm) + ' nm', f(holeNm) + ' ÷ ' + bug + ' = <strong>' + times + ' germs</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [bigToBaseQ, smallQ, powerQ, Math.random() < 0.5 ? sciQ : dropsQ, filterQ, countQ][index](name);
  }
  U.BANK.l1 = make;
  U.sup = sup;
})();
