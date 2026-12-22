/*
 * Tank Filler (Lesson 4: volume of prisms and cylinders, E2.3)
 * Key move: V = (area of the base) × height. Box: l × w × h. Cylinder: πr²h. Triangular prism: (b × h ÷ 2) × length.
 * 1 m³ = 1000 L and 1000 cm³ = 1 L.
 * Traps: forgetting ÷ 2 for the triangle, the diameter as the radius, m³ when the question asks for litres.
 */
(function () {
  'use strict';
  var U = window.U6, f = U.fmt, F = U.fig, PI = Math.PI, r1 = U.r1;

  function boxLitres(name) {
    var l = U.randInt(3, 12), w = U.randInt(2, 6), h = U.randInt(4, 18) / 10, V = U.clean(l * w * h), L = U.clean(V * 1000);
    return new U.Q({
      prompt: name + ' fills a box-shaped pool ' + f(l) + ' m long, ' + f(w) + ' m wide and ' + f(h) + ' m deep. How many litres does it hold?',
      before: F.box({ l: f(l) + ' m', w: f(w) + ' m', h: f(h) + ' m' }),
      fields: [{ label: 'Litres', kind: 'num', answer: L, suffix: 'L',
        mistakes: [{ value: V, msg: 'That’s the volume in m³. The question asks for litres: 1 m³ = 1000 L.' },
          { value: U.clean(2 * (l * w + l * h + w * h)), msg: 'That’s the surface area. How much it holds is volume: l × w × h.' }] }],
      success: f(l) + ' × ' + f(w) + ' × ' + f(h) + ' = ' + f(V) + ' m³ = ' + f(L) + ' L.',
      hint: '<p>Find the volume in m³ (l × w × h), then change it to litres: 1 m³ = 1000 L.</p>',
      solution: U.steps(['V = ' + f(l) + ' × ' + f(w) + ' × ' + f(h) + ' = ' + f(V) + ' m³', f(V) + ' × 1000 = <strong>' + f(L) + ' L</strong>'])
    });
  }

  function cylVol(name) {
    var useD = Math.random() < 0.5, r = U.randInt(5, 30) / 10, h = U.randInt(10, 50) / 10, V = PI * r * r * h;
    return new U.Q({
      prompt: name + ' checks a cylinder water tank. ' + (useD ? 'It is ' + f(2 * r) + ' m across' : 'Its radius is ' + f(r) + ' m') + ' and it is ' + f(h) + ' m tall. Find its volume in m³. Round to one decimal place.',
      before: F.cyl(useD ? { d: f(2 * r) + ' m', h: f(h) + ' m' } : { r: f(r) + ' m', h: f(h) + ' m' }),
      fields: [{ label: 'Volume', kind: 'num', tol: true, answer: r1(V), suffix: 'm³',
        mistakes: [{ value: r1(PI * 4 * r * r * h), msg: 'Use the radius, not the diameter: r = ' + f(r) + ' m.' },
          { value: r1(2 * PI * r * h), msg: 'That’s the curved side’s area (2πrh). Volume is πr² × h.' },
          { value: r1(PI * r * r), msg: 'That’s just the base area. Multiply by the height too.' }] }],
      success: 'V = πr²h = π × ' + f(r) + '² × ' + f(h) + ' ≈ ' + f(r1(V)) + ' m³.',
      hint: '<p>Volume = area of the base × height. The base is a circle: πr².' + (useD ? ' Halve the diameter first.' : '') + '</p>',
      solution: U.steps((useD ? ['r = ' + f(2 * r) + ' ÷ 2 = ' + f(r) + ' m'] : []).concat(['Base: π × ' + f(r) + '² ≈ ' + f(r1(PI * r * r)) + ' m²',
        'V = base × height ≈ <strong>' + f(r1(V)) + ' m³</strong>']))
    });
  }

  function triVol(name) {
    var b = U.randInt(4, 16) / 10, h = U.randInt(3, 12) / 10, l = U.randInt(2, 8), V = U.clean(b * h / 2 * l);
    return new U.Q({
      prompt: 'A water trough is a triangular prism. Each end is a triangle with base ' + f(b) + ' m and height ' + f(h) + ' m. It is ' + f(l) + ' m long. ' + name + ' wants its volume in m³. Round to two decimal places if you need to.',
      before: F.triPrism({ a: f(b) + ' m', b: f(h) + ' m', l: f(l) + ' m' }),
      fields: [{ label: 'Volume', kind: 'num', tol: 0.0051, answer: V, suffix: 'm³',
        mistakes: [{ value: U.clean(b * h * l), msg: 'The base is a triangle, so its area is b × h ÷ 2. Don’t forget to halve.' }] }],
      success: 'Triangle: ' + f(b) + ' × ' + f(h) + ' ÷ 2 = ' + f(U.clean(b * h / 2)) + ' m². × ' + f(l) + ' = ' + f(V) + ' m³.',
      hint: '<p>Volume = area of the base × length. The base is the triangle: b × h ÷ 2.</p>',
      solution: U.steps(['Triangle: ' + f(b) + ' × ' + f(h) + ' ÷ 2 = ' + f(U.clean(b * h / 2)) + ' m²', 'V = ' + f(U.clean(b * h / 2)) + ' × ' + f(l) + ' = <strong>' + f(V) + ' m³</strong>'])
    });
  }

  function heightQ(name) {
    var d = U.pick([1, 1.2, 1.4, 1.6, 2, 2.4, 3]), r = d / 2, hh = U.randInt(10, 40) / 10;
    var litres = Math.round(PI * r * r * hh * 1000), m3 = litres / 1000, base = PI * r * r, h = m3 / base;
    return new U.Q({
      prompt: 'A cylinder tank is ' + f(d) + ' m across and holds ' + f(litres) + ' L when it is full. How tall is the tank? Round to one decimal place. (' + name + ' needs to know if it fits in the shed.)',
      before: F.cyl({ d: f(d) + ' m', h: '?' }),
      fields: [{ label: 'Height', kind: 'num', tol: true, answer: r1(h), suffix: 'm',
        mistakes: [{ value: r1(litres / base), msg: 'Change litres to m³ first: ' + f(litres) + ' L ÷ 1000 = ' + f(m3) + ' m³.' },
          { value: r1(m3 / (PI * d * d)), msg: 'The base uses the radius: ' + f(r) + ' m, not ' + f(d) + ' m.' }] }],
      success: f(litres) + ' L = ' + f(m3) + ' m³. Base = π × ' + f(r) + '² ≈ ' + f(r1(base)) + ' m². Height = ' + f(m3) + ' ÷ ' + f(r1(base)) + ' ≈ ' + f(r1(h)) + ' m.',
      hint: '<p>Work backwards. Litres → m³ (÷ 1000). Volume = base × height, so height = volume ÷ base area.</p>',
      solution: U.steps([f(litres) + ' L ÷ 1000 = ' + f(m3) + ' m³', 'Base: π × ' + f(r) + '² ≈ ' + f(r1(base)) + ' m²',
        'Height = ' + f(m3) + ' ÷ ' + f(r1(base)) + ' ≈ <strong>' + f(r1(h)) + ' m</strong>'])
    });
  }

  function fillQ(name) {
    for (;;) {
      var l = U.randInt(6, 20), w = U.randInt(3, 10), d = U.randInt(12, 20) / 10, gap = U.pick([0.1, 0.2, 0.3]), rate = U.pick([200, 250, 400, 500]);
      var V = U.clean(l * w * (d - gap)), L = Math.round(V * 1000), mins = L / rate;
      if (mins !== Math.floor(mins) || mins < 70) continue;
      var H = Math.floor(mins / 60), M = mins % 60;
      return new U.Q({
        prompt: 'A box-shaped pool is ' + f(l) + ' m long, ' + f(w) + ' m wide and ' + f(d) + ' m deep. ' + name + ' fills it to ' + f(gap) + ' m below the top. A pump adds ' + rate + ' L each minute. How long does it take?',
        fields: [{ label: 'Hours', kind: 'num', answer: H, suffix: 'h' }, { label: 'Minutes', kind: 'num', answer: M, suffix: 'min',
          mistakes: [{ value: mins, msg: mins + ' minutes is right, but write it as hours and minutes: ' + mins + ' ÷ 60.' }] }],
        success: 'Water depth ' + f(U.clean(d - gap)) + ' m. ' + f(V) + ' m³ = ' + f(L) + ' L. ' + f(L) + ' ÷ ' + rate + ' = ' + mins + ' min = ' + H + ' h ' + M + ' min.',
        hint: '<p>The water is only ' + f(d) + ' − ' + f(gap) + ' m deep. Find that volume, change to litres, divide by ' + rate + ' L per minute, then change minutes to hours and minutes.</p>',
        solution: U.steps(['Water depth: ' + f(d) + ' − ' + f(gap) + ' = ' + f(U.clean(d - gap)) + ' m', 'V = ' + f(l) + ' × ' + f(w) + ' × ' + f(U.clean(d - gap)) + ' = ' + f(V) + ' m³ = ' + f(L) + ' L',
          'Time: ' + f(L) + ' ÷ ' + rate + ' = ' + mins + ' min', mins + ' min = <strong>' + H + ' h ' + M + ' min</strong>'])
      });
    }
  }

  function cmQ(name) {
    var r = U.randInt(4, 15), h = U.randInt(10, 40), cm3 = PI * r * r * h, L = cm3 / 1000;
    return new U.Q({
      prompt: name + '’s water jug is a cylinder with a radius of ' + r + ' cm and a height of ' + h + ' cm. How many litres does it hold? Round to one decimal place.',
      before: F.cyl({ r: r + ' cm', h: h + ' cm' }),
      fields: [{ label: 'Litres', kind: 'num', tol: 0.1001, answer: r1(L), suffix: 'L',
        mistakes: [{ value: r1(cm3), msg: 'That’s cm³. Change to litres: 1000 cm³ = 1 L, so divide by 1000.' },
          { value: r1(cm3 / 100), msg: '1 L = 1000 cm³, so divide by 1000, not 100.' },
          { value: r1(PI * 4 * r * r * h / 1000), msg: 'Use the radius (' + r + ' cm), not the diameter.' }] }],
      success: 'π × ' + r + '² × ' + h + ' ≈ ' + f(Math.round(cm3)) + ' cm³ ≈ ' + f(r1(L)) + ' L.',
      hint: '<p>Find the volume in cm³ with V = πr²h, then divide by 1000 to get litres.</p>',
      solution: U.steps(['V = π × ' + r + '² × ' + h + ' ≈ ' + f(Math.round(cm3)) + ' cm³', f(Math.round(cm3)) + ' ÷ 1000 ≈ <strong>' + f(r1(L)) + ' L</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    return [boxLitres, cylVol, triVol, heightQ, fillQ, cmQ][index](name);
  }
  U.BANK.l4 = make;
})();
