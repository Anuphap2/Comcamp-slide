import { lessonParts } from './lessonParts.js';

// The move from one slide to the next. The browser takes a picture of the page before and after
// the change (View Transitions) and styles/page-turn.css moves the two pictures, so only one slide
// is ever live. The kind of move says where the lesson is going:
//   step     the next page of the same part
//   push     the first page of a new part
//   cover    into a LAB: its dark sheet slides over      uncover   the sheet slides off again
//   bloom    into a question: the blue opens             unbloom   the blue closes again
//   jump     any page further away, from the map or a link
//   fade     every move, for people who asked for less motion
//
// On a step, a thing drawn on both pages stays in sight and travels to its new place. Give it the
// same data-keep on both pages: an element, a whole svg, or one part inside an svg. What sits inside
// something kept goes along with it; data-lift lets it move by itself.

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
// Presses closer together than this (ms) are someone looking for a page. They get plain cuts.
const SKIMMING = 250;

const kept = new CSSStyleSheet();
const shapes = new CSSStyleSheet();
document.adoptedStyleSheets = [...document.adoptedStyleSheets, kept, shapes];
// 2.25 is past the corners of the slide.
shapes.replaceSync(`@keyframes turn-bloom { from { clip-path: ${flower(0, 0)} } to { clip-path: ${flower(2.25, 0.6)} } }`);

let turn; // the transition on screen
let owed; // its page change, until the browser has its first picture
let boxes = [];
let poses = new Map();
let pressed = -Infinity;

// A twelve-petal flower in the middle of a 16:9 slide. `size` 1 reaches the top and bottom edges.
function flower(size, spin) {
  const points = Array.from({ length: 180 }, (_, i) => {
    const angle = (i / 180) * 2 * Math.PI;
    const reach = 50 * size * (1 + 0.075 * Math.cos(12 * angle));
    const x = 50 + reach * Math.cos(angle + spin) * (9 / 16);
    const y = 50 + reach * Math.sin(angle + spin);
    return `${x.toFixed(2)}% ${y.toFixed(2)}%`;
  });
  return `polygon(${points.join()})`;
}

function surface(slide) {
  if (slide.matches('.slide-quiz')) return 'quiz';
  return slide.matches('.slide-lab, .dark-slide, #welcome.teaching') ? 'dark' : 'paper';
}
const partOf = (slide) => lessonParts.findIndex(([, ids]) => ids.includes(slide.id));
// The older decks have slides that belong to no part.
function newPart(from, to) {
  const [before, after] = [partOf(from), partOf(to)];
  return before !== after && before >= 0 && after >= 0;
}

function kindOf(from, to, distance) {
  if (reduced.matches) return 'fade';
  if (Math.abs(distance) > 1) return 'jump';
  const before = surface(from);
  const after = surface(to);
  if (before !== after) {
    if (after === 'quiz') return 'bloom';
    if (before === 'quiz') return 'unbloom';
    return after === 'dark' ? 'cover' : 'uncover';
  }
  return newPart(from, to) ? 'push' : 'step';
}

const keysOn = (slide) => Array.from(slide.querySelectorAll('[data-keep]'), (el) => el.dataset.keep);

// The keys two slides share, less the ones that go along with what they sit in.
function shared(from, to) {
  const there = new Set(keysOn(to));
  const keys = [...new Set(keysOn(from))].filter((key) => there.has(key));
  const inside = (slide, key) => {
    const thing = slide.querySelector(`[data-keep="${key}"]`);
    const holder = thing.parentElement.closest('[data-keep]');
    return holder && !('lift' in thing.dataset) && keys.includes(holder.dataset.keep);
  };
  return keys.filter((key) => !(inside(from, key) && inside(to, key)));
}

// How far a part is turned (degrees) and how large it is drawn.
function poseOf(part) {
  const { a, b, c, d } = part.getScreenCTM();
  return { angle: (Math.atan2(b, a) * 180) / Math.PI, size: Math.sqrt(Math.abs(a * d - b * c)) };
}

// Names the kept things on `slide`, which is on screen now.
function carry(slide, keys) {
  for (const box of boxes) box.remove();
  boxes = [];
  const before = poses;
  poses = new Map();
  let css = '';
  for (const key of keys) {
    const thing = slide.querySelector(`[data-keep="${key}"]`);
    const selector = `.slide:not([hidden]) [data-keep="${key}"]`;
    if (thing.ownerSVGElement) {
      const pose = poseOf(thing);
      const was = before.get(key) ?? pose;
      const turn = ((pose.angle - was.angle + 540) % 360) - 180;
      const kind = ['kept'];
      poses.set(key, pose);
      // A lifted part keeps time with the drawing it sits in.
      if (!('lift' in thing.dataset)) kind.push('part');
      if (Math.abs(turn) > 1) {
        kind.push('turned');
        css += `::view-transition-group(keep-${key}) { --turn-by: ${turn}deg; --turn-size: ${pose.size / was.size} }`;
      }
      boxes.push(boxFor(thing, `keep-${key}`, kind.join(' '), 8 * pose.size));
      // Not visibility: a shape that eases every property would leave late and come back late.
      css += `${selector} { clip-path: inset(100%) !important }`;
    } else {
      css += `${selector} { view-transition-name: keep-${key} !important; view-transition-class: kept }`;
    }
  }
  kept.replaceSync(css);
}

