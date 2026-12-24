/*
 * Tower Builder (Lesson 6: composite 3D objects, E2.3)
 * Key move: volume: add the solids (take away a hole). Surface area: add the faces you can see from outside,
 * and leave out where two solids touch.
 * Traps: adding two full surface areas (the touching faces get counted), adding a hole instead of taking it away.
 */
(function () {
  'use strict';
  var U = window.U6, f = U.fmt, F = U.fig, PI = Math.PI, r1 = U.r1, c = U.clean;

  function boxCylVol(name) {
    var l = U.randInt(4, 10), w = U.randInt(3, 8), h = U.randInt(1, 4), r = U.randInt(5, Math.min(l, w) * 5) / 10, ch = U.randInt(10, 40) / 10;
    var bv = l * w * h, cv = PI * r * r * ch, V = bv + cv;
    return new U.Q({
      prompt: name + ' builds a water tower: a cylinder tank standing on a box-shaped base. Find the total volume. Round to one decimal place.',
      before: F.boxCyl({ l: l + ' m', w: w + ' m', h: h + ' m', r: f(r) + ' m', ch: f(ch) + ' m' }),
      fields: [{ label: 'Volume', kind: 'num', tol: true, answer: r1(V), suffix: 'm³',
        mistakes: [{ value: r1(bv), msg: 'Add the cylinder’s volume too.' }, { value: r1(cv), msg: 'Add the box’s volume too.' },
          { value: r1(bv + PI * 4 * r * r * ch), msg: 'Use the radius of the cylinder (' + f(r) + ' m).' }] }],
      success: 'Box ' + l + ' × ' + w + ' × ' + h + ' = ' + bv + ' m³, cylinder π × ' + f(r) + '² × ' + f(ch) + ' ≈ ' + f(r1(cv)) + ' m³. Total ≈ ' + f(r1(V)) + ' m³.',
      hint: '<p>Find each solid’s volume, then add them.</p>',
      solution: U.steps(['Box: ' + l + ' × ' + w + ' × ' + h + ' = ' + bv + ' m³', 'Cylinder: π × ' + f(r) + '² × ' + f(ch) + ' ≈ ' + f(r1(cv)) + ' m³',
        'Total ≈ <strong>' + f(r1(V)) + ' m³</strong>'])
    });
  }

  function holeVol(name) {
    var l = U.randInt(3, 9), w = U.randInt(3, 8), h = U.randInt(1, 5), r = U.randInt(3, Math.min(l, w) * 3) / 10;
    var bv = l * w * h, hv = PI * r * r * h, V = bv - hv;
    return new U.Q({
      prompt: 'A concrete block holds up the big slide. It is a box with a round hole going straight down through it for the pole. ' + name + ' needs the volume of concrete. Round to one decimal place.',
      before: F.boxHole({ l: l + ' m', w: w + ' m', h: h + ' m', r: f(r) + ' m' }),
      fields: [{ label: 'Concrete', kind: 'num', tol: true, answer: r1(V), suffix: 'm³',
        mistakes: [{ value: r1(bv + hv), msg: 'The hole has no concrete in it. Take it away, don’t add it.' },
          { value: bv, msg: 'Take away the round hole.' },
          { value: r1(bv - PI * r * r), msg: 'The hole is a cylinder: π × r² × the height of the block.' }] }],
      success: f(bv) + ' − π × ' + f(r) + '² × ' + h + ' ≈ ' + f(r1(V)) + ' m³.',
      hint: '<p>The hole is a cylinder as tall as the block. Find the box’s volume, then take away the cylinder.</p>',
      solution: U.steps(['Box: ' + l + ' × ' + w + ' × ' + h + ' = ' + bv + ' m³', 'Hole: π × ' + f(r) + '² × ' + h + ' ≈ ' + f(r1(hv)) + ' m³',
        'Concrete ≈ <strong>' + f(r1(V)) + ' m³</strong>'])
    });
  }

  function boxCylSA(name) {
    var l = U.randInt(4, 10), w = U.randInt(3, 8), h = U.randInt(1, 4), r = U.randInt(5, Math.min(l, w) * 5) / 10, ch = U.randInt(10, 40) / 10;
    var box = 2 * (l * w + l * h + w * h), side = 2 * PI * r * ch, SA = box + side, full = box + 2 * PI * r * r + side;
    return new U.Q({
      prompt: name + ' paints the whole outside of the water tower, the bottom too. The cylinder tank stands on the box. Find the area painted. Round to one decimal place.',
      before: F.boxCyl({ l: l + ' m', w: w + ' m', h: h + ' m', r: f(r) + ' m', ch: f(ch) + ' m' }),
      fields: [{ label: 'Area painted', kind: 'num', tol: true, answer: r1(SA), suffix: 'm²',
        mistakes: [{ value: r1(full), msg: 'Where the tank sits on the box, two circles touch and can’t be painted. The tank’s top circle fills the gap it leaves on the box.' },
          { value: r1(full - PI * r * r), msg: 'Close. The tank’s bottom circle touches the box, and it also covers a circle of the box top. Take away both, then add the tank’s top: box + curved side.' },
          { value: r1(box - PI * r * r + side), msg: 'The tank’s top circle gets painted too, so add it back.' }] }],
      success: 'Box ' + box + ' m² + tank side 2π × ' + f(r) + ' × ' + f(ch) + ' ≈ ' + f(r1(side)) + ' m². The tank’s top replaces the circle it covers. Total ≈ ' + f(r1(SA)) + ' m².',
      hint: '<p>Start with the whole box. The tank covers a circle on the box top, but the tank’s own top is the same size circle. So add just the tank’s curved side.</p>',
      solution: U.steps(['Box: 2(' + (l * w) + ' + ' + (l * h) + ' + ' + (w * h) + ') = ' + box + ' m²', 'Tank: covered circle out, top circle in, so only the curved side: 2 × π × ' + f(r) + ' × ' + f(ch) + ' ≈ ' + f(r1(side)) + ' m²',
        'Total ≈ <strong>' + f(r1(SA)) + ' m²</strong>'])
    });
  }

  var ROOF = [[1.5, 2, 2.5], [2, 1.5, 2.5], [1.2, 0.5, 1.3], [2.4, 1, 2.6], [1.5, 0.8, 1.7], [2, 2.1, 2.9]];
  // Four cubes glued face to face, sitting on the ground (bottom not painted).
  var SHAPES = [
    { name: 'a flat 2 by 2 square', joins: 4, ground: 4 },
    { name: 'a row of 4 lying flat', joins: 3, ground: 4 },
    { name: 'an L shape lying flat', joins: 3, ground: 4 },
    { name: 'a tower 4 cubes tall', joins: 3, ground: 1 },
    { name: 'a block 2 long and 2 tall', joins: 4, ground: 2 },
    { name: 'a row of 3 with one more cube on top of an end cube', joins: 3, ground: 3 }
  ];
  function cubesQ(name) {
    var sh = U.pick(SHAPES), s = U.pick([1, 2, 3]), face = s * s;
    var faces = 24 - 2 * sh.joins - sh.ground, ans = faces * face;
    return new U.Q({
      prompt: name + ' glues four cubes, each ' + s + ' m on a side, face to face to make ' + sh.name + '. It sits on the ground, so the bottom is not painted. How many m² of paint does it need?',
      fields: [{ label: 'Paint', kind: 'num', answer: ans, suffix: 'm²',
        mistakes: [{ value: 24 * face, msg: 'That counts every face of all four cubes. The faces glued together are hidden.' },
          { value: (24 - sh.ground) * face, msg: 'You left out the bottom, but the glued faces are hidden too. Each join hides 2 faces.' },
          { value: (24 - 2 * sh.joins) * face, msg: 'Good with the joins. The faces on the ground don’t get painted either.' },
          { value: faces, msg: 'That is the number of faces. Each face is ' + s + ' m by ' + s + ' m = ' + face + ' m².' }].filter(function (m) { return m.value !== ans; }) }],
      success: '24 faces − ' + (2 * sh.joins) + ' glued − ' + sh.ground + ' on the ground = ' + faces + ' faces × ' + face + ' m² = ' + f(ans) + ' m².',
      hint: '<p>Four cubes have 24 faces. Each place two cubes are glued hides 2 faces. Each cube sitting on the ground hides its bottom face.</p>',
      solution: U.steps(['Four cubes: 4 × 6 = 24 faces', sh.joins + ' joins hide ' + (2 * sh.joins) + ' faces; ' + sh.ground + ' faces sit on the ground',
        '24 − ' + (2 * sh.joins) + ' − ' + sh.ground + ' = ' + faces + ' faces', faces + ' × ' + face + ' = <strong>' + f(ans) + ' m²</strong>'])
    });
  }

  function shedQ(name) {
    var t = U.pick(ROOF), W = c(2 * t[0]), rise = t[1], s = t[2], L = U.randInt(3, 8), H = U.pick([2, 2.2, 2.4, 2.5, 3]);
    var walls = c(2 * (L + W) * H), tris = c(W * rise), roof = c(2 * s * L), A = c(walls + tris + roof);
    if (Math.random() < 0.5) {
      return new U.Q({
        prompt: name + '’s shed is a box ' + L + ' m long, ' + f(W) + ' m wide and ' + f(H) + ' m tall with a triangular prism roof. Each roof triangle is ' + f(rise) + ' m tall and each sloped side of the roof is ' + f(s) + ' m. ' + name + ' paints the four walls, the two triangles and the roof (not the floor). Find the area painted.',
        before: F.shed({ l: f(W) + ' m', d: L + ' m', h: f(H) + ' m', rh: f(rise) + ' m' }),
        fields: [{ label: 'Area painted', kind: 'num', tol: 0.0501, answer: A, suffix: 'm²',
          mistakes: [{ value: c(walls + tris + roof + L * W), msg: 'Leave out the floor.' },
            { value: c(walls + 2 * tris + roof), msg: 'Each triangle is b × h ÷ 2, so two triangles are ' + f(W) + ' × ' + f(rise) + '.' },
            { value: c(walls + roof), msg: 'Don’t forget the two triangles at the ends of the roof.' },
            { value: c(walls + tris + s * L), msg: 'The roof has two sloped sides.' },
            { value: c(walls + tris + 2 * rise * L), msg: 'The roof panels slope: use the sloped side (' + f(s) + ' m), not the height of the triangle.' }] }],
        success: 'Walls ' + f(walls) + ' + triangles ' + f(tris) + ' + roof ' + f(roof) + ' = ' + f(A) + ' m².',
        hint: '<p>Three parts: four walls (2 × (' + L + ' + ' + f(W) + ') × ' + f(H) + '), two triangles (b × h ÷ 2 each) and two roof rectangles (' + f(s) + ' × ' + L + ' each).</p>',
        solution: U.steps(['Walls: 2 × (' + L + ' + ' + f(W) + ') × ' + f(H) + ' = ' + f(walls) + ' m²', 'Triangles: 2 × ' + f(W) + ' × ' + f(rise) + ' ÷ 2 = ' + f(tris) + ' m²',
          'Roof: 2 × ' + f(s) + ' × ' + L + ' = ' + f(roof) + ' m²', 'Total = <strong>' + f(A) + ' m²</strong>'])
      });
    }
    var bv = c(L * W * H), rv = c(W * rise / 2 * L), V = c(bv + rv);
    return new U.Q({
      prompt: name + '’s shed is a box ' + L + ' m long, ' + f(W) + ' m wide and ' + f(H) + ' m tall. The roof is a triangular prism: each end triangle is ' + f(W) + ' m across and ' + f(rise) + ' m tall. Find the volume of the whole shed.',
      before: F.shed({ l: f(W) + ' m', d: L + ' m', h: f(H) + ' m', rh: f(rise) + ' m' }),
      fields: [{ label: 'Volume', kind: 'num', tol: 0.0501, answer: V, suffix: 'm³',
        mistakes: [{ value: c(bv + 2 * rv), msg: 'The roof’s base is a triangle: b × h ÷ 2.' }, { value: bv, msg: 'Add the roof’s volume too.' }] }],
      success: 'Box ' + f(bv) + ' m³ + roof ' + f(W) + ' × ' + f(rise) + ' ÷ 2 × ' + L + ' = ' + f(rv) + ' m³. Total ' + f(V) + ' m³.',
      hint: '<p>Box volume plus roof volume. The roof is a prism: triangle area × ' + L + ' m.</p>',
      solution: U.steps(['Box: ' + L + ' × ' + f(W) + ' × ' + f(H) + ' = ' + f(bv) + ' m³', 'Roof: (' + f(W) + ' × ' + f(rise) + ' ÷ 2) × ' + L + ' = ' + f(rv) + ' m³',
        'Total = <strong>' + f(V) + ' m³</strong>'])
    });
  }

  function stackDims() {
    var R = U.randInt(10, 30) / 10, r = U.randInt(4, Math.floor(R * 10) - 3) / 10, H = U.randInt(5, 20) / 10, h = U.randInt(5, 20) / 10;
    return { R: R, r: r, H: H, h: h, lab: { R: f(R) + ' m', r: f(r) + ' m', H: f(H) + ' m', h: f(h) + ' m' } };
  }
  function stackVol(name) {
    var d = stackDims(), big = PI * d.R * d.R * d.H, small = PI * d.r * d.r * d.h, V = big + small;
    return new U.Q({
      prompt: 'The fountain is two cylinders stacked like a cake. ' + name + ' fills the whole thing with water. Find the total volume. Round to one decimal place.',
      before: F.stack(d.lab),
      fields: [{ label: 'Volume', kind: 'num', tol: true, answer: r1(V), suffix: 'm³',
        mistakes: [{ value: r1(PI * d.R * d.R * (d.H + d.h)), msg: 'The top cylinder is thinner. Use its own radius (' + f(d.r) + ' m).' },
          { value: r1(big), msg: 'Add the top cylinder too.' }] }],
      success: 'Bottom π × ' + f(d.R) + '² × ' + f(d.H) + ' ≈ ' + f(r1(big)) + ', top π × ' + f(d.r) + '² × ' + f(d.h) + ' ≈ ' + f(r1(small)) + '. Total ≈ ' + f(r1(V)) + ' m³.',
      hint: '<p>Find each cylinder’s volume with its own radius and height, then add.</p>',
      solution: U.steps(['Bottom: π × ' + f(d.R) + '² × ' + f(d.H) + ' ≈ ' + f(r1(big)) + ' m³', 'Top: π × ' + f(d.r) + '² × ' + f(d.h) + ' ≈ ' + f(r1(small)) + ' m³',
        'Total ≈ <strong>' + f(r1(V)) + ' m³</strong>'])
    });
  }

  function stackSA(name) {
    var d = stackDims(), circles = 2 * PI * d.R * d.R, bigSide = 2 * PI * d.R * d.H, smallSide = 2 * PI * d.r * d.h, SA = circles + bigSide + smallSide;
    var full = circles + bigSide + 2 * PI * d.r * d.r + smallSide;
    return new U.Q({
      prompt: name + ' tiles the whole outside of the stacked fountain, the bottom too. Find the area tiled. Round to one decimal place.',
      before: F.stack(d.lab),
      fields: [{ label: 'Area tiled', kind: 'num', tol: true, answer: r1(SA), suffix: 'm²',
        mistakes: [{ value: r1(full), msg: 'The small cylinder’s bottom sits on the big one and can’t be tiled. Its top covers the same size gap, so add only its curved side.' },
          { value: r1(full - 2 * PI * d.r * d.r - PI * d.r * d.r), msg: 'The small cylinder’s top gets tiles too.' },
          { value: r1(PI * d.R * d.R + bigSide + smallSide), msg: 'Count the bottom of the fountain and the big top circle (part of it is under the small cylinder, but the small top makes up for it).' }] }],
      success: 'Big top + bottom 2 × π × ' + f(d.R) + '² ≈ ' + f(r1(circles)) + ', big side ≈ ' + f(r1(bigSide)) + ', small side ≈ ' + f(r1(smallSide)) + '. Total ≈ ' + f(r1(SA)) + ' m².',
      hint: '<p>Seen from above, the tops make one full circle of radius ' + f(d.R) + ' m. So: two big circles, plus both curved sides.</p>',
      solution: U.steps(['Big top and bottom: 2 × π × ' + f(d.R) + '² ≈ ' + f(r1(circles)) + ' m²', 'Big side: 2 × π × ' + f(d.R) + ' × ' + f(d.H) + ' ≈ ' + f(r1(bigSide)) + ' m²',
        'Small side: 2 × π × ' + f(d.r) + ' × ' + f(d.h) + ' ≈ ' + f(r1(smallSide)) + ' m²', 'Total ≈ <strong>' + f(r1(SA)) + ' m²</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [boxCylVol, holeVol, Math.random() < 0.5 ? boxCylSA : cubesQ, shedQ, stackVol, stackSA][index](name);
  }
  U.BANK.l6 = make;
})();
