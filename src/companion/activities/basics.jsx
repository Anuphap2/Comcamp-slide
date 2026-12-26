// Slides 1-19. Each export is one page's activity; Activity.jsx maps slide ids to them.
import './basics.css';
import { useEffect, useState } from 'react';
import { Buzzer, Circuit, Dht11, Knob, Lamp, LightSensor, Resistor, Tag } from '../../CircuitArt.jsx';
import { thaiKeep } from '../../thaiWrap.js';
import { Snippet } from '../Snippet.jsx';
import { HoldButton, PartCard, Segmented } from './kit.jsx';

// `table` and `hand` are the readings in the open and under a hand. DHT11 has no light value at all.
const sensors = {
  ldr: {
    name: 'LDR', note: 'ตัวรับแสง', art: <LightSensor />, at: 'translate(108 80)',
    table: 500, hand: 240,
    covered: 'มือบังแสง ค่าลดเหลือ 240 กริ่งดัง',
    after: 'เอามือออก ค่ากลับเป็น 500 กริ่งเงียบ LDR ใช้แทนปุ่มได้',
  },
  knob: {
    name: 'ตัวหมุน', note: 'หมุนปรับค่าได้ (10\u00a0kΩ)', art: <Knob />, at: 'translate(108 80)',
    table: 512, hand: 512,
    covered: 'บังแล้วค่ายัง 512 เท่าเดิม กริ่งเงียบ',
    after: 'ค่าของตัวหมุนเปลี่ยนตอนมีคนหมุน แสงไม่มีผล ลองชิ้นอื่นดู',
  },
  dht: {
    name: 'DHT11', note: 'วัดอุณหภูมิและความชื้น', art: <Dht11 />, at: 'translate(48 14)',
    covered: 'บังแล้วยัง 28 °C เท่าเดิม กริ่งเงียบ',
    after: 'DHT11 ไม่ได้วัดแสง มือบังแล้วค่าไม่เปลี่ยน ลองชิ้นอื่นดู',
  },
};

function Hand() {
  return <g className="ks-hand">
    <rect x="18" y="4" width="28" height="82" rx="14" transform="rotate(-24 32 60)" />
    {[[50, 82], [79, 98], [108, 94], [137, 72]].map(([x, h]) => <rect key={x} x={x} y="52" width="29" height={h} rx="14" />)}
    <rect x="50" y="-60" width="116" height="136" rx="30" />
  </g>;
}

export function KitSensors() {
  const [picked, pick] = useState(null);
  const [covered, cover] = useState(false);
  const [tried, setTried] = useState(false);
  const part = sensors[picked];
  const value = covered ? part?.hand : part?.table;
  const ringing = value < 300;

  const choose = key => {
    if (key === picked) return;
    pick(key);
    setTried(false);
  };
  const hold = on => {
    cover(on);
    if (on) setTried(true);
  };
  const say = !part ? 'แตะเลือกชิ้นที่คิดว่าใช่ แล้วลองเอามือบังแสง'
    : covered ? part.covered
    : tried ? part.after
    : 'กดปุ่มข้างล่างค้างไว้เพื่อเอามือบัง แล้วดูค่า';

  return <div className="act ks">
    <div className="ks-parts" role="group" aria-label="เลือกชิ้นที่ใช้แทนปุ่ม">
      {Object.entries(sensors).map(([key, { name, note, art, at }]) => <button type="button" className="pressable" key={key}
        aria-pressed={key === picked} data-covered={covered && key === picked} onClick={() => choose(key)}>
        <PartCard box="0 0 216 200">
          <g transform={at}>{art}</g>
          <rect className="ks-shade" width="216" height="200" />
          <Hand />
        </PartCard>
        <strong>{name}</strong>
        <span>{thaiKeep(note)}</span>
      </button>)}
    </div>
    <div className="ks-rule">
      <div>
        <p>{part ? `${part.name} อ่านได้` : 'ค่าที่อ่านได้'}</p>
        <output>{!part ? '–' : value ?? '28\u00a0°C'}</output>
        <svg viewBox="-60 0 1143 100" aria-hidden="true">
          <rect className="ks-track" y="38" width="1023" height="36" rx="18" />
          <path className="ks-zone" d="M18 38H300V74H18A18 18 0 0 1 18 38Z" />
          <path className="ks-line" d="M300 12V100" />
          {value && <circle className="ks-dot" style={{ transform: `translateX(${value}px)` }} cy="56" r="42" />}
        </svg>
        <p>{thaiKeep('แสงต่ำกว่า 300 กริ่งดัง')}</p>
      </div>
      <div className="ks-bell" data-ringing={ringing}>
        <PartCard box="-150 -92 300 184">
          <g className="ks-buzzer"><Buzzer /></g>
          <path className="ks-waves" d="M86 -48Q110 -8 86 32M112 -72Q152 -8 112 56M-86 -48Q-110 -8 -86 32M-112 -72Q-152 -8 -112 56" />
        </PartCard>
        <strong>{ringing ? 'กริ่งดัง' : 'กริ่งเงียบ'}</strong>
      </div>
    </div>
    <p className="act-say" role="status">{thaiKeep(say)}</p>
    <div className="act-row">
      {part
        ? <HoldButton down={covered} onHold={hold}>{covered ? 'มือบังอยู่' : 'เอามือบังค้างไว้'}</HoldButton>
        : <button type="button" className="wp-btn wp-btn--filled hold-btn" disabled>เอามือบังค้างไว้</button>}
    </div>
  </div>;
}

