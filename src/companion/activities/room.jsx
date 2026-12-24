// Slides 35-67 (sensor labs and Smart Room). Each export is one page's activity; Activity.jsx maps slide ids to them.
import './room.css';
import { useState } from 'react';
import { Lamp } from '../../CircuitArt.jsx';
import { thaiKeep } from '../../thaiWrap.js';
import { Snippet } from '../Snippet.jsx';
import { PartCard, Segmented } from './kit.jsx';

// `zones` run from the top of the chart down: [upper value, lower value, label, lamp turns on here].
const rules = {
  one: {
    readings: [296, 305, 297, 304],
    limits: [300],
    zones: [[310, 300, '≥ 300 ปิดไฟ'], [300, 290, '< 300 เปิดไฟ', true]],
    next: v => v < 300,
    say: [
      'ทายจำนวนครั้งไว้ก่อน แล้วกดอ่านทีละค่า',
      '296 ต่ำกว่า 300 ไฟติดตั้งแต่ค่าแรก',
      '305 เลย 300 ไปนิดเดียว ไฟดับ',
      '297 กลับมาต่ำกว่า 300 ไฟติดอีก',
      '304 ไฟดับอีก รวมแล้วสลับ 3 ครั้ง ทั้งที่ค่าห่างกันไม่ถึง 10',
    ],
  },
  two: {
    readings: [470, 280, 340, 420, 340],
    limits: [400, 300],
    zones: [[500, 400, '≥ 400 ปิดไฟ'], [400, 300, 'ไฟคงเดิม'], [300, 200, '≤ 300 เปิดไฟ', true]],
    next: (v, was) => v <= 300 || (v < 400 && was),
    say: [
      'ทาย 340 ทั้งสองครั้งไว้ก่อน แล้วกดอ่านทีละค่า',
      '470 เกิน 400 ไฟดับตั้งแต่ค่าแรก',
      '280 ต่ำกว่า 300 ไฟติด',
      '340 อยู่ระหว่างสองเกณฑ์ ไฟติดเหมือนเดิม',
      '420 เกิน 400 ไฟดับ',
      '340 ครั้งนี้ไฟดับ แต่ครั้งก่อนไฟติด เพราะไฟคงสถานะก่อนหน้าไว้',
    ],
  },
};

function ReadingChart({ rule, states }) {
  const { readings, zones, limits } = rule;
  const top = zones[0][0], bottom = zones.at(-1)[1];
  const y = v => 6 + (top - v) / (top - bottom) * 100;
  const step = 196 / readings.length;
  const x = i => step * (i + .5);
  return <svg className="th-chart" viewBox="0 0 296 150" role="img"
    aria-label={`กราฟค่าแสงที่อ่านแล้ว ${states.length} จาก ${readings.length} ค่า เส้นเกณฑ์ที่ ${limits.join(' และ ')}`}>
    {zones.map(([from, to, label, on]) => <g key={label}>
      <rect className="th-zone" data-on={on} x="0" y={y(from)} width="296" height={y(to) - y(from)} />
      <text x="290" y={(y(from) + y(to)) / 2 + 5} textAnchor="end">{label}</text>
    </g>)}
    {limits.map(v => <path key={v} className="th-limit" d={`M0 ${y(v)}H296`} />)}
    <polyline className="th-trace" points={states.map((_, i) => `${x(i)},${y(readings[i])}`).join(' ')} />
    {readings.map((v, i) => <g key={i} className="th-reading" data-read={i < states.length} textAnchor="middle">
      {i < states.length && <circle className="th-dot" data-on={states[i]} cx={x(i)} cy={y(v)} r="6" />}
      <text className="th-value" x={x(i)} y="126">{v}</text>
      <text x={x(i)} y="145">{i < states.length ? states[i] ? 'ติด' : 'ดับ' : '?'}</text>
    </g>)}
  </svg>;
}