// Where the browser draws something inside an svg. It moves the whole svg onto the pixel grid first, which
// getScreenCTM leaves out.
function paintedAt(element) {
  let drawing = element;
  while (drawing.ownerSVGElement) drawing = drawing.ownerSVGElement;
  const { left, top } = drawing.getBoundingClientRect();
  const moved = (length) => Math.round(length * devicePixelRatio) / devicePixelRatio - length;
  return new DOMMatrix([1, 0, 0, 1, moved(left), moved(top)]).multiply(element.getScreenCTM());
}

// The browser only carries whole boxes, so a part inside a drawing gets a box of its own for the trip.
const LOOK = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-linecap', 'stroke-linejoin',
  'stroke-dasharray', 'stroke-dashoffset', 'opacity', 'font', 'letter-spacing', 'text-anchor', 'dominant-baseline',
  'paint-order', 'transform', 'transform-origin', 'transform-box', 'filter', 'display'];
function boxFor(part, name, classes, rim) {
  const shape = part.getBoundingClientRect(); // without its strokes, hence the rim
  // Edges and middle on whole pixels, or the copy lands next to its part.
  const start = (edge) => Math.floor((edge - rim) * devicePixelRatio) / devicePixelRatio;
  const length = (from, edge) => (2 * Math.ceil(((edge + rim - from) * devicePixelRatio) / 2)) / devicePixelRatio;
  const [x, y] = [start(shape.left), start(shape.top)];
  const [width, height] = [length(x, shape.right), length(y, shape.bottom)];
  const at = paintedAt(part.parentNode);
  const box = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  box.setAttribute('viewBox', `${x} ${y} ${width} ${height}`);
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = `position: fixed; left: ${x}px; top: ${y}px; width: ${width}px; height: ${height}px; overflow: visible; pointer-events: none; view-transition-name: ${name}; view-transition-class: ${classes}`;
  const place = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  place.setAttribute('transform', `matrix(${at.a} ${at.b} ${at.c} ${at.d} ${at.e} ${at.f})`);
  const twin = part.cloneNode(true);
  const originals = [part, ...part.querySelectorAll('*')];
  [twin, ...twin.querySelectorAll('*')].forEach((el, i) => {
    const look = getComputedStyle(originals[i]);
    for (const property of LOOK) el.style.setProperty(property, look.getPropertyValue(property));
    el.removeAttribute('class');
  });
  place.append(twin);
  box.append(place);
  document.body.append(box);
  return box;
}

function clear() {
  turn = owed = undefined;
  for (const mark of ['turn', 'way', 'from', 'to', 'side']) delete root.dataset[mark];
  carry(null, []);
}

// Ends the turn on screen at once, with its page change made.
export function landTurn() {
  if (!turn) return;
  turn.skipTransition();
  owed?.();
  clear();
}

// `change` puts `to` on screen in place of `from`. It runs once, now or a few milliseconds later.
export function turnPage(from, to, distance, change) {
  const now = performance.now();
  const skimming = now - pressed < SKIMMING;
  pressed = now;
  const covered = document.hidden || document.querySelector('.modal-backdrop:not([hidden])');
  if (!from || skimming || covered || !document.startViewTransition) {
    change();
    return;
  }
  const kind = kindOf(from, to, distance);
  const keys = kind === 'step' ? shared(from, to) : [];
  Object.assign(root.dataset, { turn: kind, way: distance > 0 ? 'next' : 'back', from: from.id, to: to.id });
  carry(from, keys);
  owed = () => {
    owed = undefined;
    change();
  };
  const mine = document.startViewTransition(() => {
    if (turn !== mine) return; // landed before the browser got here
    owed();
    carry(to, keys);
    root.dataset.side = 'in';
  });
  turn = mine;
  mine.ready.catch(() => {}); // cut short, or the window went to the background: the page is in place either way
  mine.finished.finally(() => {
    if (turn === mine) clear();
  });
}

// Paper gets the page itself, never the middle of a turn.
window.addEventListener('beforeprint', landTurn);

// The browser gives a press on a moving page to nobody. It ends the turn here, and its click is aimed
// once more at what is there now.
let missed = false;
window.addEventListener('pointerdown', () => {
  missed = Boolean(turn);
  landTurn();
}, true);
window.addEventListener('click', (event) => {
  if (!missed || !event.detail) return; // detail 0: a click made with the keyboard
  missed = false;
  event.stopImmediatePropagation();
  event.preventDefault();
  document.elementFromPoint(event.clientX, event.clientY)?.dispatchEvent(new MouseEvent('click', event));
}, true);