export function LedParts() {
  const [turns, turn] = useState(0);
  const lit = turns % 2 === 1; // it starts with the short leg on the 5V side
  const say = lit ? 'ไฟติดแล้ว ตอนนี้ขายาวอยู่ฝั่ง 5V'
    : turns ? 'ไฟดับอีกแล้ว ตอนนี้ขาสั้นอยู่ฝั่ง 5V'
    : 'ต่อครบแล้วแต่ไฟยังดับ ลองกลับด้านหลอดดู';

  return <div className="act lp" data-lit={lit}>
    <figure className="cmp-bb"><svg className="pic" viewBox="0 0 560 344" fontSize="28" fontWeight="600" textAnchor="middle" role="img"
      aria-label={`5V ต่อตัวต้านทาน 330 Ω ไปขา${lit ? 'ยาว' : 'สั้น'}ของ LED แล้วออกขา${lit ? 'สั้น' : 'ยาว'}ไป GND ไฟ${lit ? 'ติด' : 'ดับ'}`}>
      <path className="wire wire-hot" d="M104 226H324" />
      <path className="wire wire-gnd" d="M376 226H440" />
      <g transform="translate(204 226) scale(.85)"><Resistor /></g>
      <text x="204" y="188">330 Ω</text>
      <Tag x={58} y={226} text="5V" w={104} />
      <Tag x={496} y={226} text="GND" tone="gnd" w={112} />
      <g transform="translate(350 142)">
        <g className="lp-lamp"><g transform="scale(2)">
          <Lamp />
          <g className="lp-lit"><Lamp lit /></g>
        </g></g>
      </g>
      <circle className="node" cx="324" cy="226" r="9" />
      <circle className="node" cx="376" cy="226" r="9" />
      <path className="flow lp-flow" d="M286 213l19 13-19 13ZM404 213l19 13-19 13Z" />
      <g className="lp-leg lp-long"><text x="350" y="318">ขายาว <tspan className="mark-pos" fontSize="38">+</tspan></text></g>
      <g className="lp-leg lp-short"><text x="350" y="276">ขาสั้น <tspan fontSize="38">−</tspan></text></g>
    </svg></figure>
    <p className="act-say" role="status">{thaiKeep(say)}</p>
    <div className="act-row">
      <button type="button" className="wp-btn wp-btn--filled" onClick={() => turn(turns + 1)}>กลับด้าน LED</button>
    </div>
  </div>;
}

// Every stop on the loop in the order current meets it: [name, x, y, width, height] in Circuit's own units.
const stops = [
  ['สายจาก 5V', 2, 40, 164, 94],
  ['ตัวต้านทาน', 172, 40, 182, 94],
  ['สายไป LED', 360, 40, 194, 94],
  ['LED', 396, 140, 158, 100],
  ['สายออกจาก LED', 346, 246, 208, 100],
  ['สวิตช์', 194, 222, 146, 124],
  ['สายเข้า GND', 2, 246, 186, 100],
];
const gap = 5;
const loop = 'M143 104H417V175H452V201H417V297H143';
const arrows = 'M164 91l19 13-19 13ZM368 91l19 13-19 13ZM404 236h26l-13 19ZM384 284v26l-19-13ZM281 284v26l-19-13ZM182 284v26l-19-13Z';

