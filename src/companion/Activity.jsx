import { RuleDemo } from '../RuleDemo.jsx';
import { useEffect, useState } from 'react';
import { Board3D } from '../board3d/Board3D.jsx';
import { Board3DSheet } from '../board3d/Board3DSheet.jsx';
import { boards } from './boards.js';
import { Strip, Rails } from '../CircuitArt.jsx';
import { Snippet } from './Snippet.jsx';
import { ButtonWiring, HoldButton, Segmented } from './activities/kit.jsx';
import { ButtonCondition, CodeBasics, FindGap, KitSensors, LedParts } from './activities/basics.jsx';
import { AutoLock, BellState, ButtonPeek, CardTap, ServoAngle } from './activities/uno.jsx';
import { RoomScenes, SecuritySetup, Thresholds } from './activities/room.jsx';

const pinGroups = {
  'meet-board': ['USB', 'D2', 'GND2', 'GND', 'A0'],
  'uno-power': ['5V', 'GND', 'GND3'],
  'i2c-spi': ['5V', 'GND', 'A4', 'A5'],
  'meet-wifi': ['USB', 'D6', 'D7', 'A0'],
};

// Board-pixel windows on the lower headers, so the silkscreen is readable on a phone.
const zooms = {
  'uno-power': { x: 589, y: 649, w: 377, h: 194 },
  'i2c-spi': { x: 716, y: 634, w: 520, h: 268 },
};
const pinNames = {
  'meet-board': { GND2: 'GND บน', GND: 'GND ล่าง' },
  'uno-power': { GND: 'GND ซ้าย', GND3: 'GND ขวา' },
  'i2c-spi': { '5V': 'VCC → 5V', A4: 'SDA → A4', A5: 'SCL → A5' },
};

function PinFinder({ id }) {
  const keys = pinGroups[id];
  const [selected, select] = useState(keys[0]);
  const [open, setOpen] = useState(false);
  const board = id === 'meet-wifi' ? 'esp' : 'uno';
  const { image, width, height, usb, pins } = boards[board];
  const point = selected === 'USB' ? usb : pins[selected];
  const name = board === 'esp' ? 'NodeMCU ESP8266' : 'Arduino Uno R3';
  const label = key => pinNames[id]?.[key] ?? key;
  const zoom = zooms[id];
  const view = zoom ?? { x: 0, y: 0, w: width, h: height };
  const picker = <Segmented label="เลือกขา" options={keys.map(key => [key, label(key)])} value={selected} onChange={select} />;
  return <section className="finder">
    <div className="finder-head"><strong>{name}</strong><button className="wp-btn wp-btn--tonal" aria-haspopup="dialog" onClick={() => setOpen(true)}>ดู 3D</button></div>
    <div className={zoom ? 'finder-photo zoom' : 'finder-photo'} style={zoom && { aspectRatio: `${zoom.w} / ${zoom.h}` }}>
      <img src={image} width={width} height={height} alt={`${name} ตำแหน่ง ${label(selected)}`}
        style={zoom && { width: `${100 * width / zoom.w}%`, left: `${-100 * zoom.x / zoom.w}%`, top: `${-100 * zoom.y / zoom.h}%` }} />
      <span className="finder-target" style={{ transform: `translate(${100 * (point.x - view.x) / view.w}cqw, ${100 * (point.y - view.y) / view.w}cqw)` }} />
    </div>
    {picker}
    {open && <Board3DSheet className="wp-sheet" title={name} onClose={() => setOpen(false)} footer={picker}>
      <Board3D board={board} label={name} touchAction="none" focus={selected}
        pins={[{ key: selected, label: label(selected), color: 'var(--md-sys-color-primary)' }]} />
    </Board3DSheet>}
  </section>;
}

// Current arrows along the circuit loop, 5V → resistor → LED → switch → GND.
const arrows = 'M40 29l13 9-13 9ZM128 29l13 9-13 9ZM244 29l13 9-13 9ZM279 68h18l-9 13ZM256 101l-13 9 13 9ZM135 101l-13 9 13 9Z';

