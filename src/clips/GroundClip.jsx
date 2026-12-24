import { useId } from 'react';
import { Circuit } from '../CircuitArt.jsx';
import { ClipPlayer } from '../ClipPlayer.jsx';
import { Clock, Question, Ripple, Swap, inOut, mover, push, spring } from './motion.jsx';

const LOOP = [
  [143, 104], [417, 104], [417, 175], [470, 175], [470, 201],
  [417, 201], [417, 297], [336, 297], [208, 297], [143, 297],
];
function along(points, distance) {
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i - 1];
    const [toX, toY] = points[i];
    const length = Math.hypot(toX - x, toY - y);
    if (distance <= length || i === points.length - 1) {
      const part = distance / length;
      return [x + (toX - x) * part, y + (toY - y) * part];
    }
    distance -= length;
  }
}
const pathLength = (points) =>
  points.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]), 0);

// Distances along LOOP: the resistor, inside the LED, where the wire really ends, the spot in the
// gap where the ring stops, and the GND tag. The ring runs past the wire's end into the gap, a
// little beyond the middle so it clears the raised arm.
const AT_RESISTOR = 120;
const AT_LED = 411;
const WIRE_END = 654;
const AT_GAP = 732;
const LOOP_LENGTH = 847;
const TRAIL = `M${LOOP.map((point) => point.join(' ')).join('L')}`;
const ASK_ALPHA = 0.45;
const DONE_ALPHA = 0.32;

// Both ends run on under the 5V and GND tags, so marks enter and leave the loop out of sight.
const CURRENT = [[125, 104], ...LOOP.slice(1, -1), [125, 297]];
const ARROWS = 9;
const ARROW_GAP = pathLength(CURRENT) / ARROWS;
const ARROW_SPEED = 85;
const ARROW_RAMP = 0.5;
// The notch keeps the direction clear while an arrow turns a corner.
const ARROW = 'M-10 -12L13 0L-10 12L-4 0Z';
// Everything except the tags, the resistor body and the lamp body.
const OPEN_WIRE =
  'M-18 -18H558V408H-18Z M0 80H119a24 24 0 0 1 0 48H0Z M0 273H119a24 24 0 0 1 0 48H0Z M202 85H324V123H202Z M452 152H514V224H452Z';

const line = (x) => x;
// How far the current has run after `seconds`: it picks up speed for a moment, then holds.
const travelled = (seconds) =>
  ARROW_SPEED * (seconds < ARROW_RAMP ? seconds ** 2 / (2 * ARROW_RAMP) : seconds - ARROW_RAMP / 2);

function Current({ run, opacity }) {
  const clip = useId();
  const shift = run % ARROW_GAP;
  return (
    <g clipPath={`url(#${clip})`} opacity={opacity}>
      <clipPath id={clip}>
        <path clipRule="evenodd" d={OPEN_WIRE} />
      </clipPath>
      {Array.from({ length: ARROWS }, (_, i) => {
        const at = i * ARROW_GAP + shift;
        const [x, y] = along(CURRENT, at);
        // Two points either side keep the arrowhead turning smoothly through a corner.
        const [backX, backY] = along(CURRENT, at - 8);
        const [aheadX, aheadY] = along(CURRENT, at + 8);
        const angle = (Math.atan2(aheadY - backY, aheadX - backX) * 180) / Math.PI;
        return (
          <path key={i} className="clip-arrow" d={ARROW} transform={`translate(${x} ${y}) rotate(${angle})`} />
        );
      })}
    </g>
  );
}

// A part that has been checked: a small badge on its corner.
const Tick = ({ x, y, show }) =>
  show > 0 && (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * show})`} opacity={show}>
      <circle className="clip-tick" r="13" />
      <path className="clip-tick-check" d="M-5.5 0.5L-1.5 4.5L6 -4.5" />
    </g>
  );

function GroundFrame({ t, left, still }) {
  const move = mover(t, still);
  const glow = useId();

  // The ring is a finger checking the wire, not current: it ends in the gap and asks.
  const ring =
    AT_RESISTOR * move(1, 1, inOut) +
    (AT_LED - AT_RESISTOR) * move(2.35, 1.4, inOut) +
    (AT_GAP - AT_LED) * move(4.1, 1.4, inOut);
  const gone = move(8, 0.12);
  const show = move(0.6, 0.35) - gone;
  const [ringX, ringY] = along(LOOP, ring);

  // The trail follows the ring up to the wire's real end, then completes once the arm lands.
  const done = move(8.3, 0.45);
  const keep = 1 - move(14.7, 0.3);
  const reach = Math.min(ring, WIRE_END) + (LOOP_LENGTH - WIRE_END) * move(8.3, 0.45, line);
  const dash = `${reach} ${LOOP_LENGTH}`;
  const drawn = reach > 0 && keep > 0;

  const closed = t >= 8.3 && t < 14.7;
  // Without motion the arm has no way down, so it changes with the contact.
  const shut = still ? Number(closed) : move(8, 0.3, push) - move(14.7, 0.45, spring);
  const lit = move(8.34, 0.31) - move(14.7, 0.15);
  const current = move(8.36, 0.3) - move(14.7, 0.2);
  // Standing still, the arrows sit where none of them is on a corner.
  const run = still ? 28 : travelled(Math.max(Math.min(t, 14.7) - 8.36, 0));

  const under = (
    <>
      <defs>
        <radialGradient id={glow}>
          <stop className="clip-glow" offset="0" stopOpacity="0.6" />
          <stop className="clip-glow" offset="1" stopOpacity="0" />
        </radialGradient>
      </defs>
      {drawn && (
        <>
          <path
            className="clip-trail clip-trail-ask"
            d={TRAIL}
            pathLength={LOOP_LENGTH}
            strokeDasharray={dash}
            opacity={ASK_ALPHA * (1 - done) * keep}
          />
          <path
            className="clip-trail clip-trail-done"
            d={TRAIL}
            pathLength={LOOP_LENGTH}
            strokeDasharray={dash}
            opacity={DONE_ALPHA * done * keep}
          />
        </>
      )}
      {lit > 0 && <circle cx="486" cy="188" r="62" fill={`url(#${glow})`} opacity={lit} />}
    </>
  );

  const marks = (
    <>
      <Clock t={t} x="8" y="24" />
      {current > 0 && <Current run={run} opacity={current} />}
      <Tick x={326} y={84} show={move(2, 0.25) - gone} />
      <Tick x={514} y={152} show={move(3.75, 0.25) - gone} />
      {show > 0 && <Question x={ringX} y={ringY} left={left} ask={move(5.6, 0.3)} show={show} />}
      <Ripple x={208} y={297} by={move(8.3, 0.5)} />
    </>
  );

  const caption = (
    <Swap
      by={move(8.36, 0.34) - move(14.7, 0.34)}
      from={<tspan className="state-off">ไฟดับ</tspan>}
      to={<tspan className="state-on">กดสวิตช์ · ไฟติด</tspan>}
      x="270"
      y="360"
      fontSize="30"
    />
  );

  // While the switch is shut, slide 10 has the arm in the same place and the current runs over it.
  return (
    <Circuit
      closed={closed}
      shut={shut}
      lit={lit}
      lift={!closed}
      under={under}
      marks={marks}
      caption={caption}
    />
  );
}

export const GroundClip = () => (
  <ClipPlayer label="หาจุดขาดในวงจร LED">{(frame) => <GroundFrame {...frame} />}</ClipPlayer>
);
