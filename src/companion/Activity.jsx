import { useState } from 'react';
import { Board3D } from '../board3d/Board3D.jsx';
import { Board3DSheet } from '../board3d/Board3DSheet.jsx';
import { boards } from './boards.js';

const pinGroups = {
  'meet-board': ['USB', 'D2', 'GND', 'A0'],
  'uno-power': ['5V', 'GND', 'GND3'],
  'meet-wifi': ['USB', 'D6', 'D7', 'A0'],
};

function PinFinder({ id }) {
  const keys = pinGroups[id];
  const [selected, select] = useState(keys[0]);
  const [open, setOpen] = useState(false);
  const board = id === 'meet-wifi' ? 'esp' : 'uno';
  const { image, width, height, usb, pins } = boards[board];
  const point = selected === 'USB' ? usb : pins[selected];
  const name = board === 'esp' ? 'NodeMCU ESP8266' : 'Arduino Uno R3';
  const label = key => key === 'GND3' ? 'GND ขวา' : key === 'GND' && id === 'uno-power' ? 'GND ซ้าย' : key;
  const picker = <div className="pin-picker">
    {keys.map(key => <button key={key} aria-pressed={selected === key} onClick={() => select(key)}>{label(key)}</button>)}
  </div>;
  return <section className="finder">
    <div className="finder-head"><strong>{name}</strong><button className="wp-btn wp-btn--tonal" aria-haspopup="dialog" onClick={() => setOpen(true)}>ดู 3D</button></div>
    <div className="finder-photo">
      <img src={image} width={width} height={height} alt={`${name} ตำแหน่ง ${label(selected)}`} />
      <span className="finder-target" style={{ left: `${100 * point.x / width}%`, top: `${100 * point.y / height}%` }} />
    </div>
    {picker}
    {open && <Board3DSheet className="wp-sheet" title={name} onClose={() => setOpen(false)} footer={picker}>
      <Board3D board={board} label={name} touchAction="none" focus={selected}
        pins={[{ key: selected, label: label(selected), color: 'var(--md-sys-color-primary)' }]} />
    </Board3DSheet>}
  </section>;
}

function Breadboard({ rails }) {
  const [active, setActive] = useState('');
  const strip = (key, name) => <button key={key} aria-label={name} aria-pressed={key === active}
    onClick={() => setActive(key)} onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(key); }} />;
  return <div className={`strip-board${rails ? ' has-rails' : ''}`}>
    {rails && <><b>+</b><b>−</b></>}
    <span />
    {['abcde', 'fghij'].map(group => <span className="letters" key={group}>
      {[...group].map(letter => <span key={letter}>{letter}</span>)}
    </span>)}
    {rails && <>{strip('+', 'รางบวก')}{strip('-', 'รางลบ')}</>}
    {[10,11,12,13,14].map(n => <div key={n} className="hole-row">
      <strong>{n}</strong>{strip(`a${n}`, `a${n} ถึง e${n}`)}{strip(`f${n}`, `f${n} ถึง j${n}`)}
    </div>)}
  </div>;
}

function Switch({ digital, initial }) {
  const [down, toggle] = useState(initial);
  return <div className="switch-demo" data-closed={down}>
    <svg viewBox="0 0 320 140" role="img" aria-label={down ? 'สวิตช์ปิดวงจร' : 'สวิตช์เปิดวงจร'}>
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 110V38H62l5 -8 9 16 9 -16 9 16 9 -16 5 8H288V110H211M151 110H108" />
        {down && <path d="M275 66l13 14 13 -14" />}
        <path className="switch-arm" d="M151 110h60" strokeWidth="5" />
        <circle cx="151" cy="110" r="4" /><circle cx="211" cy="110" r="4" />
        {down && <path className="current-trace" pathLength="1" d="M28 110V38H62l5 -8 9 16 9 -16 9 16 9 -16 5 8H288V110H108" />}
      </g>
      <g fill="currentColor" fontSize="14" fontWeight="650" textAnchor="middle">
        <text x="28" y="130">5V</text><text x="85" y="20">{digital ? 'PULLUP' : '330 Ω'}</text><text x="84" y="115">GND</text>
        {digital ? <><circle cx="204" cy="38" r="6"/><text x="204" y="23">D2</text></> : <><circle className="led" cx="204" cy="38" r="14"/><text x="204" y="72">LED</text></>}
      </g>
    </svg>
    <div className="switch-control"><button className="wp-btn wp-btn--filled" aria-pressed={down} onClick={() => toggle(!down)}>{down ? 'ปล่อยปุ่ม' : 'กดปุ่ม'}</button>
      <output>{digital ? (down ? 'D2 · LOW (0 V)' : 'D2 · HIGH (5 V)') : (down ? 'LED ติด' : 'LED ดับ')}</output>
      {digital && <code>digitalRead(2) == LOW → {String(down)}</code>}
    </div>
  </div>;
}

function Light() {
  const [level, change] = useState(500);
  return <label className="light-demo">
    <output>A0 = {level} · {(5 * level / 1023).toFixed(2)} V</output>
    <input type="range" aria-label="จำลองความสว่าง" min="0" max="1023" value={level} onChange={e => change(e.target.valueAsNumber)} />
    <span>มือบัง</span><span>ใต้โคมไฟ</span>
  </label>;
}

function Mixer() {
  const [values, mix] = useState([0, 140, 220]);
  return <div className="mixer">
    <div className="swatch" style={{ backgroundColor: `rgb(${values.join(',')})` }} />
    {values.map((v, i) => <label key={i}>{'RGB'[i]}
      <input type="range" aria-label={'PWM ' + 'RGB'[i]} max="255" value={v}
        onChange={e => mix(values.map((n, j) => i === j ? e.target.valueAsNumber : n))} />
      <output>{v}</output>
    </label>)}
    <pre className="lesson-code"><code>{values.map((v, i) => <span key={i}>analogWrite({9 + i}, <mark>{v}</mark>);{i < 2 && '\n'}</span>)}</code></pre>
  </div>;
}

export function Activity({ id }) {
  if (pinGroups[id]) return <PinFinder id={id} />;
  switch (id) {
    case 'welcome': return <img className="camp-uno" src={boards.uno.image} alt="Arduino Uno R3" />;
    case 'breadboard': case 'power-rails': return <Breadboard rails={id === 'power-rails'} />;
    case 'circuit-path': case 'circuit-closed': case 'digital': case 'sense-button':
      return <Switch digital={id === 'digital' || id === 'sense-button'} initial={id === 'circuit-closed'} />;
    case 'analog-light': return <Light />;
    case 'rgb-pwm': return <Mixer />;
    default: return null;
  }
}
