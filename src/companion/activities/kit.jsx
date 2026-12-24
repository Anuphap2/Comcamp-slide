import './kit.css';
import { useState } from 'react';
import { thaiKeep } from '../../thaiWrap.js';

// Down only while a finger, Space or Enter stays on it, like the real push button.
export function HoldButton({ down, onHold, children }) {
  const key = e => e.key === ' ' || e.key === 'Enter';
  return <button type="button" className="wp-btn wp-btn--filled hold-btn" aria-pressed={down}
    onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); onHold(true); }}
    onPointerUp={() => onHold(false)}
    onPointerCancel={() => onHold(false)}
    onKeyDown={e => { if (key(e)) { e.preventDefault(); onHold(true); } }}
    onKeyUp={e => { if (key(e)) onHold(false); }}
    onBlur={() => onHold(false)}
    onContextMenu={e => e.preventDefault()}>{children}</button>;
}

// Pick one of a few. `options` is [[value, text], ...].
export function Segmented({ label, options, value, onChange, disabled }) {
  return <div className="pin-picker" role="group" aria-label={label}>
    {options.map(([key, text]) => <button type="button" key={key} disabled={disabled}
      aria-pressed={key === value} onClick={() => onChange(key)}>{text}</button>)}
  </div>;
}

// A loose part from CircuitArt.jsx on a light card in both themes, so its real colours stay readable.
export function PartCard({ box, children }) {
  return <svg className="part-card" viewBox={box} fontSize="26" fontWeight="600" textAnchor="middle" aria-hidden="true">{children}</svg>;
}

const columns = 'abcdefghij';
const colX = i => 128 + i * 34 + (i > 4 ? 44 : 0);
const rowY = i => 96 + i * 96;

// A push button across the centre gap and its two wires, seen from above with a on the left.
// `rows` are five row numbers; the legs sit in the second and the fourth. `pin` lands on column a
// of the second row, `ground` on column j of the fourth.
export function ButtonWiring({ rows, pin, ground }) {
  const [plugged, plug] = useState(0);
  const [miss, setMiss] = useState(null); // { row, right } of the last wrong strip
  const [down, hold] = useState(false);
  const wires = [
    { name: pin, row: 1, right: false, hole: 'a' + rows[1], leg: 'e' + rows[1] },
    { name: ground, row: 3, right: true, hole: 'j' + rows[3], leg: 'f' + rows[3] },
  ];
  const wire = wires[plugged];
  const done = !wire;

  const tap = (row, right) => {
    if (row !== wire.row || right !== wire.right) return setMiss({ row, right });
    setMiss(null);
    plug(plugged + 1);
  };
  const say = done
    ? down ? `กดอยู่ · ${pin} ต่อถึง GND อ่านได้ LOW` : `ยังไม่กด · ${pin} อ่านได้ HIGH`
    : !miss ? (plugged ? `${wires[0].hole} ต่อถึงขาปุ่ม ${wires[0].leg} แล้ว ` : '') + `แตะแถวที่มีรู ${wire.hole} เพื่อเสียบสาย ${wire.name}`
    : miss.row === wire.row ? `เลขแถวถูกแล้ว แต่รู ${wire.hole} อยู่อีกฝั่งของร่องกลาง`
    : `ตรงนี้คือแถว ${rows[miss.row]} ลองหาเลข ${rows[wire.row]} ทางซ้ายของแผง`;

  return <div className="act bw" data-down={done && down}>
    <figure className="cmp-bb"><svg className="bb-art" viewBox="0 0 606 536" role="group" aria-label={`แผงเสียบแถว ${rows[0]} ถึง ${rows[4]} ปุ่มคร่อมร่องกลาง`}>
      <rect className="bb-body" x="102" y="54" width="402" height="474" rx="28" />
      <rect className="bb-gap" x="291" y="54" width="24" height="474" />
      {wires.slice(0, plugged).map(w => <rect key={w.hole} className="bw-strip" x={w.right ? 320 : 106} y={rowY(w.row) - 22} width="180" height="44" rx="22" />)}
      {miss && <rect key={`${miss.row}${miss.right}`} className="bw-miss" x={miss.right ? 320 : 106} y={rowY(miss.row) - 22} width="180" height="44" rx="22" />}
      {Array.from(columns, (name, i) => <g key={name}>
        <text className="bb-label" x={colX(i)} y="36" textAnchor="middle" fontSize="27" fontWeight="700">{name}</text>
        {rows.map((n, j) => <circle key={n} className="bb-hole" cx={colX(i)} cy={rowY(j)} r="9" />)}
      </g>)}
      {rows.map((n, j) => <text key={n} className="bb-label" x="62" y={rowY(j) + 9} textAnchor="middle" fontSize="27" fontWeight="700">{n}</text>)}
      <path className="bw-legs" d="M264 192V216M342 192V216M264 384V360M342 384V360" />
      <rect className="bw-body" x="245" y="212" width="116" height="152" rx="18" />
      <circle className="bw-cap" cx="303" cy="288" r="42" />
      {plugged > 0 && <path className="bw-wire" pathLength="1" d="M34 62V144H94V192H128" />}
      {plugged > 1 && <path className="bw-wire bw-wire-gnd" pathLength="1" d="M568 446V384H478" />}
      {wires.map((w, i) => <g key={w.name} className={i ? 'bw-tag bw-tag-gnd' : 'bw-tag'} data-on={i <= plugged} transform={i ? 'translate(562 468)' : 'translate(42 40)'}>
        <rect x="-42" y="-24" width="84" height="48" rx="24" />
        <text y="9" textAnchor="middle" fontSize="27" fontWeight="700">{w.name}</text>
      </g>)}
      {!done && rows.flatMap((n, j) => [false, true].map(right => <rect key={`${n}${right}`} className="bb-hit"
        x={right ? 316 : 102} y={rowY(j) - 48} width="188" height="96" role="button" tabIndex={0}
        aria-label={`แถว ${n} ฝั่ง ${right ? 'f ถึง j' : 'a ถึง e'}`} onClick={() => tap(j, right)}
        onKeyDown={e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tap(j, right); } }} />))}
    </svg></figure>
    <p className="act-say" role="status">{thaiKeep(say)}</p>
    {done && <div className="act-row">
      <HoldButton down={down} onHold={hold}>{down ? 'กำลังกด' : 'กดปุ่มค้างไว้'}</HoldButton>
      <button type="button" className="wp-btn wp-btn--tonal" onClick={() => { plug(0); hold(false); }}>ต่อใหม่</button>
    </div>}
  </div>;
}
