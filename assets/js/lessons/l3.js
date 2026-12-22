/*
 * Splash Pad (Lesson 3: composite 2D shapes with parts of circles, E2.3)
 * Key move: split the shape into rectangles and parts of circles. Area: add the pieces, take away holes.
 * Perimeter: only the outside edges; a half circle's curve is half of πd, a quarter is a quarter of 2πr.
 * Traps: a full circle instead of a half, counting the inside (dashed) line in a perimeter, π(R − r)² for a ring.
 */
(function () {
  'use strict';
  var U = window.U6, f = U.fmt, F = U.fig, PI = Math.PI, r1 = U.r1;

  function rsArea(name) {
    var L = U.randInt(6, 20), W = U.randInt(2, 7) * 2, r = W / 2, rect = L * W, half = PI * r * r / 2, A = rect + half;
    return new U.Q({
      prompt: name + ' is laying a splash pad shaped like a rectangle with a half circle on one end. Find its area. Round to one decimal place.',
      before: F.rectSemi(f(L) + ' m', f(W) + ' m'),
      fields: [{ label: 'Area', kind: 'num', tol: true, answer: r1(A), suffix: 'm²',
        mistakes: [{ value: r1(rect + 2 * half), msg: 'That adds a whole circle. The end is only half a circle: take πr² ÷ 2.' },
          { value: r1(rect + PI * W * W / 2), msg: 'The half circle’s diameter is ' + f(W) + ' m, so its radius is ' + f(r) + ' m.' },
          { value: rect, msg: 'Don’t forget the half circle on the end.' }] }],
      success: 'Rectangle ' + f(L) + ' × ' + f(W) + ' = ' + f(rect) + ' m², half circle π × ' + f(r) + '² ÷ 2 ≈ ' + f(r1(half)) + ' m². Total ≈ ' + f(r1(A)) + ' m².',
      hint: '<p>Split it: a rectangle plus half a circle. The half circle’s diameter is the ' + f(W) + ' m end, so r = ' + f(r) + ' m.</p>',
      solution: U.steps(['Rectangle: ' + f(L) + ' × ' + f(W) + ' = ' + f(rect) + ' m²', 'Half circle: π × ' + f(r) + ' × ' + f(r) + ' ÷ 2 ≈ ' + f(r1(half)) + ' m²',
        'Total ≈ <strong>' + f(r1(A)) + ' m²</strong>'])
    });
  }

  function rsPerim(name) {
    var L = U.randInt(6, 20), W = U.randInt(2, 7) * 2, curve = PI * W / 2, P = 2 * L + W + curve;
    return new U.Q({
      prompt: name + ' puts a rubber edge all the way around the outside of this splash pad. How long is the edge? Round to one decimal place.',
      before: F.rectSemi(f(L) + ' m', f(W) + ' m'),
      fields: [{ label: 'Edge', kind: 'num', tol: true, answer: r1(P), suffix: 'm',
        mistakes: [{ value: r1(P + W), msg: 'The dashed line is inside the shape. Only count the outside edges.' },
          { value: r1(2 * L + W + PI * W), msg: 'The end is only half a circle, so its curve is half of πd.' },
          { value: r1(2 * L + 2 * W), msg: 'The right end is curved, not straight. Use half of πd for it.' }] }],
      success: 'Straight edges ' + f(L) + ' + ' + f(L) + ' + ' + f(W) + ' = ' + f(2 * L + W) + ' m, curve π × ' + f(W) + ' ÷ 2 ≈ ' + f(r1(curve)) + ' m. Total ≈ ' + f(r1(P)) + ' m.',
      hint: '<p>Go around the outside: three straight sides and half a circle. The dashed line is inside, so leave it out.</p>',
      solution: U.steps(['Straight sides: ' + f(L) + ' + ' + f(L) + ' + ' + f(W) + ' = ' + f(2 * L + W) + ' m', 'Half circle curve: π × ' + f(W) + ' ÷ 2 ≈ ' + f(r1(curve)) + ' m',
        'Total ≈ <strong>' + f(r1(P)) + ' m</strong>'])
    });
  }

  function stadiumQ(name) {
    var L = U.randInt(10, 40), D = U.randInt(4, 15) * 2, p = U.randInt(2, Math.min(8, D / 2)), R = D / 2;
    var rect = L * D, ends = PI * R * R, pond = PI * (p / 2) * (p / 2), A = rect + ends - pond;
    return new U.Q({
      prompt: 'Kaya’s race field is a rectangle with a half circle on each end. All of it is grass except a round pond ' + f(p) + ' m across. ' + name + ' needs the area of the grass. Round to one decimal place.',
      before: F.stadium(f(L) + ' m', f(D) + ' m'),
      fields: [{ label: 'Grass', kind: 'num', tol: true, answer: r1(A), suffix: 'm²',
        mistakes: [{ value: r1(rect + ends), msg: 'That’s the whole field. Take away the pond.' },
          { value: r1(rect + ends / 2 - pond), msg: 'Two half circles make one whole circle: π × ' + f(R) + '².' },
          { value: r1(rect + ends - PI * p * p), msg: 'The pond is ' + f(p) + ' m across, so its radius is ' + f(p / 2) + ' m.' },
          { value: r1(rect + PI * D * D - pond), msg: 'The half circles have a radius of ' + f(R) + ' m (half of ' + f(D) + ').' }] }],
      success: f(rect) + ' + ' + f(r1(ends)) + ' − ' + f(r1(pond)) + ' ≈ ' + f(r1(A)) + ' m².',
      hint: '<p>The two half circles make one whole circle with radius ' + f(R) + ' m. Add it to the rectangle, then take away the pond.</p>',
      solution: U.steps(['Rectangle: ' + f(L) + ' × ' + f(D) + ' = ' + f(rect) + ' m²', 'Two half circles = one circle: π × ' + f(R) + '² ≈ ' + f(r1(ends)) + ' m²',
        'Pond: π × ' + f(p / 2) + '² ≈ ' + f(r1(pond)) + ' m²', 'Grass: ' + f(rect) + ' + ' + f(r1(ends)) + ' − ' + f(r1(pond)) + ' ≈ <strong>' + f(r1(A)) + ' m²</strong>'])
    });
  }

  function holeQ(name) {
    var S = U.randInt(4, 12), r = U.randInt(5, Math.floor(S * 10 / 2) - 5) / 10, A = S * S - PI * r * r;
    return new U.Q({
      prompt: name + ' tiles a square deck with a round hot tub in the middle. How much deck gets tiles? Round to one decimal place.',
      before: F.squareHole(f(S) + ' m', f(r) + ' m'),
      fields: [{ label: 'Tiled area', kind: 'num', tol: true, answer: r1(A), suffix: 'm²',
        mistakes: [{ value: r1(S * S + PI * r * r), msg: 'The hot tub is a hole: take its area away, don’t add it.' },
          { value: r1(S * S - 2 * PI * r), msg: 'For the hole you need its area (πr²), not its circumference.' },
          { value: S * S, msg: 'Take away the round hole.' }] }],
      success: f(S) + ' × ' + f(S) + ' − π × ' + f(r) + '² ≈ ' + f(r1(A)) + ' m².',
      hint: '<p>Find the whole square, then take away the circle.</p>',
      solution: U.steps(['Square: ' + f(S) + ' × ' + f(S) + ' = ' + f(S * S) + ' m²', 'Hole: π × ' + f(r) + '² ≈ ' + f(r1(PI * r * r)) + ' m²',
        'Tiles: ≈ <strong>' + f(r1(A)) + ' m²</strong>'])
    });
  }

  function quarterQ(name) {
    var r = U.randInt(3, 20), curve = 2 * PI * r / 4;
    if (Math.random() < 0.5) {
      var P = 2 * r + curve;
      return new U.Q({
        prompt: 'A flower garden is a quarter circle. ' + name + ' puts a fence all the way around it. How long is the fence? Round to one decimal place.',
        before: F.quarter(f(r) + ' m'),
        fields: [{ label: 'Fence', kind: 'num', tol: true, answer: r1(P), suffix: 'm',
          mistakes: [{ value: r1(curve), msg: 'That’s just the curved part. Add the two straight sides too.' },
            { value: r1(2 * r + 2 * PI * r), msg: 'It’s only a quarter of a circle, so the curve is 2πr ÷ 4.' },
            { value: r1(2 * r + PI * r * r / 4), msg: 'A fence goes around: use the circumference (2πr ÷ 4), not the area.' }] }],
        success: 'Curve 2π × ' + f(r) + ' ÷ 4 ≈ ' + f(r1(curve)) + ' m, plus ' + f(r) + ' + ' + f(r) + ' = ' + f(r1(P)) + ' m.',
        hint: '<p>Two straight sides (each one is a radius) plus a quarter of the circumference.</p>',
        solution: U.steps(['Curved part: 2 × π × ' + f(r) + ' ÷ 4 ≈ ' + f(r1(curve)) + ' m', 'Straight parts: ' + f(r) + ' + ' + f(r) + ' = ' + f(2 * r) + ' m',
          'Fence ≈ <strong>' + f(r1(P)) + ' m</strong>'])
      });
    }
    var A = PI * r * r / 4;
    return new U.Q({
      prompt: 'A flower garden is a quarter circle. ' + name + ' needs its area to buy soil. Round to one decimal place.',
      before: F.quarter(f(r) + ' m'),
      fields: [{ label: 'Area', kind: 'num', tol: true, answer: r1(A), suffix: 'm²',
        mistakes: [{ value: r1(PI * r * r), msg: 'That’s a whole circle. A quarter circle is πr² ÷ 4.' },
          { value: r1(PI * r * r / 2), msg: 'That’s half a circle. Divide by 4 for a quarter.' }] }],
      success: 'π × ' + f(r) + '² ÷ 4 ≈ ' + f(r1(A)) + ' m².',
      hint: '<p>Find the area of the whole circle, then take a quarter of it.</p>',
      solution: U.steps(['Whole circle: π × ' + f(r) + '² ≈ ' + f(r1(PI * r * r)) + ' m²', '÷ 4 ≈ <strong>' + f(r1(A)) + ' m²</strong>'])
    });
  }

  function ringQ(name) {
    var r = U.randInt(3, 12), w = U.randInt(1, 4), R = r + w, A = PI * (R * R - r * r);
    return new U.Q({
      prompt: name + ' builds a deck around a round pool. The pool has a radius of ' + f(r) + ' m and the deck is ' + f(w) + ' m wide all the way around. Find the area of the deck. Round to one decimal place.',
      before: F.ring(f(R) + ' m', f(r) + ' m'),
      fields: [{ label: 'Deck', kind: 'num', tol: true, answer: r1(A), suffix: 'm²',
        mistakes: [{ value: r1(PI * w * w), msg: 'You can’t square the width of the ring. Find the big circle’s area, then take away the pool.' },
          { value: r1(PI * R * R), msg: 'That’s the deck and the pool together. Take away the pool.' },
          { value: r1(2 * PI * R - 2 * PI * r), msg: 'For a deck you need areas (πr²), not circumferences.' }] }],
      success: 'Big circle π × ' + f(R) + '² minus the pool π × ' + f(r) + '²: ≈ ' + f(r1(A)) + ' m².',
      hint: '<p>The outside edge is ' + f(r) + ' + ' + f(w) + ' = ' + f(R) + ' m from the centre. Find the big circle, then take away the pool.</p>',
      solution: U.steps(['Big radius: ' + f(r) + ' + ' + f(w) + ' = ' + f(R) + ' m', 'Big circle: π × ' + f(R) + '² ≈ ' + f(r1(PI * R * R)) + ' m²',
        'Pool: π × ' + f(r) + '² ≈ ' + f(r1(PI * r * r)) + ' m²', 'Deck ≈ <strong>' + f(r1(A)) + ' m²</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [rsArea, rsPerim, stadiumQ, holeQ, quarterQ, ringQ][index](name);
  }
  U.BANK.l3 = make;
})();
