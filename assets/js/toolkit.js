/*
 * The Unit 6 Toolkit, as a panel on every game page.
 * The same formulas, prefix chart and unit facts as the test reference sheet, plus "Which tool?".
 * The calculator is a separate button (calculators are allowed in Unit 6).
 * Closed by default. Nothing here is sent anywhere.
 */
(function () {
  'use strict';
  var U = window.U6;
  var bar = document.querySelector('.topbar');
  if (!bar || document.body.classList.contains('teacher-page')) return;

  function rows(list) { return '<ul>' + list.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>'; }

  var PRE = [['tera', 'T', '10¹²', '1 000 000 000 000'], ['giga', 'G', '10⁹', '1 000 000 000'], ['mega', 'M', '10⁶', '1 000 000'],
    ['kilo', 'k', '10³', '1000'], ['(unit)', 'm, L, g, W', '10⁰', '1'], ['milli', 'm', '10⁻³', '0.001'], ['micro', 'µ', '10⁻⁶', '0.000 001'],
    ['nano', 'n', '10⁻⁹', '0.000 000 001'], ['pico', 'p', '10⁻¹²', '0.000 000 000 001']];
  var preRows = PRE.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('');

  var SECTIONS = [
    ['Formulas', rows([
      '<strong>Circle:</strong> d = 2r. Around the edge: C = πd = 2πr. Inside: A = πr².',
      '<strong>Rectangle:</strong> A = l × w. <strong>Triangle:</strong> A = b × h ÷ 2.',
      '<strong>Volume of any prism or cylinder:</strong> V = (area of the base) × height.',
      '<strong>Rectangular prism:</strong> V = l × w × h. SA = 2(lw + lh + wh).',
      '<strong>Cylinder:</strong> V = πr²h. SA = 2πr² + 2πrh.',
      '<strong>Surface area of any object:</strong> add the areas of all the faces you can see from outside.'])],
    ['Metric prefixes', '<p>Each step on the chart is × 1000 or ÷ 1000. Going to a smaller unit: multiply. Going to a bigger unit: divide.</p>' +
      '<table class="tk-table"><thead><tr><th scope="col">Prefix</th><th scope="col">Symbol</th><th scope="col">Power of 10</th><th scope="col">Times the unit</th></tr></thead><tbody>' +
      preRows + '</tbody></table>'],
    ['Unit facts', rows([
      '1 m = 100 cm = 1000 mm. 1 km = 1000 m = 100 000 cm.',
      '1 m² = 10 000 cm².',
      '<strong>1 m³ = 1000 L.</strong> 1000 cm³ = 1 L. 1 cm³ = 1 mL.',
      '1 h = 60 min.',
      'Scientific notation: a number from 1 to 10 × a power of 10, like 3.4 × 10⁶.'])],
    ['Moves that save marks', rows([
      'Given the diameter? Halve it before you use r.',
      'Half circle: half of πr² for area, half of πd for the curve.',
      'Perimeter: only the outside edges. Leave out lines inside the shape.',
      'Hole or pond: take its area (or volume) away.',
      'Open top, no lid, not the floor: leave that face out.',
      'Two solids touching: the faces that touch don’t get painted.',
      'Use the π key and round only at the end.'])],
    ['Which tool?', rows(U.TOOLS.map(function (t) { return '<strong>' + t + ':</strong> ' + U.TOOL_CLUES[t]; }))]
  ];

  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'calc-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'tk-panel');
  toggle.innerHTML = '<span aria-hidden="true">📐</span><span class="calc-toggle-text"> Toolkit</span>';
  toggle.setAttribute('aria-label', 'Toolkit');
  bar.insertBefore(toggle, bar.querySelector('.score'));

  var panel = document.createElement('section');
  panel.id = 'tk-panel';
  panel.className = 'calc-panel tk-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-label', 'Unit 6 Toolkit');
  panel.innerHTML =
    '<div class="calc-head"><span class="calc-title">Unit 6 Toolkit</span>' +
    '<button type="button" class="calc-close" aria-label="Close the Toolkit">✕</button></div>' +
    '<div class="tk-body">' + SECTIONS.map(function (s, k) {
      return '<details' + (k === 0 ? ' open' : '') + '><summary>' + s[0] + '</summary>' + s[1] + '</details>';
    }).join('') + '</div>' +
    '<p class="calc-note">Same formulas as your test reference sheet.</p>';
  document.body.appendChild(panel);

  function open() {
    document.dispatchEvent(new CustomEvent('u6-panel', { detail: 'tk' }));
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.classList.add('on');
    panel.querySelector('summary').focus({ preventScroll: true });
  }
  function close() {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.classList.remove('on');
    toggle.focus({ preventScroll: true });
  }
  toggle.addEventListener('click', function () { if (panel.hidden) open(); else close(); });
  // Opening the calculator closes the Toolkit (they sit in the same spot).
  document.addEventListener('u6-panel', function (e) {
    if (e.detail !== 'tk' && !panel.hidden) { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.classList.remove('on'); }
  });
  panel.querySelector('.calc-close').addEventListener('click', close);
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
