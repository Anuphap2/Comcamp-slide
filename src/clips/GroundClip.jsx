import { useId } from 'react';
import { Circuit } from '../CircuitArt.jsx';
import { ClipPlayer } from '../ClipPlayer.jsx';
import { mover, push } from './motion.jsx';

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
// Both ends run on under the 5V and GND tags, so marks enter and leave the loop out of sight.
const CURRENT = [[125, 104], ...LOOP.slice(1, -1), [125, 297]];
const DOTS = 13;
const DOT_GAP = pathLength(CURRENT) / DOTS;
const DOT_SPEED = 80;
// Everything except the tags, the resistor body and the lamp body.
const OPEN_WIRE =
  'M-18 -18H558V408H-18Z M0 80H119a24 24 0 0 1 0 48H0Z M0 273H119a24 24 0 0 1 0 48H0Z M202 85H324V123H202Z M452 152H514V224H452Z';

function Current({ seconds }) {
  const clip = useId();
  return (
    <g clipPath={`url(#${clip})`}>
      <clipPath id={clip}>
        <path clipRule="evenodd" d={OPEN_WIRE} />
      </clipPath>
      {Array.from({ length: DOTS }, (_, i) => {
        const [x, y] = along(CURRENT, i * DOT_GAP + ((seconds * DOT_SPEED) % DOT_GAP));
        return <circle key={i} className="clip-dot" cx={x} cy={y} r="8.5" />;
      })}
    </g>
  );
}

function GroundFrame({ t, still }) {
  const move = mover(t, still);
  const closed = t >= 8.3;
  return <Circuit closed={closed} shut={move(8, 0.3, push)} marks={closed && <Current seconds={t - 8.3} />} />;
}

export const GroundClip = () => (
  <ClipPlayer label="หาจุดขาดในวงจร LED">{(frame) => <GroundFrame {...frame} />}</ClipPlayer>
);