export function Thresholds({ ticks }) {
  const [picked, pick] = useState('one');
  const [counts, setCounts] = useState({ one: 0, two: 0 });
  const unlocked = Boolean(ticks?.includes(1));
  const mode = unlocked ? picked : 'one';
  const rule = rules[mode];
  const count = counts[mode];
  const states = [];
  for (const v of rule.readings.slice(0, count)) states.push(rule.next(v, states.at(-1)));
  const lit = states.at(-1);
  const switches = states.filter((on, i) => i > 0 && on !== states[i - 1]).length;

  return <div className="act th">
    <div className="th-mode">{unlocked
      ? <Segmented label="กติกา" options={[['one', 'เกณฑ์เดียว'], ['two', 'สองเกณฑ์']]} value={mode} onChange={pick} />
      : <p>{thaiKeep('ติ๊กข้อ 2 ข้างล่าง แล้วจะมีกติกาอีกแบบให้ลองตรงนี้')}</p>}</div>
    <div className="th-lamp">
      <PartCard box="-74 -76 148 132"><Lamp lit={lit} /></PartCard>
      <div>
        <strong>{count ? thaiKeep(lit ? 'ไฟติด' : 'ไฟดับ') : 'ยังไม่ได้อ่านค่า'}</strong>
        <span>{thaiKeep(`ไฟสลับแล้ว ${switches} ครั้ง`)}</span>
      </div>
    </div>
    <ReadingChart key={mode} rule={rule} states={states} />
    <p className="act-say" role="status">{thaiKeep(rule.say[count])}</p>
    <div className="act-row">
      <button type="button" className="wp-btn wp-btn--filled th-next" disabled={count === rule.readings.length}
        onClick={() => setCounts(now => ({ ...now, [mode]: Math.min(now[mode] + 1, rule.readings.length) }))}>
        {count === rule.readings.length ? 'อ่านครบแล้ว' : 'อ่านค่าถัดไป'}</button>
      <button type="button" className="wp-btn wp-btn--tonal" disabled={!count}
        onClick={() => setCounts(now => ({ ...now, [mode]: 0 }))}>เริ่มใหม่</button>
    </div>
  </div>;
}

// SENSOR_MODE in SmartSecurity.ino. `below`: the alarm goes off under SENSOR_LIMIT instead of over it.
const modules = {
  1: { name: 'Flame', event: 'ตอนเจอเปลวไฟ', below: true },
  2: { name: 'Sound', event: 'ตอนมีเสียงดัง' },
  3: { name: 'Water', event: 'ตอนเจอน้ำ' },
};
const closest = 30; // Two values nearer than this are treated as the same reading.

// Kept outside the component: students turn pages while they upload.
let setup = { mode: 1, values: {} };

function judge({ name, event, below }, normal, alarm) {
  const way = below ? 'ลดลง' : 'สูงขึ้น';
  if (normal == null && alarm == null) return { say: `${name} อ่านค่า${way}${event} เลื่อนใส่ค่าที่วัดได้ทั้งสองแถบ` };
  if (normal == null) return { say: 'เหลือค่าปกติ ดูจากกราฟแล้วเลื่อนแถบบน' };
  if (alarm == null) return { say: `เหลือค่า${event} ดูจากกราฟแล้วเลื่อนแถบล่าง` };
  if (Math.abs(normal - alarm) < closest) return { say: 'สองค่านี้แทบไม่ต่างกัน เลยยังวางเกณฑ์ไม่ได้ ลองวัดใหม่อีกรอบ' };
  if (alarm < normal !== Boolean(below)) return { say: `${name} ต้องอ่านค่า${way}${event} แต่ค่าที่ใส่กลับกัน ลองวัดใหม่ทั้งคู่` };
  return {
    say: `อ่านได้${below ? 'ต่ำกว่า' : 'สูงกว่า'}เกณฑ์ติดกัน 3 ครั้งถึงจะเตือน บอร์ดอ่านทุก 200 ms`,
    limit: Math.round((normal + alarm) / 20) * 10,
  };
}

const at = v => ({ '--at': v / 1023 });

