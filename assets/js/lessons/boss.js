/*
 * Boss rounds. Each one mixes questions from the lesson games, plus "Which tool?" questions
 * from the Toolkit table. Load the lesson files a boss uses before this file.
 *
 * Halfway Wave: after Lesson 3 (mid-unit review): Lessons 1 to 3.
 * Opening Day: after Lesson 6 (unit review): the whole unit, like the test.
 */
(function () {
  'use strict';
  var U = window.U6;

  var SCENES = {
    'Metric prefixes': [
      function () { return 'The park uses ' + U.pick(['48 000 000', '125 000 000', '3 600 000']) + ' L of water in a year. How many megalitres is that?'; },
      function () { return 'A germ is ' + U.pick([400, 250, 500]) + ' nm long. How long is that in micrometres?'; }
    ],
    'Circumference': [
      function () { return 'Kaya puts a fence around a round pool ' + U.randInt(6, 20) + ' m across. How long is the fence?'; },
      function () { return 'A cart wheel is ' + U.pick([50, 60, 70]) + ' cm across. How far does it roll in one full turn?'; }
    ],
    'Area of a circle': [
      function () { return 'A round kiddie pool has a radius of ' + U.randInt(2, 6) + ' m. How much tarp covers it?'; },
      function () { return 'The round splash zone is ' + U.randInt(8, 20) + ' m across. How much rubber floor does it need?'; }
    ],
    'Composite area': [
      function () { return 'The race field is a rectangle with a half circle on each end. How much grass is there?'; },
      function () { return 'A square deck has a round hot tub cut out of the middle. How much deck gets tiles?'; }
    ],
    'Volume': [
      function () { return 'A box-shaped pool is ' + U.randInt(8, 20) + ' m long, 5 m wide and 1.5 m deep. How many litres of water fill it?'; },
      function () { return 'A cylinder tank is 2 m across and ' + U.randInt(2, 5) + ' m tall. How much water does it hold?'; }
    ],
    'Surface area': [
      function () { return 'Kaya paints a closed cylinder tank, top and bottom included. How much area gets paint?'; },
      function () { return 'A storage box is wrapped in plastic on every side. How much plastic is needed?'; }
    ],
    'Composite object': [
      function () { return 'A water tower is a cylinder tank standing on a box. How much water does the whole tower hold?'; },
      function () { return 'A fountain is two cylinders stacked like a cake. How much area gets tiles on the outside?'; }
    ]
  };

  function toolQ(tools) {
    var tool = U.pick(tools);
    var scene = U.pick(SCENES[tool])();
    var opts = U.TOOLS.slice();
    return new U.Q({
      prompt: 'Which tool? Read the question, then pick the tool you’d use. (You don’t need to solve it.)',
      before: '<p class="scene">' + scene + '</p>',
      fields: [{ label: 'Tool', kind: 'choice', options: opts, answer: opts.indexOf(tool),
        mistakes: [{ test: function () { return true; }, msg: 'Look for the key words: ' + U.TOOL_CLUES[tool] + '.' }] }],
      success: U.TOOL_CLUES[tool] + '.',
      hint: '<p>Find the key words in the question, then use the “Which tool?” table:</p><ul>' +
        U.TOOLS.map(function (t) { return '<li><strong>' + t + ':</strong> ' + U.TOOL_CLUES[t] + '</li>'; }).join('') + '</ul>',
      solution: '<p><strong>' + tool + '</strong>: ' + U.TOOL_CLUES[tool] + '.</p>'
    });
  }

  function from(bank, idxs) { return function (nextName) { return U.BANK[bank](U.pick(idxs), nextName); }; }
  function either(a, b) { return function (nextName) { return (Math.random() < 0.5 ? a : b)(nextName); }; }

  var HALFWAY = [
    from('l1', [0, 1, 3]),
    from('l1', [4, 5]),
    from('l2', [2, 3, 4]),
    from('l2', [4, 5]),
    from('l3', [0, 1, 2]),
    from('l3', [3, 4, 5]),
    function () { return toolQ(['Metric prefixes', 'Circumference', 'Area of a circle', 'Composite area']); }
  ];
  var GRAND = [
    function () { return toolQ(U.TOOLS); },
    from('l1', [0, 3, 5]),
    from('l2', [3, 4, 5]),
    from('l3', [2, 4, 5]),
    function () { return toolQ(U.TOOLS); },
    from('l4', [3, 4]),
    either(from('l4', [0, 2]), from('l5', [2])),
    from('l5', [1, 3, 5]),
    from('l6', [0, 1, 4]),
    from('l6', [2, 3, 5])
  ];

  U.BANK.halfway = function (index, nextName) { return HALFWAY[index](nextName); };
  U.BANK.halfway.questions = HALFWAY.length;
  U.BANK.grand = function (index, nextName) { return GRAND[index](nextName); };
  U.BANK.grand.questions = GRAND.length;
  U.toolQ = toolQ;
})();
