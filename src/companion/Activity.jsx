import { RuleDemo } from '../RuleDemo.jsx';
import { useEffect, useRef, useState } from 'react';
import { Board3D } from '../board3d/Board3D.jsx';
import { Board3DSheet } from '../board3d/Board3DSheet.jsx';
import { boards } from './boards.js';
import { Strip, Rails } from '../Foundation.jsx';
import { thaiKeep } from '../thaiWrap.js';

const pinGroups = {
  'meet-board': ['USB', 'D2', 'GND', 'A0'],
  'uno-power': ['5V', 'GND', 'GND3'],
  'meet-wifi': ['USB', 'D6', 'D7', 'A0'],
};

// Elapsed time comes from timestamps, so sleep, reload and leaving the slide cannot stop the clock.
export function PitchTimer({ parts, saved, onSave }) {
  const total = parts.reduce((sum, [seconds]) => sum + seconds, 0) * 1000;
  const spent = saved?.spent ?? 0;
  const startedAt = saved?.startedAt ?? null;
  const read = () => Math.min(total, spent + (startedAt ? Math.max(0, Date.now() - startedAt) : 0));
  const [, redraw] = useState(0);
  const elapsed = read();
  const finished = elapsed >= total;
  const running = startedAt != null && !finished;
  let end = 0;
  let index = 0;
  for (; index < parts.length; index++) {
    end += parts[index][0] * 1000;
    if (elapsed < end) break;
  }
  const current = Math.min(index, parts.length - 1);
  const [seconds, name] = parts[current];
  const left = finished ? 0 : Math.ceil((end - elapsed) / 1000);

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => redraw(n => n + 1);
    const timer = setInterval(tick, 200);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running]);

  // Buzz only at a change seen live, never when catching up after sleep or a return to the slide.
  const seen = useRef({ step: index, at: Date.now() });
  useEffect(() => {
    const before = seen.current;
    seen.current = { step: index, at: Date.now() };
    if (index === before.step + 1 && startedAt && Date.now() - before.at < 1500
      && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(200);
  });

  const toggle = () => onSave(
    running ? { startedAt: null, spent: read() } : { startedAt: Date.now(), spent: finished ? 0 : spent },
  );
  return <section className="pitch" aria-label="นาฬิกาซ้อมขาย">
    <div className="pitch-clock">
      <p>{finished ? 'ครบ 2 นาทีแล้ว' : `ช่วงที่ ${current + 1} จาก ${parts.length}`}</p>
      <p role="timer"><strong>{left}</strong> วินาที</p>
      <p>{thaiKeep(finished ? 'ปรับตรงไหนแล้วลองอีกรอบได้' : name)}</p>
      <div className="lesson-track" aria-hidden="true">
        <span style={{ transform: `scaleX(${finished ? 1 : 1 - (end - elapsed) / (seconds * 1000)})` }} />
      </div>
    </div>
    <p className="pitch-announce" role="status">
      {finished ? 'ครบ 2 นาทีแล้ว' : startedAt || spent ? `ช่วงที่ ${current + 1} ${name}` : ''}
    </p>
    <div className="pitch-controls">
      <button type="button" className="wp-btn wp-btn--filled" onClick={toggle}>
        {running ? 'หยุดชั่วคราว' : finished ? 'ซ้อมอีกรอบ' : spent ? 'ไปต่อ' : 'เริ่มจับเวลา'}
      </button>
      <button type="button" className="wp-btn wp-btn--tonal" disabled={!startedAt && !spent}
        onClick={() => onSave({ startedAt: null, spent: 0 })}>เริ่มใหม่</button>
    </div>
    <ol className="pitch-parts">
      {parts.map(([length, label], i) =>
        <li key={label} aria-current={!finished && i === current ? 'step' : undefined}>
          <b>{thaiKeep(`${length} วิ`)}</b><span>{thaiKeep(label)}</span>
        </li>)}
    </ol>
  </section>;
}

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