function Measure({ label, value, event, onChange }) {
  const commit = e => onChange(e.currentTarget.valueAsNumber);
  return <label className="sec-measure" data-event={event} data-set={value != null}>
    <span>{thaiKeep(label)}<output>{value ?? 'ยังไม่ใส่'}</output></span>
    {/* The thumb waits at 0. Letting go there must count too, and 0 sends no change event. */}
    <input type="range" min="0" max="1023" value={value ?? 0} aria-label={label}
      aria-valuetext={value == null ? 'ยังไม่ใส่' : String(value)} onChange={commit} onPointerUp={commit}
      onKeyUp={e => { if (/^(Arrow|Home$|Enter$| $)/.test(e.key)) commit(e); }} />
  </label>;
}

export function SecuritySetup() {
  const [{ mode, values }, show] = useState(setup);
  const sensor = modules[mode];
  const { normal, event } = values[mode] ?? {};
  const { say, limit } = judge(sensor, normal, event);
  const save = next => show(setup = { ...setup, ...next });
  const enter = part => save({ values: { ...setup.values, [mode]: { ...setup.values[mode], ...part } } });
  const code = `#define SENSOR_MODE ${mode}\nconst int SENSOR_LIMIT = ${limit ?? 450};\nconst int REQUIRED_HITS = 3;`;

  return <div className="act sec">
    <Segmented label="เซนเซอร์ของโต๊ะเรา" options={Object.entries(modules).map(([key, { name }]) => [Number(key), `${key} · ${name}`])}
      value={mode} onChange={key => save({ mode: key })} />
    <div className="sec-measures">
      <Measure key={`normal${mode}`} label="ค่าปกติ" value={normal} onChange={v => enter({ normal: v })} />
      <div className="sec-scale" aria-hidden="true">
        <div className="sec-bar">{limit != null && <span className="sec-alarm" data-below={sensor.below} style={at(limit)} />}</div>
        {normal != null && <span className="sec-mark" style={at(normal)} />}
        {event != null && <span className="sec-mark sec-mark-event" style={at(event)} />}
        {limit != null && <>
          <span className="sec-limit" style={at(limit)} />
          <b style={at(limit)}>{sensor.below ? `← เตือน · ${limit}` : `${limit} · เตือน →`}</b>
        </>}
        <i>0</i><i>1023</i>
      </div>
      <Measure key={`event${mode}`} event label={`ค่า${sensor.event}`} value={event} onChange={v => enter({ event: v })} />
    </div>
    <p className="act-say" role="status">{thaiKeep(say)}</p>
    <div className="sec-code">
      <span>{thaiKeep(limit == null ? 'ค่าเริ่มต้นใน SmartSecurity.ino' : 'พิมพ์ 3 บรรทัดนี้ใน SmartSecurity.ino')}</span>
      <Snippet code={code} marks={[String(mode), String(limit ?? 450), '3']} />
    </div>
  </div>;
}

// Scenes and lights of SmartRoom.ino, in the order D7 goes through them. `still` replaces the moving
// light under reduced motion: [colour, caption].
const warm = 'rgb(255 145 50)', off = 'rgb(0 0 0)';
const scenes = [
  { name: 'Auto', x: 50, y: 24 },
  { name: 'Focus', x: 148, y: 24, say: 'ไฟอ่านหนังสือ สีเหลืองนวล', color: '#ffcc7f' }, // rgb(147,118,74) at full brightness
  { name: 'Gaming', x: 246, y: 24, say: 'สลับสีวนไป จากน้ำเงินเป็นม่วง เป็นแดง แล้วย้อนกลับ', move: 'game',
    still: [['rgb(0 30 255)', 'น้ำเงิน'], ['rgb(128 30 127)', 'ม่วง'], ['rgb(255 30 0)', 'แดง']] },
  { name: 'Sleep', x: 246, y: 180, say: 'เริ่มจากสีส้ม แล้วค่อย ๆ ดับใน 10 วิ', move: 'sleep',
    still: [['rgb(255 85 0)', 'เริ่ม'], [off, 'ครบ 10 วิ']] },
  { name: 'Morning', x: 148, y: 180, say: 'เริ่มจากไฟดับ แล้วค่อย ๆ สว่างใน 10 วิ', move: 'morning',
    still: [[off, 'เริ่ม'], ['rgb(255 170 63)', 'ครบ 10 วิ']] },
  { name: 'Custom', x: 50, y: 180, say: 'เลือกสีเอง ถ้ายังไม่เคยเลือก จะเป็นสีฟ้านี้', color: '#67dbff' },
];

