/*
 * Slide Wrap (Lesson 5: surface area of prisms and cylinders, E2.3)
 * Key move: add the areas of every face you'd paint or wrap. Box: 2(lw + lh + wh). Cylinder: 2πr² + 2πrh.
 * Read the story: an open top or no bottom means a face comes off.
 * Traps: counting a face that isn't there, one circle instead of two, forgetting the triangle ends are b × h ÷ 2.
 */
(function () {
  'use strict';
  var U = window.U6, f = U.fmt, F = U.fig, PI = Math.PI, r1 = U.r1, c = U.clean;

  function dims() { return [U.randInt(2, 9), U.randInt(2, 7), U.randInt(1, 6)]; }

  function closedBox(name) {
    var d = dims(), l = d[0], w = d[1], h = d[2], SA = 2 * (l * w + l * h + w * h);
    return new U.Q({
      prompt: name + ' wraps a closed storage box for the snack bar: ' + l + ' m long, ' + w + ' m wide and ' + h + ' m high. How much wrap covers the outside?',
      before: F.box({ l: l + ' m', w: w + ' m', h: h + ' m' }),
      fields: [{ label: 'Surface area', kind: 'num', answer: SA, suffix: 'm²',
        mistakes: [{ value: l * w + l * h + w * h, msg: 'Each face has a matching face on the other side. Double it: 2(lw + lh + wh).' },
          { value: l * w * h, msg: 'That’s the volume. Wrapping the outside is surface area: add the faces.' },
          { value: l * w + 2 * l * h + 2 * w * h, msg: 'This box is closed, so it has a top too.' }] }],
      success: '2(' + l + '×' + w + ' + ' + l + '×' + h + ' + ' + w + '×' + h + ') = 2(' + (l * w) + ' + ' + (l * h) + ' + ' + (w * h) + ') = ' + SA + ' m².',
      hint: '<p>A box has 6 faces in 3 matching pairs: top and bottom, front and back, two ends.</p>',
      solution: U.steps(['Top and bottom: 2 × ' + l + ' × ' + w + ' = ' + (2 * l * w) + ' m²', 'Front and back: 2 × ' + l + ' × ' + h + ' = ' + (2 * l * h) + ' m²',
        'Ends: 2 × ' + w + ' × ' + h + ' = ' + (2 * w * h) + ' m²', 'Total = <strong>' + SA + ' m²</strong>'])
    });
  }

  function openBox(name) {
    var d = dims(), l = d[0] + 3, w = d[1] + 1, h = U.randInt(1, 3), SA = l * w + 2 * l * h + 2 * w * h;
    return new U.Q({
      prompt: name + ' tiles the inside of a box-shaped pool with no lid: the floor and the four walls. It is ' + l + ' m long, ' + w + ' m wide and ' + h + ' m deep. How many square metres of tile?',
      before: F.box({ l: l + ' m', w: w + ' m', h: h + ' m', open: true }),
      fields: [{ label: 'Tile', kind: 'num', answer: SA, suffix: 'm²',
        mistakes: [{ value: 2 * (l * w + l * h + w * h), msg: 'A pool has no top. Leave the top face out.' },
          { value: 2 * l * h + 2 * w * h, msg: 'Don’t forget the floor.' },
          { value: l * w + l * h + w * h, msg: 'There are two long walls and two short walls.' }] }],
      success: 'Floor ' + (l * w) + ' + long walls ' + (2 * l * h) + ' + short walls ' + (2 * w * h) + ' = ' + SA + ' m².',
      hint: '<p>List the faces that get tiles: the floor and four walls. No top.</p>',
      solution: U.steps(['Floor: ' + l + ' × ' + w + ' = ' + (l * w) + ' m²', 'Long walls: 2 × ' + l + ' × ' + h + ' = ' + (2 * l * h) + ' m²',
        'Short walls: 2 × ' + w + ' × ' + h + ' = ' + (2 * w * h) + ' m²', 'Total = <strong>' + SA + ' m²</strong>'])
    });
  }

  function closedCyl(name) {
    var r = U.randInt(5, 25) / 10, h = U.randInt(10, 40) / 10, ends = 2 * PI * r * r, side = 2 * PI * r * h, SA = ends + side;
    return new U.Q({
      prompt: name + ' paints a closed cylinder tank, top and bottom included. Its radius is ' + f(r) + ' m and it is ' + f(h) + ' m tall. Find the surface area. Round to one decimal place.',
      before: F.cyl({ r: f(r) + ' m', h: f(h) + ' m' }),
      fields: [{ label: 'Surface area', kind: 'num', tol: true, answer: r1(SA), suffix: 'm²',
        mistakes: [{ value: r1(PI * r * r + side), msg: 'A closed cylinder has two circles: the top and the bottom.' },
          { value: r1(side), msg: 'That’s just the curved side. Add the top and the bottom circles.' },
          { value: r1(PI * r * r * h), msg: 'That’s the volume. Painting is surface area.' },
          { value: r1(ends + PI * r * h), msg: 'The curved side unrolls to a rectangle: the circumference (2πr) × the height.' }] }],
      success: 'Two circles 2 × π × ' + f(r) + '² ≈ ' + f(r1(ends)) + ' m², side 2π × ' + f(r) + ' × ' + f(h) + ' ≈ ' + f(r1(side)) + ' m². Total ≈ ' + f(r1(SA)) + ' m².',
      hint: '<p>Two circles (πr² each) plus the curved side. The side unrolls into a rectangle: circumference × height.</p>',
      solution: U.steps(['Two circles: 2 × π × ' + f(r) + '² ≈ ' + f(r1(ends)) + ' m²', 'Curved side: 2 × π × ' + f(r) + ' × ' + f(h) + ' ≈ ' + f(r1(side)) + ' m²',
        'Total ≈ <strong>' + f(r1(SA)) + ' m²</strong>'])
    });
  }

  function openCyl(name) {
    var r = U.randInt(3, 12) / 10, h = U.randInt(4, 15) / 10, base = PI * r * r, side = 2 * PI * r * h, SA = base + side;
    return new U.Q({
      prompt: name + ' paints the outside of a round planter with no lid: the curved side and the bottom. Its radius is ' + f(r) + ' m and it is ' + f(h) + ' m tall. Find the area painted. Round to one decimal place.',
      before: F.cyl({ r: f(r) + ' m', h: f(h) + ' m', open: true }),
      fields: [{ label: 'Area', kind: 'num', tol: 0.1001, answer: r1(SA), suffix: 'm²',
        mistakes: [{ value: r1(2 * base + side), msg: 'No lid, so only one circle: the bottom.' },
          { value: r1(side), msg: 'Don’t forget the bottom.' }] }],
      success: 'Bottom π × ' + f(r) + '² ≈ ' + f(r1(base)) + ' m², side 2π × ' + f(r) + ' × ' + f(h) + ' ≈ ' + f(r1(side)) + ' m². Total ≈ ' + f(r1(SA)) + ' m².',
      hint: '<p>Which faces get paint? The curved side and one circle (the bottom). No lid.</p>',
      solution: U.steps(['Bottom: π × ' + f(r) + '² ≈ ' + f(r1(base)) + ' m²', 'Side: 2 × π × ' + f(r) + ' × ' + f(h) + ' ≈ ' + f(r1(side)) + ' m²',
        'Total ≈ <strong>' + f(r1(SA)) + ' m²</strong>'])
    });
  }

  var TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]];
  function triSA(name) {
    var t = U.pick(TRIPLES), k = U.pick([0.1, 0.2, 0.5]), a = c(t[0] * k), b = c(t[1] * k), h = c(t[2] * k), l = U.randInt(2, 8);
    var ends = c(a * b), rects = c((a + b + h) * l), SA = c(ends + rects);
    return new U.Q({
      prompt: 'A ramp at the slide is a triangular prism. Each end is a right triangle with sides ' + f(a) + ' m, ' + f(b) + ' m and ' + f(h) + ' m. The ramp is ' + l + ' m long. ' + name + ' covers every face with rubber. How much rubber?',
      before: F.triPrism({ a: f(a) + ' m', b: f(b) + ' m', c: f(h) + ' m', l: l + ' m' }),
      fields: [{ label: 'Surface area', kind: 'num', tol: 0.0051, answer: SA, suffix: 'm²',
        mistakes: [{ value: c(2 * a * b + rects), msg: 'Each triangle end is b × h ÷ 2. Two of them make a × b, not 2 × a × b.' },
          { value: c(ends / 2 + rects), msg: 'There are two triangle ends.' },
          { value: c(ends + (a + b) * l), msg: 'There are three rectangles: one for each side of the triangle, the slanted one too.' },
          { value: c(a * b / 2 * l), msg: 'That’s the volume. Covering the faces is surface area.' }] }],
      success: 'Ends 2 × ' + f(a) + ' × ' + f(b) + ' ÷ 2 = ' + f(ends) + ' m². Rectangles (' + f(a) + ' + ' + f(b) + ' + ' + f(h) + ') × ' + l + ' = ' + f(rects) + ' m². Total ' + f(SA) + ' m².',
      hint: '<p>Five faces: two triangle ends (b × h ÷ 2 each) and three rectangles, one for each side of the triangle (side × ' + l + ').</p>',
      solution: U.steps(['Two triangles: 2 × (' + f(a) + ' × ' + f(b) + ' ÷ 2) = ' + f(ends) + ' m²', 'Three rectangles: (' + f(a) + ' + ' + f(b) + ' + ' + f(h) + ') × ' + l + ' = ' + f(rects) + ' m²',
        'Total = <strong>' + f(SA) + ' m²</strong>'])
    });
  }

  function paintQ(name) {
    var n = U.randInt(3, 8), r = U.randInt(3, 8) / 10, h = U.randInt(5, 12) / 10, cover = U.pick([4, 5, 6, 8, 10]);
    var one = PI * r * r + 2 * PI * r * h, total = n * one, litres = total / cover, cans = Math.ceil(litres - 1e-9);
    return new U.Q({
      prompt: name + ' paints the outside of ' + n + ' round planters with no lids: the curved side and the bottom. Each has a radius of ' + f(r) + ' m and a height of ' + f(h) + ' m. One litre of paint covers ' + cover + ' m². Paint comes in 1 L cans. How many cans should ' + name + ' buy?',
      before: F.cyl({ r: f(r) + ' m', h: f(h) + ' m', open: true }),
      fields: [{ label: 'Cans', kind: 'num', answer: cans,
        mistakes: [{ test: function (v) { return Math.abs(v - litres) < 0.2 && v !== cans; }, msg: 'You can’t buy part of a can. Round up to a whole can.' },
          { value: Math.ceil(n * (2 * PI * r * r + 2 * PI * r * h) / cover - 1e-9), msg: 'No lids: each planter has only one circle, the bottom.' },
          { value: Math.ceil(one / cover - 1e-9), msg: 'That’s enough for one planter. There are ' + n + '.' },
          { value: cans - 1, msg: 'Round up, not down, or the paint runs out.' }] }],
      success: 'One planter ≈ ' + f(r1(one)) + ' m². ' + n + ' planters ≈ ' + f(r1(total)) + ' m². ÷ ' + cover + ' ≈ ' + f(r1(litres)) + ' L, so buy ' + cans + ' cans.',
      hint: '<p>Find one planter’s painted area (bottom + side), times ' + n + ', then divide by ' + cover + ' m² per litre. Round up.</p>',
      solution: U.steps(['One planter: π × ' + f(r) + '² + 2 × π × ' + f(r) + ' × ' + f(h) + ' ≈ ' + f(r1(one)) + ' m²', n + ' planters ≈ ' + f(r1(total)) + ' m²',
        f(r1(total)) + ' ÷ ' + cover + ' ≈ ' + f(r1(litres)) + ' L', 'Round up: <strong>' + cans + ' cans</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [closedBox, openBox, closedCyl, openCyl, triSA, paintQ][index](name);
  }
  U.BANK.l5 = make;
})();