// Digital pages: a momentary push button (held = LOW), like the real one. Circuit pages: a toggle switch.
function Switch({ digital, initial }) {
  const [down, toggle] = useState(initial);
  return <div className="switch-demo" data-closed={down}>
    <svg viewBox={digital ? '0 0 320 150' : '0 0 320 140'} role="img" aria-label={down ? 'สวิตช์ปิดวงจร' : 'สวิตช์เปิดวงจร'}>
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {digital ? <>
          <rect x="3" y="4" width="175" height="142" rx="14" strokeWidth="1.5" strokeDasharray="6 6" />
          <path d="M34 50V58l8 4-16 8 16 8-16 8 8 4V104H222M282 104H302V124" />
          <path className="switch-arm" style={{ transformOrigin: '222px 104px' }} d="M222 104h60" strokeWidth="5" />
          <circle cx="222" cy="104" r="4" /><circle cx="282" cy="104" r="4" />
          {down && <path className="current-trace" pathLength="1" d="M34 50V58l8 4-16 8 16 8-16 8 8 4V104H302V124" />}
        </> : <>
          <path d="M28 110V38H62l5 -8 9 16 9 -16 9 16 9 -16 5 8H288V110H211M151 110H108" />
          <path className="switch-arm" d="M151 110h60" strokeWidth="5" />
          <circle cx="151" cy="110" r="4" /><circle cx="211" cy="110" r="4" />
          {down && <path className="current-trace" pathLength="1" d="M28 110V38H62l5 -8 9 16 9 -16 9 16 9 -16 5 8H288V110H108" />}
        </>}
      </g>
      {down && !digital && <path d={arrows} fill="var(--accent)" />}
      <g fill="currentColor" fontSize="14" fontWeight="650" textAnchor="middle">
        {digital ? <>
          <text x="96" y="27">อยู่ในชิป Uno</text><text x="34" y="43">5V</text><text x="78" y="83">PULLUP</text>
          <circle cx="178" cy="104" r="6" /><text x="194" y="91">D2</text><text x="302" y="143">GND</text>
        </> : <>
          <text x="28" y="130">5V</text><text x="85" y="20">330 Ω</text><text x="84" y="115">GND</text>
          <circle className="led" cx="204" cy="38" r="14" /><text x="204" y="72">LED</text>
        </>}
      </g>
    </svg>
    <div className="switch-control">{digital
      ? <HoldButton down={down} onHold={toggle}>{down ? 'กำลังกด' : 'กดค้างไว้'}</HoldButton>
      : <button className="wp-btn wp-btn--filled" onClick={() => toggle(!down)}>{down ? 'ปล่อยสวิตช์' : 'กดสวิตช์'}</button>}
      <output>{digital ? (down ? 'D2 · LOW (0 V)' : 'D2 · HIGH (5 V)') : (down ? 'LED ติด' : 'LED ดับ')}</output>
      {digital && <code>digitalRead(2) == LOW → {String(down)}</code>}
    </div>
  </div>;
}

const lightPresets = [['มือบัง', 240], ['บนโต๊ะ', 500], ['ใต้โคมไฟ', 810]];