// Digital pages: a momentary push button (held = LOW), like the real one. Circuit pages: a toggle switch.
function Switch({ digital, initial }) {
  const [down, toggle] = useState(initial);
  const key = e => e.key === ' ' || e.key === 'Enter';
  const press = digital ? {
    onPointerDown: e => { e.currentTarget.setPointerCapture(e.pointerId); toggle(true); },
    onPointerUp: () => toggle(false),
    onPointerCancel: () => toggle(false),
    onKeyDown: e => { if (key(e)) { e.preventDefault(); toggle(true); } },
    onKeyUp: e => { if (key(e)) toggle(false); },
    onContextMenu: e => e.preventDefault(),
  } : { onClick: () => toggle(!down) };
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
    <div className="switch-control"><button className="wp-btn wp-btn--filled" aria-pressed={down} {...press}>{digital ? (down ? 'กำลังกด' : 'กดค้างไว้') : down ? 'ปล่อยปุ่ม' : 'กดปุ่ม'}</button>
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

const presets = [
  ['ส้มอุ่น', [255, 110, 15]],
  ['ฟ้าอ่อน', [0, 140, 220]],
  ['ปิดไฟ', [0, 0, 0]],
];
const channels = ['แดง', 'เขียว', 'น้ำเงิน'];

const duty = value => Math.round(value / 255 * 100);

function PwmWave({ value }) {
  const width = value / 255 * 40;
  const path = value === 0 ? 'M0 16H120' : value === 255 ? 'M0 2H120'
    : [0, 40, 80].map(x => `M${x} 16V2H${x + width}V16H${x + 40}`).join('');
  return <svg viewBox="0 0 120 18" preserveAspectRatio="none" aria-hidden="true">
    <path d={path} stroke="currentColor" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
  </svg>;
}

function Mixer() {
  const [values, mix] = useState(presets[1][1]);
  return <div className="mixer">
    <div className="mix-preview">
      <div className="mix-led" style={{ color: 'rgb(' + values.join(',') + ')' }} />
      <div className="mix-waves">
        <span>เวลาเปิดไฟในแต่ละรอบ</span>
        {values.map((v, i) => <div key={i} data-channel={i}>
          <b>{'RGB'[i]}</b><PwmWave value={v} />{duty(v)}%
        </div>)}
      </div>
    </div>
    <div className="mix-presets" role="group" aria-label="สีตัวอย่าง">
      {presets.map(([name, rgb]) => <button type="button" key={name}
        aria-pressed={rgb.every((v, i) => values[i] === v)} onClick={() => mix(rgb)}>
        <span style={{ backgroundColor: 'rgb(' + rgb.join(',') + ')' }} />{name}
      </button>)}
    </div>
    {values.map((v, i) => <label key={i} data-channel={i}>
      <b>{'RGB'[i]}</b>
      <input type="range" aria-label={'PWM สี' + channels[i] + ' ขา ' + (9 + i)}
        aria-valuetext={v + ' จาก 255 เปิดไฟ ' + duty(v) + '%'}
        max="255" value={v} style={{ '--level': v / 255 * 100 + '%' }}
        onChange={e => mix(values.map((n, j) => i === j ? e.target.valueAsNumber : n))} />
      <output>{v}</output>
    </label>)}
    <pre className="lesson-code"><code>{values.map((v, i) => <span key={i}>analogWrite({9 + i}, <mark>{v}</mark>); <span className="comment">// {'RGB'[i]}</span>{i < 2 && '\n'}</span>)}</code></pre>
  </div>;
}

export function Activity({ id }) {
  if (pinGroups[id]) return <PinFinder id={id} />;
  switch (id) {
    case 'welcome': return <img className="camp-uno" src={boards.uno.image} alt="Arduino Uno R3" />;
    case 'breadboard': return <figure className="cmp-bb"><Strip /></figure>;
    case 'power-rails': return <figure className="cmp-bb"><Rails compact /></figure>;
    case 'circuit-path': case 'circuit-closed': case 'digital': case 'sense-button':
      return <Switch digital={id === 'digital' || id === 'sense-button'} initial={id === 'circuit-closed'} />;
    case 'analog-light': return <Light />;
    case 'room-rule': return <RuleDemo />;
    case 'rgb-pwm': return <Mixer />;
    default: return null;
  }
}
