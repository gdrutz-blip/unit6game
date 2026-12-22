/*
 * Lazy River Loop (Lesson 2: circumference and area of a circle, E2.3)
 * Key move: d = 2r. Around the edge: C = πd = 2πr. Inside: A = πr² (halve the diameter first).
 * Traps: using the diameter as the radius, mixing up 2πr and πr², rounding π too early.
 * Calculators are allowed. Answers to one decimal place; a small rounding difference is accepted.
 */
(function () {
  'use strict';
  var U = window.U6, f = U.fmt, F = U.fig, PI = Math.PI, r1 = U.r1;

  function size() { return U.pick([U.randInt(2, 15), U.randInt(15, 60) / 2]); }

  function circFromD(name) {
    var d = size() * 2, C = PI * d;
    return new U.Q({
      prompt: name + ' walks once around the round wave pool. It is ' + f(d) + ' m across. How far is that? Round to one decimal place.',
      before: F.circle({ d: f(d) + ' m' }),
      fields: [{ label: 'Circumference', kind: 'num', tol: true, answer: r1(C), suffix: 'm',
        mistakes: [{ value: r1(2 * PI * d), msg: 'That’s 2π × the diameter. Use C = πd, or C = 2πr with r = ' + f(d / 2) + '.' },
          { value: r1(PI * d * d / 4), msg: 'That’s the area (πr²). Around the edge is the circumference: C = πd.' },
          { value: r1(PI * d * d), msg: 'That’s π × d², an area with the diameter. Around the edge: C = πd.' }] }],
      success: 'C = πd = π × ' + f(d) + ' ≈ ' + f(r1(C)) + ' m.',
      hint: '<p>Around the edge means circumference. You have the diameter, so use C = πd.</p>',
      solution: U.steps(['C = πd', 'C = π × ' + f(d), 'C ≈ <strong>' + f(r1(C)) + ' m</strong>'])
    });
  }

  function circFromR(name) {
    var r = size(), C = 2 * PI * r;
    return new U.Q({
      prompt: 'A round island in the lazy river has a radius of ' + f(r) + ' m. ' + name + ' puts a rope all the way around its edge. How long is the rope? Round to one decimal place.',
      before: F.circle({ r: f(r) + ' m' }),
      fields: [{ label: 'Rope', kind: 'num', tol: true, answer: r1(C), suffix: 'm',
        mistakes: [{ value: r1(PI * r), msg: 'πr is only half way around. Use C = 2πr (or double the radius to get d, then πd).' },
          { value: r1(PI * r * r), msg: 'That’s the area inside (πr²). The rope goes around the edge: C = 2πr.' }] }],
      success: 'C = 2πr = 2 × π × ' + f(r) + ' ≈ ' + f(r1(C)) + ' m.',
      hint: '<p>A rope around the edge is the circumference. With the radius, use C = 2πr.</p>',
      solution: U.steps(['C = 2πr', 'C = 2 × π × ' + f(r), 'C ≈ <strong>' + f(r1(C)) + ' m</strong>'])
    });
  }

  function areaFromR(name) {
    var r = size(), A = PI * r * r;
    return new U.Q({
      prompt: name + ' covers a round kiddie pool with a tarp. The pool has a radius of ' + f(r) + ' m. What area does the tarp cover? Round to one decimal place.',
      before: F.circle({ r: f(r) + ' m' }),
      fields: [{ label: 'Area', kind: 'num', tol: true, answer: r1(A), suffix: 'm²',
        mistakes: [{ value: r1(2 * PI * r), msg: 'That’s the circumference (2πr), the distance around. Covering means area: A = πr².' },
          { value: r1(PI * 2 * r), msg: 'Square the radius: r² means r × r, not 2 × r.' },
          { value: r1(Math.pow(PI * r, 2)), msg: 'Only the radius gets squared: π × r × r.' }] }],
      success: 'A = πr² = π × ' + f(r) + '² ≈ ' + f(r1(A)) + ' m².',
      hint: '<p>Covering the inside is area: A = πr². Square the radius first, then multiply by π.</p>',
      solution: U.steps(['A = πr²', 'A = π × ' + f(r) + ' × ' + f(r), 'A ≈ <strong>' + f(r1(A)) + ' m²</strong>'])
    });
  }

  function areaFromD(name) {
    var r = size(), d = 2 * r, A = PI * r * r;
    return new U.Q({
      prompt: 'The splash zone is a circle ' + f(d) + ' m across. ' + name + ' needs its area to order the rubber floor. Round to one decimal place.',
      before: F.circle({ d: f(d) + ' m' }),
      fields: [{ label: 'Area', kind: 'num', tol: true, answer: r1(A), suffix: 'm²',
        mistakes: [{ value: r1(PI * d * d), msg: f(d) + ' m is the diameter. Halve it to get the radius (' + f(r) + ' m) before you square it.' },
          { value: r1(PI * d), msg: 'That’s the circumference (πd). The floor covers the inside: A = πr².' }] }],
      success: 'r = ' + f(d) + ' ÷ 2 = ' + f(r) + ' m, so A = π × ' + f(r) + '² ≈ ' + f(r1(A)) + ' m².',
      hint: '<p>A = πr² needs the radius. The distance across is the diameter, so halve it first.</p>',
      solution: U.steps(['r = d ÷ 2 = ' + f(d) + ' ÷ 2 = ' + f(r) + ' m', 'A = π × ' + f(r) + ' × ' + f(r), 'A ≈ <strong>' + f(r1(A)) + ' m²</strong>'])
    });
  }

  function backQ(name) {
    var r = U.randInt(3, 25), C = r1(2 * PI * r), rr = C / (2 * PI);
    if (Math.random() < 0.5) {
      return new U.Q({
        prompt: name + ' walks around a round pond and counts ' + f(C) + ' m. What is the radius of the pond? Round to one decimal place.',
        fields: [{ label: 'Radius', kind: 'num', tol: true, answer: r1(rr), suffix: 'm',
          mistakes: [{ value: r1(C / PI), msg: 'C ÷ π gives the diameter. Halve it to get the radius.' },
            { value: r1(C / 2), msg: 'Divide by 2π, not just by 2.' }] }],
        success: 'C = 2πr, so r = C ÷ (2π) = ' + f(C) + ' ÷ (2π) ≈ ' + f(r1(rr)) + ' m.',
        hint: '<p>Work backwards: C = 2πr, so r = C ÷ 2π. (Or C ÷ π gives d, then halve it.)</p>',
        solution: U.steps(['C = 2πr, so ' + f(C) + ' = 2 × π × r', 'r = ' + f(C) + ' ÷ (2 × π)', 'r ≈ <strong>' + f(r1(rr)) + ' m</strong>'])
      });
    }
    var A = PI * rr * rr;
    return new U.Q({
      prompt: 'A round pond has a circumference of ' + f(C) + ' m. ' + name + ' wants its area. Round to one decimal place.',
      fields: [{ label: 'Area', kind: 'num', tol: true, answer: r1(A), suffix: 'm²',
        mistakes: [{ value: r1(PI * Math.pow(C / PI, 2)), msg: 'C ÷ π gives the diameter. Halve it to get the radius before you square it.' },
          { value: r1(PI * C * C), msg: 'Find the radius first: r = C ÷ (2π). Then A = πr².' }] }],
      success: 'r = ' + f(C) + ' ÷ (2π) ≈ ' + f(r1(rr)) + ' m, so A = πr² ≈ ' + f(r1(A)) + ' m².',
      hint: '<p>Two steps. Get the radius from the circumference (r = C ÷ 2π), then use A = πr². Keep the full radius in your calculator.</p>',
      solution: U.steps(['r = C ÷ (2π) = ' + f(C) + ' ÷ (2 × π) ≈ ' + f(r1(rr)) + ' m', 'A = π × r × r', 'A ≈ <strong>' + f(r1(A)) + ' m²</strong>'])
    });
  }

  function wheelQ(name) {
    var d = U.pick([40, 45, 50, 56, 60, 64, 70, 75]), km = U.pick([1, 1.5, 2, 2.5, 3, 4]);
    var turn = PI * d, cm = km * 100000, turns = cm / turn, full = Math.floor(turns);
    return new U.Q({
      prompt: 'A wheel on ' + name + '’s supply cart is ' + d + ' cm across. How many full turns does it make on a path ' + f(km) + ' km long?',
      fields: [{ label: 'Full turns', kind: 'num', answer: full,
        mistakes: [{ value: full + 1, msg: 'Only full turns count. The last turn isn’t finished, so round down.' },
          { value: Math.floor(km * 1000 / turn), msg: 'Get the units to match: the wheel is in cm, so change ' + f(km) + ' km to cm (1 km = 100 000 cm).' },
          { value: Math.floor(cm / (2 * turn)), msg: 'One turn rolls one circumference: π × ' + d + ' cm, not 2π × ' + d + '.' },
          { value: Math.floor(cm / d), msg: 'One turn rolls the circumference (π × ' + d + '), not just the diameter.' }] }],
      success: 'One turn = π × ' + d + ' ≈ ' + f(r1(turn)) + ' cm. ' + f(km) + ' km = ' + f(cm) + ' cm. ' + f(cm) + ' ÷ ' + f(r1(turn)) + ' ≈ ' + f(r1(turns)) + ', so ' + full + ' full turns.',
      hint: '<p>One turn rolls one circumference (C = πd). Change the path to cm too, then divide. Only full turns count.</p>',
      solution: U.steps(['One turn: C = π × ' + d + ' ≈ ' + f(r1(turn)) + ' cm', f(km) + ' km = ' + f(cm) + ' cm',
        f(cm) + ' ÷ ' + f(r1(turn)) + ' ≈ ' + f(r1(turns)), '<strong>' + full + ' full turns</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [circFromD, circFromR, areaFromR, areaFromD, backQ, wheelQ][index](name);
  }
  U.BANK.l2 = make;
})();