// Swings the switch arm over 240 ms once `closing` is true. 0 is open, 1 is touching.
function useArm(closing) {
  const [shut, swing] = useState(0);
  useEffect(() => {
    if (!closing) return swing(0);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return swing(1);
    let frame;
    let start;
    const step = now => {
      start ??= now;
      const part = Math.min((now - start) / 240, 1);
      swing(part * part);
      if (part < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [closing]);
  return shut;
}

export function FindGap() {
  const [checked, check] = useState([]); // stops tapped so far, the latest last
  const found = checked.includes(gap);
  const shut = useArm(found);
  const closed = found && shut === 1;

  const tap = i => check([...checked.filter(n => n !== i), i]);
  const say = found ? 'เจอแล้ว ขาดตรงสวิตช์ พอสองฝั่งแตะกัน กระแสไหลครบวงกลับถึง GND'
    : checked.length ? `${stops[checked.at(-1)][0]} ต่อถึงกันดี ไล่ตามสายต่อไป`
    : 'ไล่ตามสายจาก 5V ไป GND แล้วแตะตรงที่คิดว่าขาด';

  return <div className="act fg">
    <figure className="cmp-bb">
      {!found && <svg className="fg-under" viewBox="-18 -18 576 426" aria-hidden="true">
        {stops.map(([name, x, y, width, height], i) => <rect key={name} data-checked={checked.includes(i)}
          x={x} y={y} width={width} height={height} rx="24" />)}
      </svg>}
      <Circuit closed={closed} shut={shut} marks={closed && <>
        <path className="fg-current" pathLength="1" d={loop} />
        <g transform="translate(263 104)"><Resistor /></g>
        <g transform="translate(477 188) rotate(90)"><Lamp lit /></g>
        <path className="fg-arrows" d={arrows} />
      </>} />
      {!found && <svg className="fg-stops bb-art" viewBox="-18 -18 576 426" role="group" aria-label="จุดต่าง ๆ บนวงจร">
        {stops.map(([name, x, y, width, height], i) => <g key={name}>
          {checked.includes(i) && <path className="fg-tick" d={`M${x + width - 34} ${y + 18}l8 8 14-15`} />}
          <rect className="bb-hit" x={x} y={y} width={width} height={height} rx="24" role="button" tabIndex={0}
            aria-label={name} onClick={() => tap(i)}
            onKeyDown={e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tap(i); } }} />
        </g>)}
      </svg>}
    </figure>
    <p className="act-say" role="status">{thaiKeep(say)}</p>
    <div className="act-row">
      <button type="button" className="wp-btn wp-btn--tonal" disabled={!checked.length} onClick={() => check([])}>เริ่มใหม่</button>
    </div>
  </div>;
}

const buttonCode = `int btn = digitalRead(2);
bool pressed = (btn == LOW);

if (pressed) {
  Serial.println("DOWN");
} else {
  Serial.println("UP");
}`;

export function CodeBasics() {
  const [down, hold] = useState(false);
  const [tried, setTried] = useState(false);
  const say = down ? 'กดอยู่ btn เป็น 0 เท่ากับ LOW จึงทำตาม if'
    : tried ? 'ปล่อยแล้ว btn เป็น 1 ไม่เท่ากับ LOW จึงทำตาม else'
    : 'ยังไม่กด btn เป็น 1 ลองทายก่อน แล้วกดปุ่มค้างไว้';

  return <div className="act cb">
    <Snippet code={buttonCode} marks={['int', 'bool', 'if']}
      live={down ? [0, 1, 3, 4] : [0, 1, 3, 5, 6]} notes={{ 0: down ? '0' : '1', 1: String(down) }} />
    <div className="serial-preview"><span>Serial Monitor</span><pre>{down ? 'DOWN' : 'UP'}</pre></div>
    <p className="act-say" role="status">{thaiKeep(say)}</p>
    <div className="act-row">
      <HoldButton down={down} onHold={on => { hold(on); if (on) setTried(true); }}>{down ? 'กำลังกด' : 'กดปุ่มค้างไว้'}</HoldButton>
    </div>
  </div>;
}

export function ButtonCondition() {
  const [compare, setCompare] = useState('HIGH');
  const [down, hold] = useState(false);
  const [tried, setTried] = useState(false); // held and let go with this condition
  const reading = down ? 'LOW' : 'HIGH';
  const lit = reading === compare;
  const code = `pinMode(2, INPUT_PULLUP);

if (digitalRead(2) == ${compare}) {
  // เปิดไฟ
} else {
  // ดับไฟ
}`;

  const choose = value => {
    if (value === compare) return;
    setCompare(value);
    setTried(false);
  };
  const say = down ? `กดอยู่ D2 อ่านได้ LOW ${lit ? 'ไฟติด' : 'ไฟดับ'}`
    : !tried ? `ยังไม่กด D2 อ่านได้ HIGH ${lit ? 'ไฟติด' : 'ไฟดับ'} ลองกดค้างแล้วดูหลอด`
    : lit ? 'ปล่อยแล้วไฟติด ตอนกดไฟกลับดับ ลองเปลี่ยนเงื่อนไขดู'
    : 'ปล่อยแล้วไฟดับ ไฟติดเฉพาะตอนกด ตรงกับที่อยากได้แล้ว';

  return <div className="act bc">
    <Segmented label="ค่าที่ใช้เทียบในเงื่อนไข" options={[['HIGH', '== HIGH'], ['LOW', '== LOW']]} value={compare} onChange={choose} />
    <Snippet code={code} marks={[compare]} live={lit ? [2, 3] : [2, 4, 5]} notes={{ 2: reading }} />
    <p className="act-say" role="status">{thaiKeep(say)}</p>
    <div className="act-row">
      <PartCard box="-88 -76 176 170"><Lamp lit={lit} /></PartCard>
      <HoldButton down={down} onHold={on => { hold(on); if (on) setTried(true); }}>{down ? 'กำลังกด' : 'กดปุ่มค้างไว้'}</HoldButton>
    </div>
  </div>;
}
