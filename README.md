# Kaya's Water Park: Unit 6 practice games

Practice games for Grade 8 math, Unit 6: Circles, Surface Area and Volume (Ontario: E2.1, E2.3).
Students help Kaya build a new water park. There is one game for each of the 6 lessons, plus a mid-unit boss and a unit review boss.
It is built the same way as the Unit 4 and Unit 5 games (gdrutz-blip/unit4game, gdrutz-blip/unit5game).

- Plain HTML, CSS and JavaScript. No frameworks, no build step, no backend.
- No logins and no student data. Stars are saved in `localStorage` on the device only.
  The Content-Security-Policy (`connect-src 'none'`) stops the pages from sending anything anywhere.
- Calculators are allowed in this unit: every game has a 🧮 Calculator (π, x², √, xʸ) and a 📐 Toolkit with the reference sheet's formulas.
- Answers with π are rounded to one decimal place; a small rounding difference is accepted.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Home screen: the park map, one tile per game. A tile gets a star once that game is completed. |
| `drip-counter/` | Lesson 1: Drip Counter. Metric prefixes (tera to pico), powers of 10, scientific notation. |
| `lazy-river/` | Lesson 2: Lazy River Loop. Circumference and area of circles, working backwards, wheel turns. |
| `splash-pad/` | Lesson 3: Splash Pad. Composite 2D shapes with half and quarter circles, holes and rings. |
| `halfway-wave/` | Mid-unit · Boss: Halfway Wave. Mixed review of Lessons 1 to 3, with a “Which tool?” question. |
| `tank-filler/` | Lesson 4: Tank Filler. Volume of prisms and cylinders, litres, fill time. |
| `slide-wrap/` | Lesson 5: Slide Wrap. Surface area of prisms and cylinders, open and closed. |
| `tower-builder/` | Lesson 6: Tower Builder. Composite 3D objects: volume and surface area. |
| `opening-day/` | Unit review · Boss: Opening Day. All 6 lessons in the order of the test; pick the tool twice. |
| `teacher/` | Teacher page: how to use the site, games by lesson and expectation, privacy notes. |
| `assets/js/common.js` | Shared code: name list, answer checking (numbers with a rounding allowance, and choices), saved stars, and the round engine (hint after one wrong try, worked solution after two). |
| `assets/js/figures.js` | The diagrams, drawn as SVG with text descriptions: circles, composite shapes, boxes, cylinders, prisms, a shed, a water tower, stacked cylinders. |
| `assets/js/calculator.js` | The 🧮 Calculator panel (closed by default). Set `ENABLED = false` to turn it off for the whole site. |
| `assets/js/toolkit.js` | The 📐 Toolkit panel: formulas, prefix chart, unit facts, “Which tool?”. |
| `assets/js/lessons/l1.js` to `l6.js` | Each lesson's question generators, hints and worked solutions. |
| `assets/js/lessons/boss.js` | The two boss rounds, built from the lesson questions plus “Which tool?” questions. |
| `assets/js/play.js` | Starts the round for the game named on the page. |
| `assets/css/style.css` | All styles. |
| `tests/check-questions.js` | Builds thousands of random questions and checks every answer passes its own checker. |

## Put it online with GitHub Pages

1. In the repo, open **Settings → Pages**. Under **Build and deployment**, pick **Deploy from a branch**, then branch `main` and folder `/ (root)`, and press **Save**.
2. After a few minutes the site is at https://gdrutz-blip.github.io/unit6game/.

The empty `.nojekyll` file tells GitHub Pages to serve the files as they are.

## Check the questions

```bash
node tests/check-questions.js        # 400 random questions per question type
node tests/check-questions.js 2000   # more
```

## Run it on your computer

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Adding or changing a question

Each lesson file registers `U6.BANK.lN = make(index, nextName)`, which returns question `index` (0 to 5) of the round.
Most questions are a `new U.Q({ ... })` with a prompt, an optional diagram from `U.fig`, the answer fields (`num` or `choice`), common mistakes with their feedback, a hint and a worked solution.
A `num` field with `tol: true` accepts answers within 0.1 (or 0.3% for big answers) of the right one; `tol: 0.05` sets the allowance.
Run the test after any change.
