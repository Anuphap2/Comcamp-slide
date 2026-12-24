import './styles/foundation.css';
import { useId, useState } from 'react';
import { ClipPlayer } from './ClipPlayer.jsx';
import { Syntax, Visual } from './SlideText.jsx';
import { thaiKeep, thaiTree } from './thaiWrap.js';
import { Board3DFigure } from './board3d/SlideBoard3D.jsx';

// 3D hotspots for the photo slides; colours follow the 2D callouts (foundation.css tokens).
const ZONE = 'var(--md-tertiary)';
const HOT = 'var(--md-error)';
const GND = 'var(--md-inverse-surface)';
const BOARD_PINS = [
  { key: 'USB', label: 'USB', color: ZONE },
  { key: 'GND2', label: 'GND', color: ZONE },
  { key: 'D2', label: 'D2', color: ZONE },
  { key: 'D13', label: 'D13', color: ZONE },
  { key: 'A0', label: 'A0', color: ZONE },
  { key: 'A5', label: 'A5', color: ZONE },
];
// Three neighbouring holes: three stem heights so the pills do not stack.
const POWER_PINS = [
  { key: '5V', label: '5V', color: HOT, stem: '0.9em' },
  { key: 'GND', label: 'GND', color: GND, stem: '2.6em' },
  { key: 'GND3', label: 'GND', color: GND, stem: '4.3em' },
];
function Board() {
  const labels = [
    [84, 354, 160, 'USB'],
    [532, 60, 176, 'GND'],
    [804, 60, 250, 'D2–13'],
    [947, 884, 250, 'A0–A5'],
  ];
  return (
    <svg viewBox="0 0 1320 950" role="img" aria-label="Arduino Uno R3 แสดงช่อง USB, ขา Digital D2 ถึง 13, GND และ Analog A0 ถึง A5">
      <defs>
        <clipPath id="uno-board-clip">
          <rect x="190" y="150" width="980" height="645" rx="22" />
        </clipPath>
      </defs>
      <rect className="uno-photo-frame" x="170" y="130" width="1020" height="685" rx="36" />
      <image
        href="./images/uno.webp"
        x="190"
        y="150"
        width="980"
        height="645"
        clipPath="url(#uno-board-clip)"
      />
      <g>
        <path className="uno-call-halo" d="M164 354H385" />
        <path className="uno-call-leader" d="M164 354H385" />
        <path className="uno-call-halo" d="M634 227V60H620" />
        <path className="uno-call-leader" d="M634 227V60H620" />
        <path className="uno-call-halo" d="M804 108V118" />
        <path className="uno-call-leader" d="M804 108V118" />
        <path className="uno-call-halo" d="M648 202V118H960V202" />
        <path className="uno-call-bracket" d="M648 202V118H960V202" />
        <path className="uno-call-halo" d="M947 822V836" />
        <path className="uno-call-leader" d="M947 822V836" />
        <path className="uno-call-halo" d="M870 756V822H1024V756" />
        <path className="uno-call-bracket" d="M870 756V822H1024V756" />
      </g>
      <g>
        <circle className="uno-call-dot" cx="385" cy="354" r="9" />
        <circle className="uno-call-dot" cx="634" cy="227" r="9" />
        <circle className="uno-call-dot" cx="648" cy="202" r="7" />
        <circle className="uno-call-dot" cx="960" cy="202" r="7" />
        <circle className="uno-call-dot" cx="870" cy="756" r="7" />
        <circle className="uno-call-dot" cx="1024" cy="756" r="7" />
      </g>
      {labels.map(([x, y, w, label], i) => (
        <g key={label} className="uno-call" style={{ '--i': i }}>
          <rect className="uno-call-pill" x={x - w / 2} y={y - 48} width={w} height="96" rx="48" />
          <text className="uno-call-text" x={x} y={y + 20}>
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

// Hover (or tap) a hole: a soft yellow band pulses over the 5 holes it shares a metal strip
// with, so the class sees power travel along a row half and stop at the centre gap.
// `compact` (companion phone): starts unlit, taller rows for fingers, the tapped strip stays solid.
export function Strip({ compact = false }) {
  const [on, setOn] = useState(null); // { row, right } of the hovered strip
  const show = (row, right) => () => setOn({ row, right });
  const pitch = compact ? 74 : 50;
  const band = compact ? 56 : 46;
  const mid = (j) => 52 + pitch / 2 + j * pitch;
  return (
    <>
    <svg
      className="bb-art"
      viewBox={`0 0 540 ${72 + 5 * pitch}`}
      role="img"
      aria-label="แถว 12 รู a ถึง e เชื่อมกัน ร่องกลางแยกจาก f ถึง j และแถว 13 ไม่เชื่อมกับแถว 12"
      // Touch fires pointerleave right after the tap: keep the tapped strip lit there.
      onPointerLeave={(e) => e.pointerType !== 'touch' && setOn(null)}
    >
      <rect className="bb-body" x="10" y="46" width="520" height={16 + 5 * pitch} rx="28" />
      <rect className="bb-gap" x="258" y="46" width="24" height={16 + 5 * pitch} />
      {!compact && <rect className="bb-link" x="51" y="154" width="202" height="46" rx="23" />}
      {on && (
        <rect
          key={`${on.row}-${on.right}`}
          className={compact ? 'bb-link' : 'bb-hover'}
          x={on.right ? 287 : 51}
          y={mid(on.row) - band / 2}
          width="202"
          height={band}
          rx={band / 2}
        />
      )}
      {Array.from('abcdefghij', (s, i) => {
        const x = 72 + i * 40 + (i >= 5 ? 36 : 0);
        return (
          <g key={i}>
            <text className="bb-label" x={x} y="31" textAnchor="middle" fontSize="25" fontWeight="700">
              {s}
            </text>
            {[0, 1, 2, 3, 4].map((j) => (
                <circle
                  key={j}
                  className={
                    (compact ? on && j === on.row && i >= 5 === on.right : j === 2 && i < 5)
                      ? 'bb-hole bb-hole-on'
                      : !compact && ((j === 2 && i === 5) || (j === 3 && i === 0))
                        ? 'bb-hole bb-hole-probe'
                        : 'bb-hole'
                  }
                  cx={x}
                  cy={mid(j)}
                  r={compact ? 12 : 10}
                />
            ))}
          </g>
        );
      })}
      {/* One target per 5-hole strip: a whole strip is easier to hit than a single hole. */}
      {[0, 1, 2, 3, 4].flatMap((j) =>
        [false, true].map((right) => (
          <rect
            key={`${j}${right}`}
            className="bb-hit"
            x={right ? 284 : 46}
            y={52 + j * pitch}
            width="210"
            height={pitch}
            tabIndex={0}
            role="button"
            aria-label={`แถว ${10 + j} รู ${right ? 'f ถึง j' : 'a ถึง e'}`}
            onPointerEnter={show(j, right)}
            onPointerDown={show(j, right)}
            onFocus={show(j, right)}
            onClick={show(j, right)}
          />
        )),
      )}
      {[10, 11, 12, 13, 14].map((n, i) => (
        <text className="bb-label" key={n} y={mid(i) + 9} x="22" fontSize="22" fontWeight="700">
          {n}
        </text>
      ))}
    </svg>
    <figcaption className="bb-note">
      {compact ? 'แตะรูไหนก็ได้ รูที่ต่อถึงกันจะสว่าง' : 'รูในแถบเดียวกันต่อถึงกัน ชี้หรือแตะรูอื่นดูได้'}
    </figcaption>
    </>
  );
}

const navy = '#132a43',
  green = '#00685e';
// `pad` grows the viewBox evenly so a tonal tile can bleed past the drawing.
export function Picture({ label, children, h = 390, pad = 0, box, className, onPointerLeave }) {
  return (
    <svg
      onPointerLeave={onPointerLeave}
      viewBox={box ?? `${-pad} ${-pad} ${540 + pad * 2} ${h + pad * 2}`}
      role="img"
      aria-label={label}
      className={className}
      fill={navy}
      fontSize="26"
      fontWeight="600"
      textAnchor="middle"
    >
      {children}
    </svg>
  );
}
// tone: hot = 5V, gnd = GND, sig = signal pin. Colours live in foundation.css.
export function Tag({ x, y, text, tone = 'hot', w = 136 }) {
  return (
    <g className={`tag tag-${tone}`} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-24} rx={24} width={w} height={48} />
      <text y={10}>{text}</text>
    </g>
  );
}
function Power() {
  return (
    <Picture
      className="pic"
      h={345}
      label="ขยายกลุ่ม POWER บนบอร์ด Uno ขา 5V อยู่ถัดจาก 3.3V และมี GND สองรูติดกัน"
    >
      <defs>
        <pattern id="power-photo" patternUnits="userSpaceOnUse" x="13" y="0" width="514" height="265" viewBox="412 454 264 136">
          <image href="./images/uno.webp" width="980" height="645" />
        </pattern>
      </defs>
      <rect x="13" y="0" width="514" height="265" rx="22" fill="url(#power-photo)" />
      {[
        [559, 150, '5V', 'hot'],
        [585, 320, 'GND', 'gnd'],
        [611, 460, 'GND', 'gnd'],
      ].map(([pin, x, name, tone]) => {
        const cx = 13 + ((pin - 412) * 514) / 264;
        const d = `M${cx} 212L${x} 297`;
        return (
          <g key={pin} className={`pin pin-${tone}`}>
            <path className="pin-halo" d={d} />
            <path className="pin-line" d={d} />
            <circle className="pin-dot" cx={cx} cy={212} r={10} />
            <Tag x={x} y={321} text={name} tone={tone} w={130} />
          </g>
        );
      })}
    </Picture>
  );
}
export function Resistor() {
  return (
    <g strokeLinecap="round">
      <path stroke="#6b7786" strokeWidth="7" d="M-90 0H90" />
      <rect x="-60" y="-18" width="120" height="36" rx="12" fill="#edc788" stroke="#ab8547" strokeWidth="2" />
      {['#df6515', '#df6515', '#733820', '#c99723'].map((c, i) => (
        <rect key={i} x={[-42, -24, -6, 32][i]} y="-18" height="36" width="10" fill={c} />
      ))}
    </g>
  );
}
export function Lamp({ lit = false }) {
  return (
    <g>
      {lit && (
        <g stroke="#c74c13" strokeWidth="5" strokeLinecap="round">
          {[0, 40, -40, 80, -80].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0 -48V-65" />
          ))}
        </g>
      )}
      <path d="M-13 85V0H13V60" stroke="#697687" strokeWidth="7" fill="none" />
      <path
        d="M-30 19V-6a30 30 0 0 1 60 0V19Z"
        fill={lit ? '#ff4d0b' : '#b53325'}
        stroke="#8a261e"
        strokeWidth="3"
      />
      <rect x="-35" y="15" width="70" height="10" rx="3" fill="#872a1e" />
      <path
        d="M-18 6V-6q0 -11 10 -16"
        stroke="white"
        opacity=".74"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}
export function Parts({ electric = false }) {
  return electric ? (
    <Picture className="pic" label="หลอด LED ขายาวเป็นขาบวก ขาสั้นเป็นขาลบ และตัวต้านทาน 330 โอห์ม">
      {[0, 274].map((x) => (
        <rect key={x} className="parts-tile" x={x} y="0" width="266" height="390" rx="22" />
      ))}
      <g transform="translate(137 89) scale(1.65)">
        <Lamp />
      </g>
      <text className="mark-pos" x="94" y="232" fontSize="39">
        +
      </text>
      <text x="194" y="196" fontSize="40">
        −
      </text>
      <g transform="translate(393 121) rotate(-45) scale(1.45)">
        <Resistor />
      </g>
      <text x="137" y="295" fontSize="34">
        LED
      </text>
      <text x="137" y="346">
        หลอดไฟ
      </text>
      <text x="393" y="295" fontSize="34">
        330 Ω
      </text>
      <text x="393" y="346">
        ตัวต้านทาน
      </text>
    </Picture>
  ) : (
    <Picture label="สายจัมเปอร์ ปุ่มกดสี่ขา ตัวส่งเสียง และเบรดบอร์ด">
      {[
        [0, 0],
        [274, 0],
        [0, 197],
        [274, 197],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} className="parts-tile" x={x} y={y} width="266" height="193" rx="22" />
      ))}
      <g transform="translate(45 22) scale(0.75)">
        <path d="M39 102Q108 -29 199 93" stroke={green} strokeWidth="12" fill="none" />
        {[
          [37, 104, 29],
          [199, 94, -34],
        ].map(([x, y, a]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
            <rect x="-11" y="-15" width="22" height="35" fill={navy} />
            <path d="M0 20V44" stroke="#667788" strokeWidth="6" />
          </g>
        ))}
      </g>
      <text x="133" y="172">
        สายจัมเปอร์
      </text>
      <g transform="translate(406 78) scale(0.85)">
        <path d="M-72 -25H72M-72 30H72" stroke="#6b7786" strokeWidth="12" />
        <rect x={-52} y={-48} width="104" height="104" rx="11" fill="#24374b" />
        <rect x={-47} y={-43} width="94" height="94" rx="10" fill="#abb8bf" />
        <circle r="38" cy={5} fill="#af7300" />
        <circle r="38" fill="#ffcb36" />
      </g>
      <text x="406" y="172">
        ปุ่มกด
      </text>
      <g transform="translate(133 270) scale(0.8)">
        <path d="M-23 0V65 M23 0V65" stroke="#657482" strokeWidth="7" />
        <rect x="-63" y="-17" width="126" height="62" fill="#111a26" rx="16" />
        <ellipse cy="-20" rx="63" ry="34" fill="#33465a" />
        <ellipse cy="-20" rx="14" ry="9" fill="#060f1c" />
        <text fill="white" x="-33" y="-10">
          +
        </text>
      </g>
      <text x="133" y="368">
        ตัวส่งเสียง
      </text>
      <g transform="translate(407 273) rotate(-90)">
        <svg x="-58" y="-88" width="116" height="176" viewBox="57 55 520 785">
          <image href="./images/breadboard.webp" width="1250" height="920" />
        </svg>
      </g>
      <text x="407" y="368">
        เบรดบอร์ด
      </text>
    </Picture>
  );
}
// Current arrows, 5V → resistor → LED → GND, drawn only when the switch is closed.
const flow = [
  'M164 91l19 13-19 13Z',
  'M375 91l19 13-19 13Z',
  'M404 236h26l-13 19Z',
  'M397 285v24l-20-12Z',
  'M192 285v24l-20-12Z',
];
// Switch arm from its pivot (x, y). Open tip at (dx, dy), closed tip level at `reach`;
// `shut` runs from 0 (open) to 1 (closed).
function armPath(x, y, dx, dy, reach, shut) {
  const angle = Math.atan2(-dy, Math.abs(dx)) * (1 - shut);
  const open = Math.hypot(dx, dy);
  const length = open + (Math.abs(reach) - open) * shut;
  const tipX = x + Math.sign(reach) * length * Math.cos(angle);
  return `M${x} ${y}L${tipX.toFixed(2)} ${(y - length * Math.sin(angle)).toFixed(2)}`;
}
// `shut` moves the arm; `marks` sits on top of the wires.
function Circuit({
  closed,
  shut = closed ? 1 : 0,
  marks = closed && flow.map((d) => <path key={d} className="flow" d={d} />),
}) {
  return (
    <Picture
      className="pic"
      pad={18}
      label={closed ? 'วงจรปิด มีกระแสผ่านตัวต้านทานและ LED กลับถึง GND' : 'วงจรเปิด ขาดทางกลับไป GND'}
    >
      <rect className="parts-tile" x={-18} y={-18} width={576} height={426} rx={28} />
      <Tag x={75} y={104} text="5V" tone="hot" />
      <Tag x={75} y={297} text="GND" tone="gnd" />
      <path className="wire wire-hot" d="M143 104H417V175" />
      <g transform="translate(263 104)">
        <Resistor />
      </g>
      <text x={264} y={60}>
        330 Ω
      </text>
      <g transform="translate(477 188) rotate(90)">
        <Lamp lit={closed} />
      </g>
      <path className="wire wire-gnd" d="M417 201V297H336 M208 297H143" />
      <path
        className={closed ? 'wire wire-on' : 'wire wire-gnd'}
        d={armPath(336, 297, -112, -55, -128, shut)}
      />
      {[208, 336].map((x) => (
        <circle key={x} className="node" cx={x} cy="297" r="10" />
      ))}
      {marks}
      <text className="mark-pos" x="370" y="172" fontSize="32">
        +
      </text>
      <text x="370" y="226" fontSize="32">
        −
      </text>
      <text className={closed ? 'state state-on' : 'state state-off'} x="270" y="360" fontSize="30">
        {closed ? 'กดสวิตช์ · ไฟติด' : 'ไฟดับ'}
      </text>
    </Picture>
  );
}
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
const TO_CONTACT = pathLength(LOOP.slice(0, 8));
// Both ends run on under the 5V and GND tags, so dots enter and leave the loop out of sight.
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
// A finger tracing the wire, not current: one ring that stops at the open contact.
function Finger({ part }) {
  const [x, y] = along(LOOP, TO_CONTACT * part);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle className="clip-ring-halo" r="21" />
      <circle className="clip-ring" r="21" />
    </g>
  );
}
const between = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));
export function GroundClip() {
  return (
    <ClipPlayer label="หาจุดขาดในวงจร LED">
      {({ t, still }) => {
        const closed = t >= 8.35;
        return (
          <Circuit
            closed={closed}
            shut={closed ? 1 : still ? 0 : between(t, 8, 8.35) ** 2}
            marks={
              closed ? <Current seconds={still ? 0 : t - 8.35} />
              : t >= 1 && t < 8 && <Finger part={still ? 1 : between(t, 1, 6)} />
            }
          />
        );
      }}
    </ClipPlayer>
  );
}
// Same hover band as Strip: a rail hole lights its whole rail, a middle hole its 5-hole row half.
const RAIL_X = [103, 131, 188, 219, 250, 281, 312, 368, 399, 430, 461, 492];
// `compact` (companion phone): rails and the left half only, so targets are finger-sized; starts
// unlit, the tapped strip stays solid, and the two tags are dropped (the phone lists them below).
export function Rails({ compact = false }) {
  const [on, setOn] = useState(null); // [column, row] of the hovered hole
  const rows = compact ? 6 : 8;
  const pitch = compact ? 38 : 32;
  const length = rows * pitch;
  const columns = compact ? RAIL_X.slice(0, 7) : RAIL_X;
  const lit = (i, j) =>
    on && (on[0] < 2 ? i === on[0] : j === on[1] && i >= 2 && i < 7 === on[0] < 7);
  return (
    <>
    <Picture
      className="pic bb-art"
      box={compact ? '64 6 276 314' : undefined}
      h={418}
      label="รางบวกและลบต่อยาวตามแนวตั้ง แถวกลางเชื่อมแนวนอนด้านละห้ารู ต่อ 5V ของ Uno เข้าราง + และ GND เข้าราง −"
      onPointerLeave={(e) => e.pointerType !== 'touch' && setOn(null)}
    >
      {/* Shifted down 26 so the + / − signs sit above their rails. */}
      <g transform="translate(0 26)">
      <rect className="bb-body" x="70" y="20" width={compact ? 264 : 452} height={length + 40} rx="24" />
      {!compact && <rect className="bb-gap" x="329" y="20" width="22" height="296" />}
      <path className="rail-pos-line" strokeWidth={6} d={`M82 40V${40 + length}`} />
      <path stroke="#174878" strokeWidth={6} d={`M152 40V${40 + length}`} />
      <text className="mark-pos" x="103" y="10" fontSize="34">
        +
      </text>
      <text fill="#174878" x="131" y="10" fontSize="34">
        −
      </text>
      {[103, 131].map((x, i) =>
        !compact || on?.[0] === i ? (
          <rect
            key={x}
            className={i ? undefined : 'rail-pos'}
            x={x - 11}
            y={38}
            width={22}
            height={length + 2}
            rx={11}
            fill={i ? '#174878' : undefined}
          />
        ) : null,
      )}
      {!compact && <rect className="bb-link" x="176" y="102" width="148" height="28" rx="14" />}
      {on && !compact && on[0] < 2 && (
        <rect key={`rail-${on[0]}`} className="bb-hover" x={RAIL_X[on[0]] - 11} y={38} width={22} height={258} rx={11} />
      )}
      {on && on[0] >= 2 && (
        <rect
          key={`${on[0]}-${on[1]}`}
          className={compact ? 'bb-link' : 'bb-hover'}
          x={on[0] < 7 ? 176 : 356}
          y={38 + on[1] * pitch}
          width="148"
          height={pitch - 4}
          rx={(pitch - 4) / 2}
        />
      )}
      {Array.from({ length: rows }, (_, j) => (
        <g key={j}>
          {columns.map((x, i) => (
            <circle
              key={x}
              className={(compact ? lit(i, j) : i < 2 || (j === 2 && i < 7)) ? 'bb-hole bb-hole-on' : 'bb-hole'}
              cx={x}
              cy={36 + pitch / 2 + j * pitch}
              r={7}
            />
          ))}
        </g>
      ))}
      {/* Targets cover a whole rail or a whole 5-hole row half. */}
      {[
        [0, 0, compact ? 70 : 89, 36, compact ? 47 : 28, length + 8, 'รางบวก'],
        [1, 0, 117, 36, compact ? 55 : 28, length + 8, 'รางลบ'],
        ...Array.from({ length: rows }, (_, j) => [
          [2, j, 172, 36 + j * pitch, compact ? 162 : 156, pitch, `แถว ${j + 1} ซ้าย`],
          ...(compact ? [] : [[7, j, 351, 36 + j * pitch, 157, pitch, `แถว ${j + 1} ขวา`]]),
        ]).flat(),
      ].map(([i, j, x, y, width, height, label]) => {
        const pick = () => setOn([i, j]);
        return (
          <rect
            key={label}
            className="bb-hit"
            x={x}
            y={y}
            width={width}
            height={height}
            tabIndex={0}
            role="button"
            aria-label={label}
            onPointerEnter={pick}
            onPointerDown={pick}
            onFocus={pick}
            onClick={pick}
          />
        );
      })}
      {!compact && (
        <>
          <Tag x={135} y={364} text="Uno 5V → ราง +" tone="hot" w={250} />
          <Tag x={405} y={364} text="GND → ราง −" tone="gnd" w={250} />
        </>
      )}
      </g>
    </Picture>
    <figcaption className="bb-note">
      {compact ? 'แตะรางหรือแถวไหนก็ได้ รูที่ต่อถึงกันจะสว่าง' : 'รูในแถบเดียวกันต่อถึงกัน ชี้หรือแตะรูอื่นดูได้'}
    </figcaption>
    </>
  );
}
function ButtonSwitch({ shut }) {
  return (
    <>
      <Tag x={78} y={71} text="D2" tone="sig" w={112} />
      <Tag x={462} y={71} text="GND" tone="gnd" w={112} />
      <path className="wire wire-gnd" d="M134 71H208 M332 71H406" />
      <path
        className={shut === 1 ? 'wire wire-on' : 'wire wire-gnd'}
        d={armPath(208, 71, 109, -52, 124, shut)}
      />
      {[208, 332].map((x) => (
        <circle key={x} className="node" cx={x} cy={71} r={10} />
      ))}
    </>
  );
}
function ReadButton() {
  return (
    <Picture
      className="pic"
      h={376}
      pad={6}
      label="สายจากขา D2 ผ่านปุ่มลงกราวด์ ปล่อยอ่าน HIGH กดอ่าน LOW"
    >
      {[0, 1].map((down, i) => (
        <g key={i} transform={`translate(0 ${i * 195})`}>
          <rect className="parts-tile" x={-6} y={-6} width={552} height={187} rx={28} />
          <ButtonSwitch shut={down} />
          <text className={down ? 'state state-on' : undefined} x="270" y={152} fontSize="31">
            {down ? 'กดปุ่ม  →  LOW (0)' : 'ปล่อยปุ่ม  →  HIGH (1)'}
          </text>
        </g>
      ))}
    </Picture>
  );
}
// The arm starts down a moment early and touches exactly at 4 and 12 s, when D2 turns LOW.
function buttonArm(t, still) {
  if ((t >= 4 && t < 8) || t >= 12) return 1;
  if (still) return 0;
  // 0.99: contact is already broken at 8 s sharp.
  if (t >= 8 && t < 8.3) return 0.99 * (1 - between(t, 8, 8.3)) ** 2;
  return (t < 8 ? between(t, 3.7, 4) : between(t, 11.7, 12)) ** 2;
}
function ButtonFrame({ t, still }) {
  const shut = buttonArm(t, still);
  const pressed = shut === 1;
  const d2 = pressed ? 'LOW' : 'HIGH';
  const fixed = t >= 8;
  const expected = fixed ? 'LOW' : 'HIGH';
  const lit = d2 === expected;
  // Highlight around the changed word lands from slightly oversize.
  const pop = still || !fixed ? 1 : 1.35 - 0.35 * (1 - (1 - between(t, 8, 8.35)) ** 3);
  return (
    <Picture
      className="pic"
      box="-6 -6 552 468"
      label={`${pressed ? 'กดปุ่ม' : 'ปล่อยปุ่ม'} D2 อ่านได้ ${d2} โค้ดตรวจหา ${expected} ${lit ? 'ไฟติด' : 'ไฟดับ'}`}
    >
      <rect className="parts-tile" x={-6} y={-6} width={552} height={162} rx={28} />
      <ButtonSwitch shut={shut} />
      <text x="270" y="133" fontSize="31">
        {pressed ? 'กดปุ่ม' : 'ปล่อยปุ่ม'}
      </text>

      <rect className="clip-code" x={-6} y={164} width={552} height={112} rx={28} />
      <g className="clip-code-text" fontSize="29" fontWeight="500" textAnchor="start">
        <text x="20" y="209">pinMode(2, INPUT_PULLUP);</text>
        <text x="20" y="254" xmlSpace="preserve">{'if (digitalRead(2) == '}</text>
        <text x={fixed ? 467 : 472.4} y="254">)</text>
      </g>
      <g transform={`translate(${fixed ? 430 : 437.6} 244) scale(${pop})`} fontSize="29">
        {fixed && <rect className="clip-new" x="-34" y="-20" width="68" height="40" rx="10" />}
        <text className={fixed ? 'clip-new-text' : 'clip-code-text'} y="10" fontWeight={fixed ? 700 : 500}>
          {expected}
        </text>
      </g>

      <rect className="parts-tile" x={-6} y={284} width={552} height={178} rx={28} />
      <text x="105" y="337" fontSize="29">
        D2 อ่านได้
      </text>
      <rect className="clip-d2" x="22" y="361" width="166" height="72" rx="20" />
      <text className="clip-d2-text" x="105" y="411" fontSize="40" fontWeight="700">
        {d2}
      </text>
      <text x="293" y="337" fontSize="29">
        โค้ดตรวจหา
      </text>
      <rect className={fixed ? 'clip-new' : 'clip-code'} x="210" y="361" width="166" height="72" rx="20" />
      <text className={fixed ? 'clip-new-text' : 'clip-code-text'} x="293" y="411" fontSize="40" fontWeight="700">
        {expected}
      </text>
      <g transform="translate(464 346) scale(0.72)">
        <Lamp lit={lit} />
      </g>
      <text x="464" y="441" fontSize="29">
        {lit ? 'ไฟติด' : 'ไฟดับ'}
      </text>
    </Picture>
  );
}
export function ButtonClip() {
  return <ClipPlayer label="กดปุ่มแล้วไฟดับ ผิดตรงไหน">{(frame) => <ButtonFrame {...frame} />}</ClipPlayer>;
}
export function Signals() {
  return (
    <Picture label="ตัวรับแสง LDR ตัวหมุนปรับค่า 10 กิโลโอห์ม และตัววัดอุณหภูมิความชื้น DHT11">
      {[0, 184, 368].map((x) => (
        <rect key={x} className="parts-tile" x={x} y="14" width="172" height="362" rx="22" />
      ))}
      <g transform="translate(86 133)">
        <path d="M-24 14V110 M24 14V110" stroke="#748499" strokeWidth="7" />
        <circle r="62" fill="#efe0bf" stroke="#8b5338" strokeWidth="6" />
        <path
          d="M-53 0H-38V27Q-28 43 -20 27V-30Q-10 -46 0 -30V30Q9 46 18 30V-30Q27 -42 36 -28V0H52"
          stroke="#922c17"
          fill="none"
          strokeWidth="7"
        />
      </g>
      <g transform="translate(270 146)">
        <path d="M-32 0V98 M0 0V98 M32 0V98" stroke="#7b8792" strokeWidth="10" />
        <circle r="62" fill="#a8b4bb" stroke="#38444e" strokeWidth="6" />
        <circle r="42" fill={navy} />
        <path d="M0 0L-21 -29" stroke="white" strokeWidth="6" />
      </g>
      <g transform="translate(394 63)">
        <path d="M21 100V180 M60 100V180 M99 100V180" stroke="#444f59" strokeWidth="8" />
        <rect width="120" height="153" rx="6" fill="#152a3c" />
        <rect x="7" y="8" width="106" height="123" fill="#379cdc" />
        {Array.from({ length: 24 }, (_, i) => (
          <rect
            key={i}
            x={15 + 24 * (i % 4)}
            y={16 + 19 * Math.floor(i / 4)}
            width="17"
            height="12"
            fill="#174673"
          />
        ))}
      </g>
      {['LDR', 'ตัวหมุน', 'DHT11'].map((t, i) => (
        <text key={t} x={86 + i * 184} y={322} fontSize="31">
          {t}
        </text>
      ))}
      <text x={270} y={356} fontSize="22" fill="#4a5563">
        10 kΩ
      </text>
    </Picture>
  );
}
function Toolbar() {
  return (
    <Picture
      className="pic"
      h={370}
      label="หน้าจอ Tinkercad Circuits ต่อ 5V ของ Uno ผ่านตัวต้านทาน 330 โอห์มเข้าขายาวของ LED แล้วต่อขาสั้นกลับ GND ยังไม่ได้เริ่มจำลอง"
    >
      <rect className="win" width="540" height="370" rx="22" />
      <path className="win-bar" d="M0 22A22 22 0 0 1 22 0H518A22 22 0 0 1 540 22V56H0Z" />
      <text className="win-title" x="30" y="37" textAnchor="start" fontSize="22" fontWeight="700">
        Tinkercad Circuits
      </text>
      <rect className="win-start" x="330" y="12" width="186" height="32" rx="16" />
      <path className="win-start-icon" d="M349 21v14l12-7Z" />
      <text className="win-start-text" x="370" y="34" textAnchor="start" fontSize="17" fontWeight="700">
        Start Simulation
      </text>
      <rect className="win-usb" x="16" y="196" width="28" height="44" rx="4" />
      <rect className="win-uno" x="30" y="100" width="170" height="236" rx="16" />
      <g className="win-uno-text" fontSize="24" fontWeight="700">
        <text x="96" y="227">UNO R3</text>
        <text x="164" y="149">5V</text>
        <text x="160" y="305">GND</text>
      </g>
      <path className="wire wire-hot" d="M200 140H428V207" />
      <path className="wire wire-gnd" d="M428 233V296H200" />
      <circle className="node node-hot" cx="200" cy="140" r="8" />
      <circle className="node" cx="200" cy="296" r="8" />
      <g transform="translate(300 140)">
        <Resistor />
      </g>
      <text x="300" y="100">
        330 Ω
      </text>
      <g transform="translate(488 220) rotate(90)">
        <Lamp />
      </g>
      <text className="mark-pos" x="386" y="200" fontSize="32">
        +
      </text>
      <text x="386" y="262" fontSize="32">
        −
      </text>
    </Picture>
  );
}
function step(label, title, body, visual, notes, codeFile) {
  return { act: label, title, visual, body, notes, codeFile };
}
export const foundation = {
  'meet-board': step(
    'โจทย์แรก · กริ่งหน้าห้อง',
    'กดปุ่มแล้วกริ่งดัง\nใครเป็นคนสั่ง?',
    <ul className="intro-cues" role="list">
      <li>Uno คือคอมพิวเตอร์เล็ก ๆ ที่ทำตามคำสั่ง</li>
      <li>ลองเป็น Uno ดูพี่แตะโต๊ะ ถ้าเห็นแตะ ให้พูดว่า “กริ๊ง”</li>
    </ul>,
    <Board3DFigure board="uno" pins={BOARD_PINS} ratio="1320 / 950">
      <Board />
    </Board3DFigure>,
    '**09.15–09.18** ให้หยิบ Uno R3 วางบนโต๊ะแห้ง ชี้ครบ 3 โซน: แถวบน DIGITAL 2–13 (ย้ำห้ามใช้ขา 0 กับ 1 เพราะชนสาย USB), แถวล่างซ้าย POWER (5V/GND), แถวล่างขวา ANALOG IN (A0–A5) ชวนเด็กชี้ขา 2, GND และ A0 ด้วยตัวเอง',
  ),
  'kit-basics': step(
    'รับข้อมูล → ตัดสินใจ → สั่งงาน',
    'เปลี่ยนจากคนเล่น\nเป็นอุปกรณ์จริง',
    <ul className="intro-cues" role="list">
      <li>ปุ่มรับการกด → Uno อ่านค่า → ตัวส่งเสียงดัง</li>
      <li>หาแผงเสียบกับสายไว้เชื่อมทั้งสามชิ้น</li>
    </ul>,
    <Parts />,
    '**09.18–09.21** หยิบปุ่มที่มีสี่ขา สายที่มีหัวเข็ม และแผงสีขาว คนหนึ่งชี้ของจริง อีกคนเล่าว่าชิ้นไหนรับคำสั่ง ชิ้นไหนแสดงผล เสียงใน LAB 1 ใช้ Piezo จำลอง หน้าตาของจริงอาจต่างกัน อย่าเพิ่งต่อไฟ',
  ),
  'kit-sensors': step(
    'ข้อมูลเข้า · Input',
    'ถ้าไม่มีคนกดปุ่ม\nอะไรบอกให้กริ่งดังได้?',
    <ul className="intro-cues" role="list">
      <li>ลองตั้งกฎ “ถ้าห้องมืด ให้ส่งเสียง”</li>
      <li>ชิ้นไหนรับแสงได้? แล้วกลับมาใช้ปุ่มกับกริ่งของเรา</li>
    </ul>,
    <Signals />,
    '**09.21–09.23** ชี้ลายคดเคี้ยวของ LDR เทียบกับแกนหมุนและช่องของ DHT11 ให้เด็กเลือกของสำหรับวัดแสงกับปรับเวลา แยกชิ้นส่วนที่ใช้วันนี้ไว้ก่อน ยังไม่ต้องจำขา ภาพใช้ดูรูปร่าง ไม่ใช้เดาลำดับขา',
  ),
  'uno-power': step(
    'ก่อนต่อกริ่ง · ลองให้ไฟติดก่อน',
    'ไฟมาจากไหน\nแล้วกลับทางไหน?',
    <ul className="intro-cues" role="list">
      <li>USB จ่ายไฟให้ Uno เมื่อเสียบสาย</li>
      <li>ขา 5V มีแรงดันสูงกว่า GND อยู่ 5 โวลต์</li>
      <li>ตอนนี้ถอด USB ไว้ แล้วชี้สองขานี้</li>
    </ul>,
    <Board3DFigure board="uno" pins={POWER_PINS} aim="GND" ratio="540 / 345">
      <Power />
    </Board3DFigure>,
    '**09.23–09.26** ชี้กลุ่ม POWER ด้านล่างของ Uno ให้เด็กหาขา 5V ถัดจาก 3.3V และสองรู GND ซึ่งต่อถึงกัน รวมถึง GND แถวบน USB นำไฟจากคอมมาที่บอร์ดและส่งโปรแกรม ขา 5V ใช้จ่ายให้วงจรที่รองรับ 5V เท่านั้น ห้ามต่อ 5V เข้ากับ GND ตรง ๆ และถอด USB ก่อนเปลี่ยนสาย',
  ),
  'led-parts': step(
    'ทดลองด้วยแสงแทนเสียง',
    'จะเห็นได้อย่างไร\nว่ากระแสไหล?',
    <ul className="intro-cues" role="list">
      <li>LED คือหลอดไฟเล็ก ๆ ขายาวเป็นขาบวก</li>
      <li>ต่อผ่านตัวต้านทาน 330 Ω เพื่อจำกัดกระแสไม่ให้หลอดเสีย</li>
    </ul>,
    <Parts electric />,
    '**09.26–09.28** ให้เทียบขา LED ใหม่ที่ยังไม่ถูกตัด ขาสั้นเป็นขาลบ ตัวต้านทานไม่มีขั้ว อธิบายกระแสว่าเป็นการไหลของประจุไฟฟ้า แรงดันเป็นความต่างระหว่างสองจุด ชี้สัญลักษณ์ Ω คือโอห์ม ทดลองด้วยภาพเท่านั้น',
  ),
  'circuit-path': step(
    'วงจรเปิด',
    'ต่อสายเกือบครบ\nทำไมไฟยังดับ?',
    <ul className="intro-cues" role="list">
      <li>
        ใช้นิ้วไล่ทางไฟจาก 5V <span className="nw">ไปให้ถึง GND</span>
      </li>
    </ul>,
    <Circuit closed={false} />,
    '**09.28–09.30** ให้ทุกคนชี้ช่องว่างที่สวิตช์ก่อนเฉลย ถามว่าต้องทำอย่างไรให้มีทางกลับถึง GND ภาพนี้เป็นวงจรตัวอย่างสำหรับอธิบายเท่านั้น ยังไม่ต้องต่อบนโต๊ะ',
  ),
  'circuit-closed': step(
    'วงจรปิด',
    'กดสวิตช์แล้ว\nอะไรเปลี่ยนไป?',
    <ul className="intro-cues" role="list">
      <li>สวิตช์เชื่อมทางกลับถึง GND กระแสจึงไหลครบวงและ LED ติด</li>
      <li className="caution">ห้ามต่อสายจาก 5V ตรงไป GND</li>
    </ul>,
    <Circuit closed />,
    '**09.30–09.32** สลับย้อนหน้าหนึ่งครั้งให้เห็นว่ามีแค่สวิตช์กับหลอดที่เปลี่ยน ย้ำว่าต้องผ่านอุปกรณ์และตัวต้านทาน การลัดวงจรด้วยสายเปล่าทำให้กระแสสูงจนเสียหาย ถอด USB ก่อนแก้สาย ให้พี่ตรวจก่อนเสียบ',
  ),
  'ground-clip': step(
    'ลองหาจุดขาด · คลิป 16 วินาที',
    'มีทั้งหลอดและตัวต้านทาน\nทำไมไฟยังดับ?',
    <ul className="intro-cues" role="list">
      <li>ไล่จาก 5V ผ่านหลอดไปหา GND</li>
      <li>หยุดที่วินาที 7 ชี้จุดที่ขาด แล้วทายว่าจะแก้อย่างไร</li>
    </ul>,
    <GroundClip />,
    'หยุดก่อนวินาทีที่ 8 ไล่จาก 5V ผ่านตัวต้านทานและ LED ไป GND แล้วเล่นต่อให้เห็นสวิตช์ปิดครบวง ถอด USB ก่อนแก้สายทุกครั้ง ในรูปเราเห็นเส้นทางครบ แต่บนแผงจริงมีทางเชื่อมซ่อนอยู่ใต้รู ลองดูว่ารูไหนถึงกัน',
  ),
  breadboard: step(
    'จากรูปวงจรสู่แผงเสียบ',
    'สองรูไหนต่อถึงกัน\nโดยไม่ต้องใช้สาย?',
    <ul className="intro-cues" role="list">
      <li>ใต้แผงมีแถบโลหะเชื่อมรูเป็นกลุ่ม</li>
      <li>เริ่มที่ a12 แล้วลองทายว่า e12, f12 หรือ a13 อยู่กลุ่มเดียวกัน</li>
    </ul>,
    <Strip />,
    '**09.32–09.35** ดูตัวอักษรแล้วค่อยหาเลขแถว ให้ทุกคนชี้ a12 และ e12 บนแผงจริง ชี้ f12 และ a13 สองรูนี้ไม่ถึง a12 แถวเดียวกันต้องอยู่ด้านเดียวกันด้วย',
  ),
  'power-rails': step(
    'รางไฟบนแผง',
    'รางยาวข้างแผง\nมีไฟเองไหม?',
    <ul className="intro-cues" role="list">
      <li>
        ชี้ <span className="nw">ราง +</span> กับ <span className="nw">ราง −</span> บนแผงจริง
      </li>
      <li className="caution">
        ห้ามต่อ <span className="nw">ราง +</span> เข้ากับ <span className="nw">ราง −</span>
      </li>
    </ul>,
    <Rails />,
    '**09.35–09.37** แผงเปล่าไม่มีไฟ ชี้รางทั้งสองโดยยังไม่เสียบ USB บางรุ่นรางขาดช่วงกลาง ใช้ช่วงเดียวกันที่พี่ตรวจแล้ว อย่าต่อรางสองสีเข้าหากัน สีเป็นเพียงเครื่องหมายกำกับ ตำแหน่งจริงให้ดูบนแผง',
  ),
  'sense-button': step(
    'กลับมาที่กริ่ง · อ่านปุ่ม',
    'Uno รู้ได้อย่างไร\nว่าเรากดปุ่ม?',
    <ul className="intro-cues" role="list">
      <li>D2 เป็นขารับสัญญาณ ต่อปุ่มระหว่าง D2 กับ GND</li>
      <li>ตั้ง INPUT_PULLUP ให้บอร์ดดึงค่าไว้ที่ 1</li>
      <li>ปล่อยได้ HIGH (1) กดได้ LOW (0)</li>
    </ul>,
    <ReadButton />,
    '**09.32–09.36** เคลียร์จุดที่มือใหม่สับสนบ่อยที่สุด: วงจร LED คือ Output ที่ต้องมี 5V + ตัวต้านทาน ส่วนปุ่มกดคือ Input ที่ต่อแค่ D2 → ปุ่ม → GND ไม่ต้องต่อ 5V เพราะข้างใน Uno มีตัวต้านทานดึงขึ้น (INPUT_PULLUP) ให้อยู่แล้ว ปล่อยได้ 1 กดได้ 0 ให้ทุกคนชูนิ้ว 1 และกำมือเป็น 0 ตามจังหวะกด',
  ),
  'first-path': step(
    'โค้ดคือคำสั่งที่บอร์ดทำตาม',
    'จะรู้ได้อย่างไร\nว่า Uno กำลังทำงาน?',
    <ul className="intro-cues" role="list">
      <li>ให้ Uno ส่งข้อความมาที่คอมก่อนต่อกริ่ง</li>
      <li>setup() ทำครั้งเดียว พิมพ์ชื่อ</li>
      <li>loop() ทำซ้ำ พิมพ์ READY แล้วรอ 1 วินาที</li>
    </ul>,
    <div className="code-stack">
      <pre className="safe-zone">
        <Syntax marks={['"COMCAMP"', '1000']}>{'const char* MY_NAME = "COMCAMP";\nconst int WAIT_MS = 1000;'}</Syntax>
      </pre>
      <pre>
        <Syntax>
          {'void setup() {\n  Serial.begin(9600);\n  Serial.println(MY_NAME);\n}\nvoid loop() {\n  Serial.println("READY");\n  delay(WAIT_MS);\n}'}
        </Syntax>
      </pre>
    </div>,
    '**09.36–09.40** ปูโครงหลักของทุกแล็บในค่าย: setup ทำงานครั้งเดียว และ loop วนรับค่า → ตัดสินใจ → สั่งงาน ชี้กรอบด้านบนที่น้องแก้เป็นชื่อเล่นตัวเองได้โดยไม่ทำให้โค้ดพัง ให้คนหนึ่งเป็น setup พูดชื่อตัวเอง อีกคนเป็น loop พูด READY ทุกวินาที',
    'FirstBoot.ino',
  ),
  'code-basics': step(
    'จากข้อความเดิมทุกครั้ง → ข้อความตามปุ่ม',
    'ถ้ากดให้พิมพ์ DOWN\nถ้าปล่อยให้พิมพ์ UP',
    <ul className="intro-cues" role="list">
      <li>digitalRead(2) อ่านขา D2 ได้ 0 หรือ 1 เครื่องหมาย = เก็บค่าไว้ใน btn</li>
      <li>int เก็บจำนวนเต็ม ส่วน bool เก็บจริงหรือเท็จ</li>
      <li>== ใช้เทียบค่า ถ้าจริงทำตาม if ถ้าเท็จทำตาม else</li>
    </ul>,
    <pre marks={['int', 'bool', 'if']}>
      {'int btn = digitalRead(2);\nbool pressed = (btn == LOW);\n\nif (pressed) {\n  Serial.println("DOWN");\n} else {\n  Serial.println("UP");\n}'}
    </pre>,
    '**09.40–09.43** ปูพื้นฐานโค้ดสั้น ๆ 3 นาทีสำหรับมือใหม่ที่ไม่เคยเขียน C มาก่อน ย้ำความต่างระหว่าง = (ใส่ค่าลงกล่อง) กับ == (ถามว่าเท่ากันไหม) และชี้ว่าทุกแล็บในค่ายใช้แค่ 3 โครงสร้างนี้ซ้ำกันทั้งหมด',
  ),
  'button-clip': step(
    'เปลี่ยนผลลัพธ์จากข้อความเป็นแสง',
    'อยากให้กดแล้วไฟติด\nทำไมได้ผลกลับกัน?',
    <ul className="intro-cues" role="list">
      <li>ใช้ปุ่มเดิม แต่เปลี่ยนจากพิมพ์ DOWN เป็นเปิดไฟ</li>
      <li>หยุดที่วินาที 7 เทียบค่าที่ D2 อ่านได้กับค่าที่โค้ดตรวจ</li>
    </ul>,
    <ButtonClip />,
    'หยุดก่อนวินาทีที่ 8 ให้เด็กทาย แล้วเล่นต่อเพื่อเฉลย ถ้าต้องการให้ไฟติดเฉพาะตอนกด ใช้ if (digitalRead(2) == LOW) แล้วสั่งดับใน else ลองทายผลเมื่อปล่อยอีกครั้ง',
  ),
  'tinkercad-demo': step(
    'ออกแบบร่วมกันบน Tinkercad',
    'ถ้ากดค้างไว้หนึ่งครั้ง\nบอร์ดจะอ่านได้กี่รอบ?',
    <ul className="intro-cues" role="list">
      <li>ลองถอด GND แล้วต่อกลับ จากนั้นกดค้างไว้แล้วดูค่าที่อ่านซ้ำ</li>
      <li>
        ดูบน{' '}
        <a href="https://www.tinkercad.com/" target="_blank" rel="noopener">
          Tinkercad
        </a>{' '}
        จอใหญ่ · ไม่ต้องล็อกอินเอง
      </li>
    </ul>,
    <Toolbar />,
    '**09.43–09.55** วิทยากรต่อวงจรจำลองบน Tinkercad ฉายจอใหญ่และถามให้น้องช่วยทายทีละขั้น (ไม่ต้องเสียเวลาให้น้อง 20–30 คนล็อกอินเอง) ทดลองตัด GND และกลับขา LED ให้เห็นผลจริงบนจอ แล้วเข้าสู่ LAB 1 ต่อปุ่มใน Tinkercad',
  ),
};
export function Foundation({ id, lesson }) {
  return (
    <>
      <div className="intro-label">
        พื้นฐาน {Object.keys(foundation).indexOf(id) + 1} / {thaiKeep(lesson.act)}
      </div>
      <div className="intro-stage">
        <h1 id={'heading-' + id}>{thaiKeep(lesson.title)}</h1>
        <div className="intro-explain">{thaiTree(lesson.body)}</div>
        <figure><Visual element={lesson.visual} /></figure>
      </div>
    </>
  );
}
