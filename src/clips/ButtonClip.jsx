import { useId } from 'react';
import { ButtonSwitch, Lamp, Picture } from '../CircuitArt.jsx';
import { ClipPlayer } from '../ClipPlayer.jsx';
import { Clock, Question, Ripple, Swap, mover, out, push, spring } from './motion.jsx';

const linear = (x) => x;
const clamp = (x) => Math.min(Math.max(x, 0), 1);

// A curtain closes from FADE to REST. From REST on, the picture behind it is the one at t = 0.
const FADE = 15.4;
const REST = 15.7;

// What shows after each moment: [from second, value]. The first entry is the state at rest.
const SWITCH_WORD = [[0, 'ปล่อยปุ่ม'], [4, 'กดปุ่ม'], [12.6, 'ปล่อยปุ่ม']];
const D2_VALUE = [[0, 'HIGH'], [4.1, 'LOW'], [12.7, 'HIGH']];
const CODE_VALUE = [[0, 'HIGH'], [9.65, 'LOW']];
const BADGE = [[0, 'eq'], [4.35, 'q'], [8, 'ne'], [9.85, 'eq'], [12.9, 'ne']];
const LAMP_WORD = [[0, 'ไฟติด'], [4.5, 'ไฟดับ'], [10, 'ไฟติด'], [13.05, 'ไฟดับ']];

// The latest entry, the one before it, and how far the change to it has got.
function latest(events, s, move, length) {
  let i = events.length - 1;
  while (events[i][0] > s) i--;
  return { now: events[i][1], before: events[Math.max(i - 1, 0)][1], by: i ? move(events[i][0], length) : 1 };
}

// The word being compared starts here; the code is monospace, so every letter is one step wide.
const CHAR = 17.4;
const WORD_X = 402.8;
const SELECT = { from: 8.7, length: 0.25 };
const TYPED = [9.05, 9.2, 9.35];
const EDIT_END = 9.5;

// A short swell around the part's own centre, to say "look here".
const swell = (s, from, still) => (still ? 1 : 1 + 0.06 * Math.sin(Math.PI * clamp((s - from) / 0.4)));
const about = (x, y, k) => `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`;

const WORD_CLASS = { HIGH: 'clip-code-text', LOW: 'clip-new-text' };
const D2_CLASS = { HIGH: 'clip-d2-text', LOW: 'clip-d2-text' };
const CHIP_Y = 361;
const CHIP_H = 72;

// A value that rolls like a counter inside its chip: falling goes down, rising goes up.
function Roll({ x, now, before, by, classes }) {
  const clip = useId();
  const sign = now === 'LOW' ? 1 : -1;
  const word = (value, dy) => (
    <text className={classes[value]} x={x + 83} y={411} fontSize="40" fontWeight="700" transform={`translate(0 ${dy})`}>
      {value}
    </text>
  );
  return (
    <g clipPath={`url(#${clip})`}>
      <clipPath id={clip}>
        <rect x={x} y={CHIP_Y} width="166" height={CHIP_H} rx="20" />
      </clipPath>
      {by < 1 && word(before, sign * CHIP_H * by)}
      {word(now, by < 1 ? -sign * CHIP_H * (1 - by) : 0)}
    </g>
  );
}

// One state of the comparison badge. It sits on a ring of the tile colour, above both chips.
function Mark({ kind, show, left }) {
  if (kind === 'q') return <Question x={199} y={397} left={left} show={show} />;
  const equal = kind === 'eq';
  return (
    <g transform={`translate(199 397) scale(${0.85 + 0.15 * show})`} opacity={show}>
      <circle className="clip-badge-ring" r="22" />
      <circle className={equal ? 'clip-eq' : 'clip-ne'} r="22" />
      <path className={equal ? 'clip-eq-bar' : 'clip-ne-bar'} d={equal ? 'M-10 -6H10M-10 6H10' : 'M-10 -6H10M-10 6H10M-8 13L8 -13'} />
    </g>
  );
}

// The tiles are drawn a second time, on top, as the curtain for the jump back to the start.
// Fading the drawing itself would change how its text is smoothed, and the words would flicker.
const TILES = (
  <>
    <rect className="parts-tile" x={-6} y={-6} width={552} height={162} rx={28} />
    <rect className="clip-code" x={-6} y={164} width={552} height={112} rx={28} />
    <rect className="parts-tile" x={-6} y={284} width={552} height={178} rx={28} />
  </>
);

// As large as a lamp with its rays, and not drawn: lit or dark, the lamp keeps its middle when the page turns.
export const LAMP_REACH = <path d="M-65 -65V85H65" fill="none" />;

// Rides on the end of the arm. `lift` raises it clear of the tile, which clips it.
const Finger = ({ lift }) => (
  <g transform={`translate(0 ${-4 - 74 * lift})`}>
    <path className="clip-finger" d="M-17 -130V-17a17 17 0 0 0 34 0V-130Z" />
    <rect className="clip-nail" x="-9" y="-29" width="18" height="21" rx="9" />
  </g>
);