// The RGB LED on the breadboard. Its light is `color`, added on top of the unlit part.
function RgbLed({ x = 148, color, move }) {
  return <g transform={`translate(${x} 98)`}>
    <path className="rs-legs" d="M-12 22V38M-4 22V44M4 22V38M12 22V38" />
    <path className="rs-dome" d="M-20 20V-4a20 20 0 0 1 40 0V20Z" />
    <rect className="rs-dome" x="-25" y="17" width="50" height="8" rx="3" />
    <g className="rs-light" data-move={move} style={{ color }}>
      <circle r="52" opacity=".14" /><circle r="38" opacity=".22" />
      <path d="M-20 20V-4a20 20 0 0 1 40 0V20Z" />
    </g>
  </g>;
}

export function RoomScenes() {
  const [index, setIndex] = useState(0);
  const [dark, setDark] = useState(false);
  const [run, replay] = useState(0);
  const { name, say, color, move, still } = scenes[index];
  const auto = index === 0;
  const fades = move === 'sleep' || move === 'morning';
  const text = auto ? `ติดหรือดับตามแสง · ห้อง${dark ? 'มืด ไฟติด สี\u2060ส้ม\u2060อุ่น' : 'สว่าง ไฟดับ'}` : say;

  return <div className="act rs">
    <svg className="rs-stage" data-bright={auto && !dark} viewBox="0 0 296 204" role="img"
      aria-label={`โหมด ${name} ลำดับที่ ${index + 1} จาก 6 วนตามเข็มนาฬิกา`}>
      <rect className="rs-room" width="296" height="204" rx="20" />
      <path className="rs-ring" d="M50 24H246V180H50ZM240 96l6 9 6 -9M44 108l6 -9 6 9" />
      {move && <g className="rs-still">{still.map(([light, caption], i) => {
        const x = 148 + (i - (still.length - 1) / 2) * (still.length === 3 ? 58 : 84);
        return <g key={caption}><RgbLed x={x} color={light} /><text x={x} y="158" fontSize="13">{caption}</text></g>;
      })}</g>}
      <g className={move && 'rs-live'} key={`${index}-${run}`}>
        <RgbLed color={auto ? dark ? warm : off : color} move={move} />
        {fades && <><path className="rs-time rs-time-track" d="M108 152H188" /><path className="rs-time" d="M108 152H188" /></>}
      </g>
      {scenes.map((scene, i) => <g key={scene.name} className="rs-name" data-on={i === index} transform={`translate(${scene.x} ${scene.y})`}>
        <rect x="-42" y="-16" width="84" height="32" rx="16" />
        <text y="5">{scene.name}</text>
      </g>)}
    </svg>
    <p className="act-say" role="status"><strong>{name}</strong> {thaiKeep(text)}</p>
    <div className="rs-extra">
      {auto && <Segmented label="แสงในห้อง" options={[[false, 'ห้องสว่าง'], [true, 'ห้องมืด']]} value={dark} onChange={setDark} />}
      {fades && <button type="button" className="wp-btn wp-btn--tonal" onClick={() => replay(run + 1)}>ดูตั้งแต่ต้นอีกครั้ง</button>}
    </div>
    <button type="button" className="wp-btn wp-btn--filled" onClick={() => setIndex(now => (now + 1) % scenes.length)}>กด D7</button>
  </div>;
}
