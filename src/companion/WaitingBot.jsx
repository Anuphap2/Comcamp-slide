import { useEffect, useRef, useState } from 'react';
import './bot.css';

// Outlines of four M3 Expressive "cookie" shapes: [lobes, depth of the scallops].
const COOKIES = [[12, 0.048], [9, 0.047], [7, 0.055], [6, 0.036]];
const POINTS = 96;

// `mix` says how much of each cookie is in the outline, so any two can melt into each other.
function cookie({ mix, turn }) {
  const points = Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * 2 * Math.PI;
    const radius = COOKIES.reduce((r, [lobes, depth], k) => r + 94 * mix[k] * depth * Math.cos(lobes * angle), 94);
    return [100 + radius * Math.sin(angle + turn), 114 - radius * Math.cos(angle + turn)];
  });
  const middle = (i) => points[i].map((n, axis) => ((n + points[(i + 1) % POINTS][axis]) / 2).toFixed(1)).join(' ');
  const curves = points.map(([x, y], i) => `Q${x.toFixed(1)} ${y.toFixed(1)} ${middle(i)}`);
  return `M${middle(POINTS - 1)}${curves.join('')}Z`;
}
const FIRST = { mix: [1, 0, 0, 0], turn: 0 };
const FIRST_PATH = cookie(FIRST);

// The spring of the M3 loading indicator: stiffness 200, damping ratio 0.6.
const SETTLED = 0.65;
const spring = (seconds) =>
  1 - Math.exp(-8.49 * seconds) * (Math.cos(11.31 * seconds) + 0.75 * Math.sin(11.31 * seconds));

// The cookie behind the robot is the page's loading indicator. While the phone connects it keeps
// changing shape and the robot looks around; once connected it rests and the robot waves.
export function WaitingBot({ connected }) {
  const plate = useRef(null);
  const shape = useRef({ ...FIRST, next: 1 }).current;
  const [act, perform] = useState(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Held here because React empties the ref before it cleans up, and a frame can land in between.
    const path = plate.current;
    const acts = connected ? ['wave', 'left', 'hop', 'right'] : ['left', 'left', 'right', 'right'];
    let count = 0;
    let frame;
    let rest;
    function change() {
      perform(acts[count++ % acts.length]);
      if (connected) rest = setTimeout(perform, 2600, null);
      // Starts from whatever outline is showing, so a new change can cut in on the last one.
      const { mix, turn, next } = shape;
      const began = performance.now();
      shape.next = (next + 1) % COOKIES.length;
      const draw = (now) => {
        const seconds = (now - began) / 1000;
        const done = seconds < SETTLED ? spring(seconds) : 1;
        shape.mix = mix.map((part, i) => part + (Number(i === next) - part) * done);
        shape.turn = turn + 0.7 * done;
        path.setAttribute('d', cookie(shape));
        if (seconds < SETTLED) frame = requestAnimationFrame(draw);
      };
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    }
    change();
    const timer = setInterval(change, connected ? 5000 : 650);
    return () => {
      clearInterval(timer);
      clearTimeout(rest);
      cancelAnimationFrame(frame);
    };
  }, [connected]);

  return (
    <div className="cmp-bot" data-act={act} aria-hidden="true">
      <svg viewBox="0 0 200 214">
        <path className="bot-plate" d={FIRST_PATH} ref={plate} />
        <ellipse className="bot-shadow" cx="100" cy="196" rx="32" ry="5" />
      </svg>
      <svg className="bot-figure" viewBox="0 0 200 214">
        <g className="bot-hop">
          <path className="bot-shell" d="M68 132h64v17a32 32 0 0 1-64 0Z" />
          <path className="bot-shade" d="M68 132h64v9q-32 14-64 0Z" />
          <path className="bot-chest" d="M86 164q3.500-6.500 7 0t7 0 7 0 7 0" />
          <rect className="bot-part" x="38" y="140" width="21" height="33" rx="10.500" transform="rotate(26 48 156)" />
          <g className="bot-hand">
            <g className="bot-wag">
              <rect className="bot-part" x="141.500" y="139.500" width="21" height="33" rx="10.500" transform="rotate(-26 152 156)" />
            </g>
          </g>
          <g className="bot-head">
            <g className="bot-antenna">
              <path className="bot-stem" d="M100 52V28" />
              <g transform="translate(100 16)">
                {!connected && <circle className="bot-ping" r="10" />}
                <g className="bot-tip" key={connected}>
                  {connected
                    ? <path d="M0 12.600C-4.600 8.600-14.400 2.300-14.400-5.300A7.700 7.700 0 0 1 0-8.500 7.700 7.700 0 0 1 14.400-5.300C14.400 2.300 4.600 8.600 0 12.600Z" />
                    : <circle r="10" />}
                </g>
              </g>
            </g>
            <rect className="bot-part" x="22" y="70" width="17" height="44" rx="8.500" />
            <rect className="bot-part" x="161" y="70" width="17" height="44" rx="8.500" />
            <rect className="bot-shell" x="31" y="43" width="138" height="100" rx="45" />
            <rect className="bot-part" x="42" y="54" width="116" height="78" rx="35" />
            <g className="bot-face">
              <g className="bot-calm">
                <g className="bot-eyes">
                  <rect x="67" y="76" width="17" height="28" rx="8.500" />
                  <rect x="116" y="76" width="17" height="28" rx="8.500" />
                </g>
                <path className="bot-line" d="M92 103q8 8 16 0" />
              </g>
              <g className="bot-joy">
                <path className="bot-line" d="M65 95q10.500-16 21 0M114 95q10.500-16 21 0" />
                <path d="M90 102h20q-1 13-10 13t-10-13Z" />
              </g>
              <ellipse className="bot-cheek" cx="59" cy="113" rx="9" ry="5.500" />
              <ellipse className="bot-cheek" cx="141" cy="113" rx="9" ry="5.500" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
