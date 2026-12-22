/*
 * Diagrams for Kaya's Water Park (Grade 8 Unit 6), drawn as SVG.
 * Every picture has a text label for screen readers. Load after common.js.
 *   circle     a circle with its radius or diameter marked
 *   rectSemi   a rectangle with a half circle on one end
 *   stadium    a rectangle with a half circle on both ends
 *   squareHole a square with a round hole cut out
 *   quarter    a quarter circle
 *   ring       a ring (a deck around a round pool)
 *   box        a rectangular prism
 *   cyl        a cylinder
 *   triPrism   a triangular prism with a right-angled triangle end
 *   boxCyl     a box with a cylinder standing on top
 *   boxHole    a box with a round hole going all the way through
 *   shed       a box with a triangular prism roof
 *   stack      two cylinders stacked like a cake
 */
(function () {
  'use strict';
  var U = window.U6, esc = U.esc;

  function n1(v) { return +v.toFixed(1); }
  function txt(x, y, s, anchor, cls) {
    return '<text class="' + (cls || 'fig-label') + '" x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || 'middle') + '" dominant-baseline="middle">' + esc(s) + '</text>';
  }
  function line(x1, y1, x2, y2, cls) {
    return '<line class="' + (cls || 'fig-line') + '" x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '"/>';
  }
  function poly(pts, cls) {
    return '<polygon class="' + (cls || 'fig-shape') + '" points="' + pts.map(function (p) { return n1(p[0]) + ',' + n1(p[1]); }).join(' ') + '"/>';
  }
  function path(d, cls) { return '<path class="' + (cls || 'fig-shape') + '" d="' + d + '"/>'; }
  function dot(x, y) { return '<circle class="fig-dot" cx="' + n1(x) + '" cy="' + n1(y) + '" r="3.5"/>'; }
  function fig(w, h, body, label, caption) {
    return '<figure class="dnl fig"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + body +
      '</svg><figcaption>' + (caption == null ? 'Not drawn to scale.' : caption) + '</figcaption></figure>';
  }
  function ell(cx, cy, rx, ry, cls) {
    return '<ellipse class="' + (cls || 'fig-shape') + '" cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '"/>';
  }
  /** The back half of an ellipse, dashed (the hidden edge at the bottom of a cylinder). */
  function backHalf(cx, cy, rx, ry) {
    return '<path class="fig-line dashed thin" fill="none" d="M' + n1(cx - rx) + ' ' + n1(cy) + ' A' + n1(rx) + ' ' + n1(ry) + ' 0 0 1 ' + n1(cx + rx) + ' ' + n1(cy) + '"/>';
  }
  /** Side of a cylinder: straight sides with a rounded front bottom edge. */
  function cylSide(cx, top, bot, rx, ry) {
    return path('M' + n1(cx - rx) + ' ' + n1(top) + ' V' + n1(bot) + ' A' + n1(rx) + ' ' + n1(ry) + ' 0 0 0 ' + n1(cx + rx) + ' ' + n1(bot) + ' V' + n1(top) + ' Z');
  }

  /** A circle. o = { r: '4 m' } marks a radius, { d: '10 m' } a diameter. */
  function circle(o) {
    var cx = 150, cy = 100, R = 75, s = '<circle class="fig-shape" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/>' + dot(cx, cy), desc;
    if (o.d) {
      s += line(cx - R, cy, cx + R, cy) + txt(cx, cy - 16, o.d);
      desc = 'A circle with a diameter of ' + o.d + ' marked across the centre.';
    } else {
      s += line(cx, cy, cx + R, cy) + txt(cx + R / 2, cy - 16, o.r);
      desc = 'A circle with a radius of ' + o.r + ' marked from the centre to the edge.';
    }
    return fig(300, 200, s, desc, o.caption);
  }

  /** Rectangle with a half circle on the right end (the half circle's diameter is the width). */
  function rectSemi(lLab, wLab) {
    var x0 = 60, y0 = 30, L = 170, W = 110, r = W / 2;
    var s = path('M' + x0 + ' ' + y0 + ' H' + (x0 + L) + ' A' + r + ' ' + r + ' 0 0 1 ' + (x0 + L) + ' ' + (y0 + W) + ' H' + x0 + ' Z') +
      line(x0 + L, y0, x0 + L, y0 + W, 'fig-line dashed thin') +
      txt(x0 + L / 2, y0 + W + 18, lLab) + txt(x0 - 8, y0 + W / 2, wLab, 'end');
    return fig(320, 170, s, 'A rectangle ' + lLab + ' long and ' + wLab + ' wide with a half circle on its right end. The half circle’s straight side is the ' + wLab + ' end, shown dashed.');
  }

  /** A stadium: a rectangle with a half circle on both ends. */
  function stadium(lLab, dLab) {
    var x0 = 75, y0 = 40, L = 150, W = 100, r = W / 2;
    var s = path('M' + x0 + ' ' + y0 + ' H' + (x0 + L) + ' A' + r + ' ' + r + ' 0 0 1 ' + (x0 + L) + ' ' + (y0 + W) +
      ' H' + x0 + ' A' + r + ' ' + r + ' 0 0 1 ' + x0 + ' ' + y0 + ' Z') +
      line(x0, y0, x0, y0 + W, 'fig-line dashed thin') + line(x0 + L, y0, x0 + L, y0 + W, 'fig-line dashed thin') +
      txt(x0 + L / 2, y0 - 16, lLab) + line(x0 + L / 2, y0, x0 + L / 2, y0 + W, 'fig-line dashed') + txt(x0 + L / 2 + 8, y0 + W / 2, dLab, 'start');
    return fig(330, 170, s, 'A stadium shape: a straight part ' + lLab + ' long between two half circles. It is ' + dLab + ' wide, so each half circle has a diameter of ' + dLab + '.');
  }

  /** A square with a round hole in the middle. */
  function squareHole(sLab, rLab) {
    var x0 = 60, y0 = 20, S = 160, cx = x0 + S / 2, cy = y0 + S / 2, r = 45;
    var s = '<rect class="fig-shape" x="' + x0 + '" y="' + y0 + '" width="' + S + '" height="' + S + '"/>' +
      '<circle class="fig-hole" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' + dot(cx, cy) + line(cx, cy, cx + r, cy) +
      txt(cx + r / 2, cy - 12, rLab, 'middle', 'fig-label small') + txt(cx, y0 + S + 16, sLab);
    return fig(280, 210, s, 'A square ' + sLab + ' on each side with a round hole of radius ' + rLab + ' cut out of the middle.');
  }

  /** A quarter circle with radius rLab. */
  function quarter(rLab) {
    var x0 = 70, y0 = 170, R = 140;
    var s = path('M' + x0 + ' ' + y0 + ' V' + (y0 - R) + ' A' + R + ' ' + R + ' 0 0 1 ' + (x0 + R) + ' ' + y0 + ' Z') +
      '<path class="fig-thin" d="M' + x0 + ' ' + (y0 - 14) + ' h14 v14"/>' +
      txt(x0 - 8, y0 - R / 2, rLab, 'end') + txt(x0 + R / 2, y0 + 16, rLab);
    return fig(260, 200, s, 'A quarter circle with two straight sides of ' + rLab + ' (the radius) meeting at a right angle, and a curved edge.');
  }

  /** A ring: a round pool (radius rLab) with a deck around it out to radius RLab. */
  function ring(RLab, rLab) {
    var cx = 140, cy = 105, R = 90, r = 50;
    var s = '<circle class="fig-shape" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/><circle class="fig-water" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' +
      dot(cx, cy) + line(cx, cy, cx, cy - r) + txt(cx + 6, cy - r / 2, rLab, 'start', 'fig-label small') +
      line(cx, cy, cx + R * 0.8, cy + R * 0.6) + txt(cx + R * 0.62 + 4, cy + R * 0.45 - 12, RLab, 'start', 'fig-label small');
    return fig(280, 210, s, 'A round pool with a radius of ' + rLab + ' and a ring-shaped deck around it. The outside edge of the deck is ' + RLab + ' from the centre.');
  }

  // ---------- 3D ----------
  var DX = 0.5, DY = 0.35; // depth goes up and to the right

  /** A box with front-bottom-left corner at (x, y), width w, height h, depth d (pixels). */
  function boxShape(x, y, w, h, d) {
    var ox = d * DX, oy = -d * DY;
    return line(x + ox, y + oy, x + w + ox, y + oy, 'fig-line dashed thin') + line(x + ox, y + oy, x + ox, y - h + oy, 'fig-line dashed thin') +
      line(x, y, x + ox, y + oy, 'fig-line dashed thin') +
      poly([[x, y], [x + w, y], [x + w, y - h], [x, y - h]]) +
      poly([[x + w, y], [x + w + ox, y + oy], [x + w + ox, y - h + oy], [x + w, y - h]], 'fig-shape side') +
      poly([[x, y - h], [x + w, y - h], [x + w + ox, y - h + oy], [x + ox, y - h + oy]], 'fig-shape top');
  }
  function boxLabels(x, y, w, h, d, o) {
    return txt(x + w / 2, y + 16, o.l) + txt(x + w + d * DX / 2 + 10, y - d * DY / 2 + 6, o.w, 'start') + txt(x - 8, y - h / 2, o.h, 'end');
  }

  /** A rectangular prism. o = { l, w, h } labels; open: true says the top is open. */
  function box(o) {
    var x = 60, y = 175, w = 160, h = 100, d = 90;
    var s = boxShape(x, y, w, h, d) + boxLabels(x, y, w, h, d, o);
    if (o.open) s = s.replace('fig-shape top', 'fig-open');
    return fig(330, 200, s, 'A rectangular prism ' + o.l + ' long, ' + o.w + ' wide and ' + o.h + ' high.' + (o.open ? ' The top is open.' : ''), o.caption);
  }

  /** A cylinder. o = { r } or { d }, h; open: true leaves the top open. */
  function cyl(o) {
    var cx = 130, top = 45, H = 115, rx = 70, ry = 20, bot = top + H;
    var s = backHalf(cx, bot, rx, ry) + cylSide(cx, top, bot, rx, ry) + ell(cx, top, rx, ry, o.open ? 'fig-open' : 'fig-shape top') + dot(cx, top);
    if (o.d) s += line(cx - rx, top, cx + rx, top) + txt(cx, top - ry - 10, o.d);
    else s += line(cx, top, cx + rx, top) + txt(cx + rx / 2, top - ry - 10, o.r);
    s += line(cx + rx + 16, top, cx + rx + 16, bot, 'fig-line dashed') + txt(cx + rx + 24, (top + bot) / 2, o.h, 'start');
    return fig(310, 195, s, 'A cylinder with ' + (o.d ? 'a diameter of ' + o.d : 'a radius of ' + o.r) + ' and a height of ' + o.h + '.' +
      (o.open ? ' The top is open.' : ''), o.caption);
  }

  /** A triangular prism lying down. The end is a right triangle with legs a (base) and b (height), slanted side c; length l. */
  function triPrism(o) {
    var x = 60, y = 170, A = 110, B = 90, d = 160, ox = d * DX, oy = -d * DY;
    var s = line(x, y, x + ox, y + oy, 'fig-line dashed thin') + line(x + ox, y + oy, x + A + ox, y + oy, 'fig-line dashed thin') +
      line(x + ox, y + oy, x + ox, y - B + oy, 'fig-line dashed thin') +
      poly([[x + A, y], [x + A + ox, y + oy], [x + ox, y - B + oy], [x, y - B]], 'fig-shape side') +
      poly([[x, y], [x + A, y], [x, y - B]]) + '<path class="fig-thin" d="M' + x + ' ' + (y - 12) + ' h12 v12"/>' +
      txt(x + A / 2, y + 16, o.a) + txt(x - 8, y - B / 2, o.b, 'end') + (o.c ? txt(x + A / 2 + 8, y - B / 2 - 4, o.c, 'start', 'fig-label small') : '') +
      txt(x + A + ox / 2 + 10, y + oy / 2 + 8, o.l, 'start');
    return fig(340, 200, s, 'A triangular prism lying on its side. Each triangle end has a right angle, a base of ' + o.a + ' and a height of ' + o.b +
      (o.c ? ', and a slanted side of ' + o.c : '') + '. The prism is ' + o.l + ' long.');
  }

  /** A box with a cylinder standing in the middle of its top. o = { l, w, h, r, ch }. */
  function boxCyl(o) {
    var x = 50, y = 225, w = 170, h = 80, d = 90, cx = x + w / 2 + d * DX / 2, cy = y - h - d * DY / 2, rx = 38, ry = 11, H = 75;
    var s = boxShape(x, y, w, h, d) + cylSide(cx, cy - H, cy, rx, ry) +
      ell(cx, cy - H, rx, ry, 'fig-shape top') + dot(cx, cy - H) + line(cx, cy - H, cx + rx, cy - H) +
      txt(cx + rx / 2, cy - H - 20, o.r, 'middle', 'fig-label small') + txt(cx + rx + 8, cy - H / 2, o.ch, 'start', 'fig-label small') +
      boxLabels(x, y, w, h, d, o);
    return fig(340, 250, s, 'A box ' + o.l + ' long, ' + o.w + ' wide and ' + o.h + ' high, with a cylinder standing on the middle of its top. The cylinder has a radius of ' +
      o.r + ' and a height of ' + o.ch + '.');
  }

  /** A box with a round hole going straight down through it. */
  function boxHole(o) {
    var x = 60, y = 185, w = 170, h = 100, d = 90, cx = x + w / 2 + d * DX / 2, cy = y - h - d * DY / 2, rx = 34, ry = 11;
    var s = boxShape(x, y, w, h, d) + ell(cx, cy, rx, ry, 'fig-hole') + dot(cx, cy) + line(cx, cy, cx + rx, cy) +
      txt(cx + rx / 2, cy - 18, o.r, 'middle', 'fig-label small') + boxLabels(x, y, w, h, d, o);
    return fig(340, 210, s, 'A box ' + o.l + ' long, ' + o.w + ' wide and ' + o.h + ' high, with a round hole of radius ' + o.r + ' going straight down through it from top to bottom.');
  }

  /** A shed: a box with a triangular prism roof. o = { l, d, h, rh }. */
  function shed(o) {
    var x = 60, y = 225, w = 150, h = 80, d = 110, rh = 60, ox = d * DX, oy = -d * DY;
    var s = poly([[x + w, y], [x + w + ox, y + oy], [x + w + ox, y - h + oy], [x + w, y - h]], 'fig-shape side') +
      poly([[x + w / 2, y - h - rh], [x + w / 2 + ox, y - h - rh + oy], [x + w + ox, y - h + oy], [x + w, y - h]], 'fig-shape top') +
      poly([[x, y], [x + w, y], [x + w, y - h], [x + w / 2, y - h - rh], [x, y - h]]) + line(x, y - h, x + w, y - h, 'fig-line dashed thin') +
      line(x + w / 2, y - h, x + w / 2, y - h - rh, 'fig-line dashed thin') +
      txt(x + w / 2, y + 16, o.l) + txt(x - 8, y - h / 2, o.h, 'end') +
      txt(x + w / 2 + 6, y - h - rh / 2 + 6, o.rh, 'start', 'fig-label small') + txt(x + w + ox / 2 + 10, y + oy / 2 + 8, o.d, 'start');
    return fig(340, 250, s, 'A shed. The bottom is a box ' + o.l + ' wide, ' + o.d + ' deep and ' + o.h + ' high. On top is a triangular prism roof: each triangle end is ' +
      o.l + ' across and ' + o.rh + ' high, and the roof runs the full ' + o.d + '.');
  }

  /** Two cylinders stacked, centred: a big one (R, H) with a small one (r, h) on top. */
  function stack(o) {
    var cx = 140, base = 215, H = 70, h = 60, Rx = 100, Ry = 24, rx = 50, ry = 12, t1 = base - H, t2 = t1 - h;
    var s = backHalf(cx, base, Rx, Ry) + cylSide(cx, t1, base, Rx, Ry) + ell(cx, t1, Rx, Ry, 'fig-shape top') +
      line(cx, t1, cx - Rx, t1, 'fig-line dashed thin') + txt(cx - Rx * 0.75, t1 + 13, o.R, 'middle', 'fig-label small') +
      cylSide(cx, t2, t1, rx, ry) + ell(cx, t2, rx, ry, 'fig-shape top') + dot(cx, t2) + line(cx, t2, cx + rx, t2) +
      txt(cx + rx / 2, t2 - ry - 10, o.r, 'middle', 'fig-label small') + txt(cx + rx + 8, (t1 + t2) / 2 - 6, o.h, 'start', 'fig-label small') +
      txt(cx + Rx + 8, (t1 + base) / 2, o.H, 'start');
    return fig(330, 250, s, 'Two cylinders stacked like a cake. The bottom one has a radius of ' + o.R + ' and a height of ' + o.H +
      '. The top one sits in the middle and has a radius of ' + o.r + ' and a height of ' + o.h + '.');
  }

  U.fig = { circle: circle, rectSemi: rectSemi, stadium: stadium, squareHole: squareHole, quarter: quarter, ring: ring,
    box: box, cyl: cyl, triPrism: triPrism, boxCyl: boxCyl, boxHole: boxHole, shed: shed, stack: stack };
})();
