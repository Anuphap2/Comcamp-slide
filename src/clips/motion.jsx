// Shared by the clips on slides 11 and 17. Every frame is worked out from the time alone,
// so the clip can stop anywhere and the loop has no seam.

// The deck's own cubic-bezier(0.16, 1, 0.3, 1), for things that arrive or change state.
export const out = (x) => (x === 1 ? 1 : 1 - 2 ** (-10 * x));
// Travelling along the picture, even enough for a class to follow.
export const inOut = (x) => x * x * (3 - 2 * x);
// A switch arm being pushed gathers speed until it hits the contact.
export const push = (x) => x * x;
// A switch arm let go flies past its rest position and settles.
export const spring = (x) => (x === 1 ? 1 : 1 - Math.exp(-6 * x) * Math.cos(10 * x));

// move(from, length, curve) says how much of a move is done, 0 to 1.
// Reduced motion skips straight to the end of each move.
export const mover = (t, still) => (from, length, curve = out) =>
  still ? Number(t >= from) : curve(Math.min(Math.max((t - from) / length, 0), 1));

// The question both clips wait at: the ring drains (`left` 1 to 0) while the class thinks.
// With `ask` at 0 it is only a ring, for pointing.
export function Question({ x, y, left = 1, ask = 1, show = 1 }) {
  // A full ring is not dashed: the ends of a dash leave a hairline where they meet.
  const dash = left < 1 ? `${left} 1` : undefined;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * show})`} opacity={show}>
      <circle className="clip-halo" r="22" />
      <circle className="clip-disc" r="22" opacity={ask} />
      <circle className="clip-ring-track" r="22" />
      <circle className="clip-ring" r="22" pathLength="1" strokeDasharray={dash} transform="rotate(-90)" />
      <text className="clip-q" y="11" fontSize="31" fontWeight="700" opacity={ask}>?</text>
    </g>
  );
}

// The second the clip is at. The speaker scripts say where to stop by this number.
export const Clock = ({ t, x, y }) => (
  <text className="clip-time" x={x} y={y} textAnchor="start">
    วินาที {Math.floor(t)}
  </text>
);

// Words that change: the old ones leave upwards before the new ones arrive. `by` runs 0 to 1.
export function Swap({ by, from, to, ...text }) {
  const away = by < 0.5 ? -2 * by : 2 - 2 * by;
  return (
    <text {...text} opacity={1 - Math.abs(away)} transform={`translate(0 ${8 * away})`}>
      {by < 0.5 ? from : to}
    </text>
  );
}

// One ring that spreads from a contact at the moment it touches.
export const Ripple = ({ x, y, by }) =>
  by > 0 && by < 1 && <circle className="clip-ripple" cx={x} cy={y} r={10 + 28 * by} opacity={1 - by} />;