function ButtonFrame({ t, left, still }) {
  const tile = useId();
  const s = t >= REST ? 0 : t;
  const move = mover(s, still);
  const curtain = still || t < FADE ? 0 : t < REST ? (t - FADE) / 0.3 : 1 - out(clamp((t - REST) / 0.3));
  // Behind the curtain nothing can travel: the page then turns plainly.
  const keep = (name) => (curtain ? undefined : name);

  const shut = move(3.7, 0.3, push) - move(12.6, 0.5, spring);
  const lift = 1 - move(3.1, 0.45) + move(12.6, 0.3);
  const press = latest(SWITCH_WORD, s, move, 0.3);
  const lit = 1 - move(4.5, 0.15) + move(10, 0.15) - move(13.05, 0.15);

  const d2 = latest(D2_VALUE, s, move, 0.35);
  const code = latest(CODE_VALUE, s, move, 0.35);
  const badge = latest(BADGE, s, move, 0.3);
  const lampWord = latest(LAMP_WORD, s, move, 0.3);
  const asking = s < 8 ? left : 0;

  const sweep = move(SELECT.from, SELECT.length, linear);
  const typed = TYPED.filter((at) => s >= at).length;
  const marked = typed ? typed * CHAR : sweep * 4 * CHAR;
  // Once the edit is done the selection settles into a chip around the new word.
  const pad = 6 * move(EDIT_END, 0.25);
  const editing = s >= SELECT.from && s < EDIT_END;
  const chars = typed ? 'LOW'.slice(0, typed) : 'HIGH';

  return (
    <Picture
      className="pic"
      box="-6 -6 552 468"
      label={`${press.now} D2 อ่านได้ ${d2.now} โค้ดตรวจหา ${code.now} ${lampWord.now}`}
    >
      <clipPath id={tile}>
        <rect x={-6} y={-6} width={552} height={162} rx={28} />
      </clipPath>
      {TILES}
      <g clipPath={`url(#${tile})`}>
        <ButtonSwitch shut={shut} tip={lift < 1 && <Finger lift={lift} />} />
      </g>
      <Ripple x={332} y={71} by={move(4, 0.5, linear)} />
      <Swap by={press.by} from={press.before} to={press.now} x="270" y="133" fontSize="31" />

      <g data-keep={keep('code')} className="clip-code-text" fontSize="29" fontWeight="500" textAnchor="start">
        {/* Not drawn: the tile, less the rim that pageTurn.js adds and a hair more. The code window of slide 16
            closes to this outline. */}
        <rect x={5} y={175} width={530} height={90} fill="none" />
        <text x="20" y="209">pinMode(2, INPUT_PULLUP);</text>
        {/* One piece at rest, because cutting a line moves its letters by a hair. page-turn.css shows the two
            halves instead while digitalRead(2) travels. */}
        <text className="read-whole" x="20" y="254">if (digitalRead(2) ==</text>
        <text className="read-half" display="none" x="20" y="254">if (<tspan fill="none">digitalRead(2)</tspan> ==</text>
        {marked > 0 && <rect className="clip-new" x={WORD_X - pad} y="225" width={marked + 2 * pad} height="38" rx={2 + pad} />}
        {[...chars].map((c, i) => (
          <text
            key={i}
            className={typed || marked > (i + 0.5) * CHAR ? 'clip-new-text' : undefined}
            fontWeight={typed ? 700 : undefined}
            x={WORD_X + i * CHAR}
            y="254"
          >
            {c}
          </text>
        ))}
        <text x={WORD_X + chars.length * CHAR + 1.5 * pad} y="254">)</text>
        {editing && <rect className="clip-caret" x="-1.5" y="226" width="3" height="36" transform={`translate(${WORD_X + marked} 0)`} />}
      </g>
      {/* The blank at its end is the ; on slide 16. */}
      <text data-keep={keep('read')} className="clip-code-text read-half" display="none" fontSize="29" fontWeight="500" textAnchor="start" x={20 + 4 * CHAR} y="254">
        {'digitalRead(2)\u00a0'}
      </text>

      <text x="105" y="337" fontSize="29">
        D2 อ่านได้
      </text>
      <g transform={about(105, 397, swell(s, 0.8, still))}>
        <rect className="clip-d2" x="22" y={CHIP_Y} width="166" height={CHIP_H} rx="20" />
        <Roll x={22} now={d2.now} before={d2.before} by={d2.by} classes={D2_CLASS} />
      </g>
      <text x="293" y="337" fontSize="29">
        โค้ดตรวจหา
      </text>
      <g transform={about(293, 397, swell(s, 1.2, still))}>
        <rect className="clip-code" x="210" y={CHIP_Y} width="166" height={CHIP_H} rx="20" />
        <rect className="clip-new" x="210" y={CHIP_Y} width="166" height={CHIP_H} rx="20" opacity={code.now === 'LOW' ? code.by : 0} />
        <Roll x={210} now={code.now} before={code.before} by={code.by} classes={WORD_CLASS} />
      </g>

      <g transform={about(199, 397, swell(s, 1.6, still))}>
        {badge.by < 1 && <Mark kind={badge.before} show={1} left={asking} />}
        <Mark kind={badge.now} show={badge.by} left={asking} />
      </g>

      <g transform={about(464, 370, swell(s, 2, still))}>
        <g data-keep={keep('lamp')} transform="translate(464 346) scale(0.72)">
          {LAMP_REACH}
          <Lamp lit={lit} />
        </g>
        <Swap by={lampWord.by} from={lampWord.before} to={lampWord.now} x="464" y="441" fontSize="29" />
      </g>

      {curtain > 0 && <g opacity={curtain}>{TILES}</g>}
      <Clock t={t} x="22" y="30" />
    </Picture>
  );
}

export const ButtonClip = () => (
  <ClipPlayer label="กดปุ่มแล้วไฟดับ ผิดตรงไหน">{(frame) => <ButtonFrame {...frame} />}</ClipPlayer>
);