// Slide 14: the two safe-to-edit constants, with what Serial Monitor would print.
function FirstPath() {
  const [name, rename] = useState('COMCAMP');
  const [wait, pace] = useState(1000);
  const [count, tick] = useState(1);
  useEffect(() => {
    tick(1);
    const timer = setInterval(() => tick(n => n + 1), wait);
    return () => clearInterval(timer);
  }, [wait]);
  const code = `const char* MY_NAME = "${name}";
const int WAIT_MS = ${wait};

void setup() {
  Serial.begin(9600);
  Serial.println(MY_NAME);
}
void loop() {
  Serial.println("READY");
  delay(WAIT_MS);
}`;
  return <div className="first-path">
    <label>MY_NAME
      <input type="text" value={name} maxLength="12" autoComplete="off" spellCheck="false"
        onChange={e => rename(e.target.value.replace(/["\\]/g, ''))} />
    </label>
    <Segmented label="WAIT_MS" options={[1000, 500].map(ms => [ms, `WAIT_MS = ${ms}`])} value={wait} onChange={pace} />
    <div className="serial-preview">
      <span>Serial Monitor · READY ขึ้นแล้ว {count} ครั้ง</span>
      <pre>{name + '\n'}{[1, 2, 3].map(n => <span key={n} hidden={n > count}>{'READY\n'}</span>)}</pre>
    </div>
    <Snippet code={code} marks={[`"${name}"`, String(wait)]} />
  </div>;
}

function Light() {
  const [level, change] = useState(500);
  return <div className="light-demo">
    <output>A0 = {level} · {(5 * level / 1023).toFixed(2)} V</output>
    <input type="range" aria-label="จำลองความสว่าง" min="240" max="810" value={level} onChange={e => change(e.target.valueAsNumber)} />
    <div role="group" aria-label="ค่าแสงตัวอย่าง">
      {lightPresets.map(([name, value]) => <button type="button" className="pressable" key={value} aria-pressed={level === value} onClick={() => change(value)}>{name} <b>{value}</b></button>)}
    </div>
  </div>;
}

const presets = [
  ['ส้มอุ่น', [255, 110, 15]],
  ['ฟ้าอ่อน', [0, 140, 220]],
  ['ปิดไฟ', [0, 0, 0]],
];
const channels = ['แดง', 'เขียว', 'น้ำเงิน'];
const rgbPins = ['D1', 'D2', 'D5'];

const duty = value => Math.round(value / 255 * 100);

function PwmWave({ value }) {
  const width = value / 255 * 40;
  const path = value === 0 ? 'M0 16H120' : value === 255 ? 'M0 2H120'
    : [0, 40, 80].map(x => `M${x} 16V2H${x + width}V16H${x + 40}`).join('');
  return <svg viewBox="0 0 120 18" preserveAspectRatio="none" aria-hidden="true">
    <path d={path} stroke="currentColor" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
  </svg>;
}

function Mixer({ values = presets[1][1], mix }) {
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
      {presets.map(([name, rgb]) => <button type="button" className="pressable" key={name}
        aria-pressed={rgb.every((v, i) => values[i] === v)} onClick={() => mix(rgb)}>
        <span style={{ backgroundColor: 'rgb(' + rgb.join(',') + ')' }} />{name}
      </button>)}
    </div>
    {values.map((v, i) => <label key={i} data-channel={i}>
      <b>{'RGB'[i]}</b>
      <input type="range" aria-label={'PWM สี' + channels[i] + ' ขา ' + rgbPins[i]}
        aria-valuetext={v + ' จาก 255 เปิดไฟ ' + duty(v) + '%'}
        max="255" value={v} style={{ '--level': v / 255 * 100 + '%' }}
        onChange={e => mix(values.map((n, j) => i === j ? e.target.valueAsNumber : n))} />
      <output>{v}</output>
    </label>)}
    <pre className="lesson-code"><code>{values.map((v, i) => <span key={i}>analogWrite({rgbPins[i]}, <mark>{v}</mark>); <span className="comment">// {'RGB'[i]}</span>{i < 2 && '\n'}</span>)}</code></pre>
  </div>;
}

export function Activity({ id, answer, onAnswer }) {
  if (pinGroups[id]) return <PinFinder id={id} />;
  switch (id) {
    case 'welcome': return <img className="camp-uno" src={boards.uno.image} alt="Arduino Uno R3" />;
    case 'breadboard': return <figure className="cmp-bb"><Strip compact /></figure>;
    case 'kit-sensors': return <KitSensors />;
    case 'led-parts': return <LedParts />;
    case 'ground-clip': return <FindGap />;
    case 'first-path': return <FirstPath />;
    case 'code-basics': return <CodeBasics />;
    case 'button-clip': return <ButtonCondition />;
    case 'button-map': return <ButtonWiring rows={[11, 12, 13, 14, 15]} pin="D2" ground="GND" />;
    case 'button-peek': return <ButtonPeek />;
    case 'bell-state': return <BellState />;
    case 'servo-pwm': return <ServoAngle />;
    case 'rfid-hook': return <CardTap />;
    case 'timer-code': return <AutoLock />;
    case 'power-rails': return <figure className="cmp-bb"><Rails compact /></figure>;
    case 'circuit-path': case 'circuit-closed': case 'digital': case 'sense-button':
      return <Switch digital={id === 'digital' || id === 'sense-button'} initial={id === 'circuit-closed'} />;
    case 'analog-light': return <Light />;
    case 'hysteresis': return <Thresholds ticks={answer} />;
    case 'security-lab': return <SecuritySetup />;
    case 'room-button': return <ButtonWiring rows={[23, 24, 25, 26, 27]} pin="D7" ground="ราง −" />;
    case 'room-scenes': return <RoomScenes />;
    case 'room-rule': return <RuleDemo />;
    case 'rgb-pwm': return <Mixer values={answer} mix={onAnswer} />;
    default: return null;
  }
}
