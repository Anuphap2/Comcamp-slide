// Drawings shared by the slides (Foundation.jsx) and the phone companion. Keep deck text out of this
// file: phones download all of it.
import './styles/circuit-art.css';
import { memo, useState } from 'react';

const navy = '#132a43',
  green = '#00685e';
// `pad` grows the viewBox evenly so a tonal tile can bleed past the drawing. `keep`: see pageTurn.js.
export function Picture({ label, children, h = 390, pad = 0, box, className, keep, onPointerLeave }) {
  return (
    <svg
      data-keep={keep}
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
// The parts inside a playing clip are memoised: only what moved is drawn again each frame.
// tone: hot = 5V, gnd = GND, sig = signal pin. Colours live in circuit-art.css.
export const Tag = memo(function Tag({ x, y, text, tone = 'hot', w = 136 }) {
  return (
    <g className={`tag tag-${tone}`} transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-24} rx={24} width={w} height={48} />
      <text y={10}>{text}</text>
    </g>
  );
});
export const Resistor = memo(function Resistor() {
  return (
    <g strokeLinecap="round">
      <path stroke="#6b7786" strokeWidth="7" d="M-90 0H90" />
      <rect x="-60" y="-18" width="120" height="36" rx="12" fill="#edc788" stroke="#ab8547" strokeWidth="2" />
      {['#df6515', '#df6515', '#733820', '#c99723'].map((c, i) => (
        <rect key={i} x={[-42, -24, -6, 32][i]} y="-18" height="36" width="10" fill={c} />
      ))}
    </g>
  );
});
// `lit` is true or false, or a brightness between 0 and 1 while a clip fades the lamp.
export const Lamp = memo(function Lamp({ lit = false }) {
  const power = Number(lit);
  return (
    <g>
      {power > 0 && (
        <g stroke="#c74c13" strokeWidth="5" strokeLinecap="round" opacity={power < 1 ? power : undefined}>
          {[0, 40, -40, 80, -80].map((a) => (
            <path key={a} transform={`rotate(${a})`} d={`M0 -48V${-48 - 17 * power}`} />
          ))}
        </g>
      )}
      <path d="M-13 85V0H13V60" stroke="#697687" strokeWidth="7" fill="none" />
      <path
        d="M-30 19V-6a30 30 0 0 1 60 0V19Z"
        fill={power === 1 ? '#ff4d0b' : power ? `color-mix(in srgb, #ff4d0b ${power * 100}%, #b53325)` : '#b53325'}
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
});

// Loose parts without a frame of their own: place each inside a <g transform> in a Picture.
export const JumperWire = () => (
  <>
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
  </>
);
export const PushButton = () => (
  <>
    <path d="M-72 -25H72M-72 30H72" stroke="#6b7786" strokeWidth="12" />
    <rect x={-52} y={-48} width="104" height="104" rx="11" fill="#24374b" />
    <rect x={-47} y={-43} width="94" height="94" rx="10" fill="#abb8bf" />
    <circle r="38" cy={5} fill="#af7300" />
    <circle r="38" fill="#ffcb36" />
  </>
);
export const Buzzer = () => (
  <>
    <path d="M-23 0V65 M23 0V65" stroke="#657482" strokeWidth="7" />
    <rect x="-63" y="-17" width="126" height="62" fill="#111a26" rx="16" />
    <ellipse cy="-20" rx="63" ry="34" fill="#33465a" />
    <ellipse cy="-20" rx="14" ry="9" fill="#060f1c" />
    <text fill="white" x="-33" y="-10">
      +
    </text>
  </>
);
export const Breadboard = () => (
  <svg x="-58" y="-88" width="116" height="176" viewBox="57 55 520 785">
    <image href="./images/breadboard.webp" width="1250" height="920" />
  </svg>
);
export const LightSensor = () => (
  <>
    <path d="M-24 14V110 M24 14V110" stroke="#748499" strokeWidth="7" />
    <circle r="62" fill="#efe0bf" stroke="#8b5338" strokeWidth="6" />
    <path
      d="M-53 0H-38V27Q-28 43 -20 27V-30Q-10 -46 0 -30V30Q9 46 18 30V-30Q27 -42 36 -28V0H52"
      stroke="#922c17"
      fill="none"
      strokeWidth="7"
    />
  </>
);
export const Knob = () => (
  <>
    <path d="M-32 0V98 M0 0V98 M32 0V98" stroke="#7b8792" strokeWidth="10" />
    <circle r="62" fill="#a8b4bb" stroke="#38444e" strokeWidth="6" />
    <circle r="42" fill={navy} />
    <path d="M0 0L-21 -29" stroke="white" strokeWidth="6" />
  </>
);
export const Dht11 = () => (
  <>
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
  </>
);

// Current arrows, 5V → resistor → LED → GND, drawn only when the switch is closed.
const flow = [
  'M164 91l19 13-19 13Z',
  'M375 91l19 13-19 13Z',
  'M404 236h26l-13 19Z',
  'M397 285v24l-20-12Z',
  'M192 285v24l-20-12Z',
];
// A switch arm: how far it is raised and how long it is. Open tip at (dx, dy) from the hinge,
// closed tip level at `reach`; `shut` runs from 0 (open) to 1 (closed).
function armAt(dx, dy, reach, shut) {
  const open = Math.hypot(dx, dy);
  return { angle: Math.atan2(-dy, Math.abs(dx)) * (1 - shut), length: open + (Math.abs(reach) - open) * shut };
}
function armTip(x, y, dx, dy, reach, shut) {
  const { angle, length } = armAt(dx, dy, reach, shut);
  const tipX = x + Math.sign(reach) * length * Math.cos(angle);
  return `${tipX.toFixed(2)} ${(y - length * Math.sin(angle)).toFixed(2)}`;
}
// `shut` moves the arm and `lit` dims the lamp. `under` lies below the wires, `marks` on top of
// them, and `caption` takes the place of the words at the bottom. `lift` lets the arm move by itself
// when the page turns (pageTurn.js); on the way it covers `marks`.
export function Circuit({
  closed,
  shut = closed ? 1 : 0,
  lit = closed,
  lift = true,
  under,
  marks = closed && flow.map((d) => <path key={d} className="flow" d={d} />),
  caption = (
    <text className={closed ? 'state state-on' : 'state state-off'} x="270" y="360" fontSize="30">
      {closed ? 'กดสวิตช์ · ไฟติด' : 'ไฟดับ'}
    </text>
  ),
}) {
  const arm = armAt(-112, -55, -128, shut);
  return (
    <Picture
      className="pic"
      keep="circuit"
      pad={18}
      label={closed ? 'วงจรปิด มีกระแสผ่านตัวต้านทานและ LED กลับถึง GND' : 'วงจรเปิด ขาดทางกลับไป GND'}
    >
      <rect className="parts-tile" x={-18} y={-18} width={576} height={426} rx={28} />
      {under}
      <Tag x={75} y={104} text="5V" tone="hot" />
      <Tag x={75} y={297} text="GND" tone="gnd" />
      <path className="wire wire-hot" d="M143 104H417V175" />
      <g data-keep="resistor" transform="translate(263 104)">
        <Resistor />
      </g>
      <text x={264} y={60}>
        330 Ω
      </text>
      <g data-keep="led" transform="translate(477 188) rotate(90)">
        <Lamp lit={lit} />
      </g>
      <path className="wire wire-gnd" d="M417 201V297H336 M208 297H143" />
      <path
        data-keep={lift ? 'arm' : undefined}
        data-lift=""
        className={closed ? 'wire wire-on' : 'wire wire-gnd'}
        transform={`translate(336 297) rotate(${(arm.angle * 180) / Math.PI})`}
        d={`M0 0H${-arm.length}`}
      />
      <g data-keep={lift ? 'contacts' : undefined} data-lift="">
        {[208, 336].map((x) => (
          <circle key={x} className="node" cx={x} cy="297" r="10" />
        ))}
      </g>
      {marks}
      <text className="mark-pos" x="370" y="172" fontSize="32">
        +
      </text>
      <text x="370" y="226" fontSize="32">
        −
      </text>
      {caption}
    </Picture>
  );
}
// The push button as a switch between D2 and GND. `shut` as in Circuit; `tip` rides on the end of the arm.
export function ButtonSwitch({ shut, tip }) {
  const end = armTip(208, 71, 109, -52, 124, shut);
  return (
    <>
      <Tag x={78} y={71} text="D2" tone="sig" w={112} />
      <Tag x={462} y={71} text="GND" tone="gnd" w={112} />
      <path className="wire wire-gnd" d="M134 71H208 M332 71H406" />
      <path
        className={shut === 1 ? 'wire wire-on' : 'wire wire-gnd'}
        d={`M208 71L${end}`}
      />
      {[208, 332].map((x) => (
        <circle key={x} className="node" cx={x} cy={71} r={10} />
      ))}
      {tip && <g transform={`translate(${end})`}>{tip}</g>}
    </>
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
  const holeX = (i) => 72 + i * 40 + (i >= 5 ? 36 : 0);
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
      <rect data-keep="board-body" className="bb-body" x="10" y="46" width="520" height={16 + 5 * pitch} rx="28" />
      <rect data-keep="board-gap" className="bb-gap" x="258" y="46" width="24" height={16 + 5 * pitch} />
      {!compact && <rect data-keep="board-row" className="bb-link" x="51" y="154" width="202" height="46" rx="23" />}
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
      {Array.from('abcdefghij', (s, i) => (
        <text key={s} className="bb-label" x={holeX(i)} y="31" textAnchor="middle" fontSize="25" fontWeight="700">
          {s}
        </text>
      ))}
      <g data-keep="board-holes">
        {Array.from({ length: 10 }, (_, i) =>
          [0, 1, 2, 3, 4].map((j) => (
            <circle
              key={`${i}-${j}`}
              className={
                (compact ? on && j === on.row && i >= 5 === on.right : j === 2 && i < 5)
                  ? 'bb-hole bb-hole-on'
                  : !compact && ((j === 2 && i === 5) || (j === 3 && i === 0))
                    ? 'bb-hole bb-hole-probe'
                    : 'bb-hole'
              }
              cx={holeX(i)}
              cy={mid(j)}
              r={compact ? 12 : 10}
            />
          )),
        )}
      </g>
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
    <figcaption data-keep="board-note" className="bb-note">
      {compact ? 'แตะรูไหนก็ได้ รูที่ต่อถึงกันจะสว่าง' : 'รูในแถบเดียวกันต่อถึงกัน ชี้หรือแตะรูอื่นดูได้'}
    </figcaption>
    </>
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
  // The five rows Strip shows, and the rest of the board: a separate group each, for the page turn.
  const holes = (inStrip) =>
    Array.from({ length: rows }, (_, j) =>
      columns.map(
        (x, i) =>
          (i >= 2 && j < 5) === inStrip && (
            <circle
              key={`${i}-${j}`}
              className={(compact ? lit(i, j) : i < 2 || (j === 2 && i < 7)) ? 'bb-hole bb-hole-on' : 'bb-hole'}
              cx={x}
              cy={36 + pitch / 2 + j * pitch}
              r={7}
            />
          ),
      ),
    );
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
      <rect
        data-keep="board-body"
        className="bb-body"
        x="70"
        y="20"
        width={compact ? 264 : 452}
        height={length + 40}
        rx="24"
      />
      {!compact && <rect data-keep="board-gap" className="bb-gap" x="329" y="20" width="22" height="296" />}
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
      {!compact && (
        <rect data-keep="board-row" className="bb-link" x="176" y="102" width="148" height="28" rx="14" />
      )}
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
      <g data-keep="board-holes">{holes(true)}</g>
      {holes(false)}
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
    <figcaption data-keep="board-note" className="bb-note">
      {compact ? 'แตะรางหรือแถวไหนก็ได้ รูที่ต่อถึงกันจะสว่าง' : 'รูในแถบเดียวกันต่อถึงกัน ชี้หรือแตะรูอื่นดูได้'}
    </figcaption>
    </>
  );
}
