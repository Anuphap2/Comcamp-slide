// Slides 20-34 (Uno labs). Each export is one page's activity; Activity.jsx maps slide ids to them.
import './uno.css';
import { useEffect, useReducer, useRef, useState } from 'react';
import { thaiKeep } from '../../thaiWrap.js';
import { Snippet } from '../Snippet.jsx';
import { HoldButton, Segmented } from './kit.jsx';

const stillness = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 24 · button-peek ---------- */

const wirings = {
  right: {
    name: 'ต่อถูก',
    board: 'D2 เข้ารู a12 GND เข้ารู j14',
    idle: 'ยังไม่กด เลข 1 ไหลมาเรื่อย ๆ ลองกดค้างแล้วดูเลขบรรทัดใหม่',
    down: 'กดค้างแล้วได้ 0 เพราะ D2 ต่อถึง GND ผ่านปุ่ม',
    after: 'ปล่อยแล้วกลับเป็น 1 ถ้าในคอมได้แบบนี้ แปลว่าต่อสายถูก',
  },
  missing: {
    name: 'ลืมสาย GND',
    board: 'D2 เข้ารู a12 แต่รู j14 ไม่มีสาย',
    idle: 'ดูเผิน ๆ เหมือนต่อถูก ลองกดค้างแล้วดูว่าเลขเปลี่ยนไหม',
    down: 'กดค้างแล้วยังเป็น 1 แปลว่า D2 ไปไม่ถึง GND เช็กสายที่รู j14',
    after: 'กดหรือปล่อยก็ได้ 1 ถ้าในคอมเป็นแบบนี้ เช็กสายที่รู j14',
  },
  same: {
    name: 'GND ผิดแถว',
    board: 'D2 เข้ารู a12 GND เข้ารู b12 แถวเดียวกัน',
    idle: 'ไม่ได้กดเลยแต่ได้ 0 เพราะ GND อยู่แถว 12 เดียวกับ D2 ต้องย้ายไป j14',
    down: 'กดแล้วก็ยัง 0 เพราะ D2 ต่อถึง GND ก่อนกดอยู่แล้ว',
    after: 'กดหรือปล่อยก็ได้ 0 ถ้าในคอมเป็นแบบนี้ เช็กว่าสาย GND อยู่ที่ j14',
  },
};
const wiringOptions = Object.entries(wirings).map(([key, { name }]) => [key, name]);
const gndPath = { right: 'M313 40V260H275', same: 'M216 28H130V74H77V140' };
const peekX = i => 55 + i * 22 + (i > 4 ? 22 : 0);

function PeekBoard({ wiring, down }) {
  const linked = wiring === 'same' || (wiring === 'right' && down);
  return <figure className="cmp-bb"><svg viewBox="-14 0 344 330" role="img" fontSize="26" fontWeight="700" textAnchor="middle"
    aria-label={wirings[wiring].board} data-linked={linked} data-down={down}>
    <rect className="bb-body" x="30" y="100" width="270" height="200" rx="20" />
    <rect className="bb-gap" x="157" y="100" width="16" height="200" />
    {linked && <rect className="peek-strip" x="38" y="124" width="122" height="32" rx="16" />}
    {linked && wiring === 'right' && <rect className="peek-strip" x="170" y="244" width="122" height="32" rx="16" />}
    {[12, 13, 14].map((n, j) => <g key={n}>
      <text className="bb-label" x="8" y={149 + j * 60}>{n}</text>
      {Array.from({ length: 10 }, (_, i) => <circle key={i} className="bb-hole" cx={peekX(i)} cy={140 + j * 60} r="6" />)}
    </g>)}
    {[['a', 0], ['e', 4], ['f', 5], ['j', 9]].map(([name, i]) => <text key={name} className="bb-label" x={peekX(i)} y="326">{name}</text>)}
    <path className="bw-legs" d="M143 140V156M187 140V156M143 260V244M187 260V244" />
    <rect className="bw-body" x="125" y="154" width="80" height="92" rx="12" />
    <circle className="bw-cap" cx="165" cy="200" r="27" />
    <path className="peek-wire" d="M55 40V140" />
    {gndPath[wiring]
      ? <path className="peek-wire peek-wire-gnd" d={gndPath[wiring]} />
      : <circle className="peek-empty" cx="275" cy="260" r="17" />}
    <g className="peek-tag"><rect x="17" y="6" width="76" height="44" rx="22" /><text x="55" y="37">D2</text></g>
    <g className="peek-tag peek-tag-gnd"><rect x="216" y="6" width="104" height="44" rx="22" /><text x="268" y="37">GND</text></g>
  </svg></figure>;
}

const serialRows = 6;

export function ButtonPeek() {
  const [wiring, rewire] = useState('right');
  const [down, hold] = useState(false);
  const [tried, setTried] = useState(false);
  const [{ count, digits }, print] = useState({ count: 0, digits: [] });
  const value = wiring === 'same' || (wiring === 'right' && down) ? 0 : 1;
  const pin = useRef(value);
  pin.current = value;

  // Reads the pin once per delay(), like loop(): a tap shorter than that can slip between two reads.
  useEffect(() => {
    let timer;
    const loop = () => {
      const btn = pin.current;
      print(({ count, digits }) => ({ count: count + 1, digits: [...digits.slice(-serialRows), btn] }));
      timer = setTimeout(loop, stillness() ? 600 : 150);
    };
    loop();
    return () => clearTimeout(timer);
  }, [wiring]);

  const choose = next => {
    if (next === wiring) return;
    rewire(next);
    setTried(false);
    print({ count: 0, digits: [] });
  };
  const press = on => { hold(on); if (on) setTried(true); };

  return <div className="act peek">
    <Segmented label="แบบการต่อสาย" options={wiringOptions} value={wiring} onChange={choose} />
    <div className="peek-pair">
      <PeekBoard wiring={wiring} down={down} />
      <div className="peek-serial" role="img" aria-label={`Serial Monitor กำลังพิมพ์เลข ${value}`}>
        <span>Serial Monitor</span>
        <div><pre key={count}>{digits.join('\n')}</pre></div>
      </div>
    </div>
    <p className="act-say" role="status">{thaiKeep(wirings[wiring][down ? 'down' : tried ? 'after' : 'idle'])}</p>
    <div className="act-row">
      <HoldButton down={down} onHold={press}>{down ? 'กำลังกด D2' : 'กด D2 ค้างไว้'}</HoldButton>
    </div>
  </div>;
}

/* ---------- 29 · bell-state ---------- */

const bellCode = `const int RING_HZ = 880;

// กด D3
dndMode = !dndMode;

// กด D2
if (dndMode) {
  missedCount++;
} else {
  chirp(RING_HZ, 150);
}`;
const D3_LINE = 3, COUNT_LINE = 7, CHIRP_LINE = 9;
const COOLDOWN_MS = 1000;

// The same steps as SmartDisplay.ino. The LEDs change only here, so the red one stays on while the
// missed-calls banner is up, as it does on the board.
const statusScreen = s => ({
  ...s,
  row: s.dnd ? `DND  Missed:${s.missed}` : `READY  Last:${s.missed}`,
  warn: s.dnd,
  until: 0,
});

function bell(s, { type, at }) {
  if (type === 'banner over') return statusScreen(s);
  if (type === 'D3') {
    const next = { ...s, dnd: !s.dnd, line: D3_LINE };
    if (next.dnd) return { ...statusScreen(next), said: 'เข้าโหมด DND แล้ว ไฟแดง A2 ติดแทนไฟเขียว ลองกด D2 ดู' };
    if (!s.missed) return { ...statusScreen(next), said: 'ออกจาก DND แล้ว ไฟเขียว D5 กลับมาติด' };
    return { ...next, row: `Missed: ${s.missed} call`, until: at + 2200, said: `ออกจาก DND แล้ว จอบอกว่ามีคนกดไป ${s.missed} ครั้ง` };
  }
  if (s.dnd) {
    const missed = s.missed + 1;
    return { ...statusScreen({ ...s, missed }), line: COUNT_LINE, said: `Missed เป็น ${missed} แต่กริ่งไม่ดัง ดูในโค้ดว่ารอบนี้บรรทัดไหนทำงาน` };
  }
  if (at - s.rangAt < COOLDOWN_MS) return { ...s, line: null, said: 'กดถี่ไป กริ่งดังได้วินาทีละครั้ง รอแป๊บแล้วกดใหม่' };
  return { ...s, row: '>> DING-DONG! <<', until: at + 1800, rangAt: at, line: CHIRP_LINE, said: 'กริ่งดังแล้ว ต่อไปกด D3 หนึ่งครั้ง แล้วกลับมากด D2' };
}
const bellStart = statusScreen({ dnd: false, missed: 0, rangAt: -Infinity, line: null, said: 'กริ่งพร้อมแล้ว ลองกด D2' });

function Led({ x, pin, color, on }) {
  return <g transform={`translate(${x} 0)`} className="bell-led" data-on={on} style={{ '--light': color }}>
    <path d="M0 8V3M-12 13L-16 9M12 13L16 9" />
    <circle cy="24" r="10" />
    <text y="55">{pin}</text>
  </g>;
}

export function BellState() {
  const [s, send] = useReducer(bell, bellStart);
  useEffect(() => {
    if (!s.until) return undefined;
    const timer = setTimeout(() => send({ type: 'banner over' }), s.until - Date.now());
    return () => clearTimeout(timer);
  }, [s.until]);
  const press = type => () => send({ type, at: Date.now() });
  const ringing = s.row.startsWith('>>');

  return <div className="act bell">
    <div className="bell-top">
      <pre className="bell-lcd" aria-label="จอ LCD">{'ROOM #01'.padEnd(16) + '\n' + s.row.padEnd(16)}</pre>
      <svg viewBox="0 0 108 60" fontSize="15" fontWeight="650" textAnchor="middle" role="img"
        aria-label={`${s.warn ? 'ไฟแดง A2 ติด' : 'ไฟเขียว D5 ติด'} ${ringing ? 'กริ่ง D8 ดัง' : 'กริ่ง D8 เงียบ'}`}>
        <Led x={18} pin="D5" color="#22c55e" on={!s.warn} />
        <Led x={52} pin="A2" color="#ef4444" on={s.warn} />
        <circle className="bell-buzzer" cx="84" cy="24" r="10" /><circle cx="84" cy="24" r="2.5" fill="#f4f7f3" />
        {ringing && <path key={s.until} className="bell-wave" d="M97 17q5 7 0 14M102 12q8 12 0 24" />}
        <text x="86" y="55">D8</text>
      </svg>
    </div>
    <div className="act-row">
      <button type="button" className="wp-btn wp-btn--filled" onClick={press('D2')}>กด D2</button>
      <button type="button" className="wp-btn wp-btn--tonal" onClick={press('D3')}>กด D3</button>
    </div>
    <p className="act-say" role="status">{thaiKeep(s.said)}</p>
    <Snippet code={bellCode} live={s.line === null ? [] : [s.line]}
      notes={{ [D3_LINE]: String(s.dnd), [COUNT_LINE]: String(s.missed) }} />
  </div>;
}

/* ---------- 30 · servo-pwm ---------- */

// Follows `target` the way a servo does, at a steady speed. Asks for a frame only while it is moving.
function useServo(target) {
  const [{ angle, at }, turn] = useState({ angle: target, at: 0 });
  useEffect(() => {
    if (angle === target) return undefined;
    const frame = requestAnimationFrame(now => {
      // `at` is the previous frame, 0 when starting from rest.
      const room = stillness() ? 180 : (at ? now - at : 16) * 0.36;
      const gap = target - angle;
      turn(Math.abs(gap) <= room ? { angle: target, at: 0 } : { angle: angle + Math.sign(gap) * room, at: now });
    });
    return () => cancelAnimationFrame(frame);
  }, [angle, at, target]);
  return angle;
}

const ARM = 44;

// The pin at the end of the arm runs in the slot of the bolt, so the bolt moves by cos(angle).
// It leaves the frame at exactly 90°.
function Bolt({ angle }) {
  const slide = ARM * Math.cos(angle * Math.PI / 180);
  return <svg className="bolt" viewBox="0 0 320 176" role="img" fontSize="17" fontWeight="650" textAnchor="middle"
    aria-label={angle < 90 ? 'กลอนยื่นเข้าไปในวงกบ' : 'กลอนพ้นวงกบ'}>
    <path className="bolt-door" d="M0 20a20 20 0 0 1 20-20H220V176H20a20 20 0 0 1-20-20Z" />
    <path className="bolt-frame" d="M224 0H300a20 20 0 0 1 20 20V156a20 20 0 0 1-20 20H224Z" />
    <rect className="bolt-hole" x="224" y="52" width="52" height="28" rx="4" />
    <text x="188" y="162">ประตู</text><text x="272" y="162">วงกบ</text>
    <g transform="translate(96 88)">
      <path className="bolt-tab" d="M-12 -40H12V84H-12Z" />
      <rect className="bolt-servo" x="-25" y="-28" width="50" height="100" rx="6" />
      <g transform={`translate(${slide} 0)`}>
        <path className="bolt-steel" d="M7 -33H128V-11H7Z" />
        <rect className="bolt-slot" x="-10" y="-56" width="20" height="68" rx="10" />
      </g>
      <g transform={`rotate(${-angle})`}>
        <path className="bolt-arm" d={`M0 0H${ARM}`} />
        <circle className="bolt-pin" cx={ARM} r="4" />
      </g>
      <circle className="bolt-hub" r="5" />
      <text x="72" y="16">0°</text><text y="-66">90°</text><text x="-74" y="6">180°</text>
    </g>
  </svg>;
}

const servoPresets = [[0, '0° ล็อก'], [90, '90° ปลดล็อก']];
const servoSay = angle => angle === 0 ? 'กลอนยื่นเข้าไปในวงกบ ประตูล็อกอยู่ ลองลากให้กลอนพ้นวงกบ'
  : angle < 90 ? 'กลอนเริ่มถอยแล้ว แต่ปลายยังคาอยู่ในวงกบ ลากต่ออีกนิด'
  : angle === 90 ? 'กลอนพ้นวงกบพอดี ประตูเปิดได้แล้ว'
  : 'เลย 90° ไปแล้ว กลอนถอยลึกเข้าไปอีก ประตูก็ยังเปิดได้เหมือนเดิม';

export function ServoAngle() {
  const [angle, write] = useState(0);
  return <div className="act servo">
    <Bolt angle={useServo(angle)} />
    <Snippet code={`doorServo.write(${angle});`} marks={[String(angle)]} />
    <p className="act-say" role="status">{thaiKeep(servoSay(angle))}</p>
    <input type="range" aria-label="มุม Servo" aria-valuetext={`${angle} องศา`} min="0" max="180" value={angle}
      onChange={e => write(e.target.valueAsNumber)} />
    <Segmented label="มุมที่ใช้กับประตู" options={servoPresets} value={angle} onChange={write} />
  </div>;
}

/* ---------- 31 · rfid-hook and 34 · timer-code ---------- */

// Front view, 120 x 150. Opening: the arm turns and pulls the bolt, then the door swings. Locking: the reverse.
function Door({ open }) {
  return <g className="door" data-open={open}>
    <rect className="door-frame" width="120" height="150" rx="8" />
    <rect className="door-way" x="12" y="12" width="96" height="138" />
    <g className="door-leaf">
      <rect className="door-panel" x="12" y="12" width="96" height="138" />
      <circle className="door-knob" cx="28" cy="104" r="5" />
      <rect className="bolt-steel door-bolt" x="3" y="60" width="34" height="9" />
      <rect className="bolt-servo" x="30" y="54" width="40" height="22" rx="3" />
      <path className="door-arm" d="M44 65H22" />
    </g>
  </g>;
}

const allowed = 'AA:BB:CC:DD';
const cards = {
  white: { uid: allowed, name: 'แตะบัตรขาว', color: '#ffffff' },
  other: { uid: '5E:09:B1:7C', name: 'แตะบัตรแปลก', color: '#f0a848' },
};
const AUTO_LOCK_MS = 3500;
const tapStart = { card: null, taps: 0, refused: 0, openedAt: 0, said: 'ในรายการมีบัตรขาวใบเดียว ลองแตะทีละใบแล้วดูที่ประตู' };

function tapCard(s, { type, at }) {
  if (type === 'lock') return { ...s, openedAt: 0, said: 'ครบ 3.5 วิ Servo หมุนกลับมา 0° ประตูล็อกเอง' };
  const next = { ...s, card: type, taps: s.taps + 1 };
  if (type === 'white') return { ...next, openedAt: at, said: 'UID ตรงกับในรายการ Servo ที่ D6 หมุนไป 90° ประตูเปิด' };
  return { ...next, refused: s.refused + 1, said: s.openedAt
    ? 'UID ไม่ตรงกับในรายการ แต่ประตูยังเปิดอยู่จากบัตรขาวเมื่อกี้'
    : 'UID ไม่ตรงกับในรายการ Servo ไม่ขยับ ประตูยังล็อกอยู่' };
}

export function CardTap() {
  const [s, tap] = useReducer(tapCard, tapStart);
  const open = s.openedAt > 0;
  useEffect(() => {
    if (!s.openedAt) return undefined;
    const timer = setTimeout(() => tap({ type: 'lock' }), AUTO_LOCK_MS);
    return () => clearTimeout(timer);
  }, [s.openedAt]);
  const card = cards[s.card];
  const match = card?.uid === allowed;

  return <div className="act tap">
    <svg viewBox="0 0 320 176" role="img" fontSize="17" fontWeight="650" textAnchor="middle"
      aria-label={open ? 'ประตูเปิดอยู่ Servo 90 องศา' : 'ประตูล็อกอยู่ Servo 0 องศา'}>
      <g transform="translate(6 0)">
        <rect className="tap-reader" width="142" height="150" rx="8" />
        <path className="tap-coil" d="M16 14H126V104H16ZM25 23H117V95H25ZM34 32H108V86H34Z" />
        <path className="tap-pins" d="M22 138H120" />
        <text x="71" y="124">RC522</text>
        {card && <g key={s.taps} className="tap-card">
          <rect x="24" y="24" width="94" height="60" rx="7" fill={card.color} stroke="#24374b" strokeWidth="2" />
          <path d="M34 70H72" stroke="#24374b" strokeWidth="4" opacity=".45" />
        </g>}
      </g>
      <g transform="translate(186 0)"><Door open={open} /><text x="60" y="173">Servo {open ? '90°' : '0°'}</text></g>
    </svg>
    <dl className="tap-list">
      <dt>UID ที่อ่านได้</dt><dd>{card?.uid ?? '--:--:--:--'}</dd>
      <dt>{thaiKeep('ในรายการ')}</dt><dd data-match={card && match}>{allowed}<b>{card ? match ? 'ตรง' : 'ไม่ตรง' : ''}</b></dd>
      <dt>{thaiKeep('แตะแล้วไม่ผ่าน')}</dt><dd><output>{thaiKeep(`${s.refused} ครั้ง`)}</output></dd>
    </dl>
    <p className="act-say" role="status">{thaiKeep(s.said)}</p>
    <div className="act-row">
      {Object.entries(cards).map(([key, { name, color }]) => <button type="button" key={key} className="wp-btn wp-btn--tonal"
        onClick={() => tap({ type: key, at: Date.now() })}>
        <span className="tap-chip" style={{ background: color }} />{name}
      </button>)}
    </div>
  </div>;
}

const lockCode = `// ตอนปลดล็อก จดเวลาเริ่ม
doorOpenedAt = millis();

// ใน loop() เช็กทุกรอบ
unsigned long now = millis();
if (doorOpen &&
    now - doorOpenedAt >= AUTO_LOCK_MS)
  lockDoor();`;
const OPENED_AT = 2000, LAST = 7000;

function Span({ name, ms, ours }) {
  return <div className="span" data-ours={ours}>
    <span>{name}</span><b>{ms}</b>
    <i style={{ backgroundSize: `${100 * ms / (LAST - OPENED_AT)}% 100%` }} />
  </div>;
}

export function AutoLock() {
  const [now, setNow] = useState(OPENED_AT);
  const passed = now - OPENED_AT;
  const locked = passed >= AUTO_LOCK_MS;
  const say = locked ? 'เวลาที่ผ่านไปถึง AUTO_LOCK_MS แล้ว lockDoor() ทำงาน ประตูล็อก'
    : passed ? 'เวลาที่ผ่านไปยังน้อยกว่า AUTO_LOCK_MS ประตูยังเปิดอยู่'
    : 'ประตูเพิ่งปลดล็อก ลาก now ไปข้างหน้า แล้วดูว่าประตูล็อกตอนไหน';

  return <div className="act lock">
    <div className="lock-top">
      <svg viewBox="0 0 120 150" role="img" aria-label={locked ? 'ประตูล็อก' : 'ประตูเปิด'}><Door open={!locked} /></svg>
      <p className="act-say" role="status">{thaiKeep(say)}</p>
    </div>
    <Span name="now - doorOpenedAt" ms={passed} ours />
    <Span name="AUTO_LOCK_MS" ms={AUTO_LOCK_MS} />
    <label className="lock-now"><span>now</span>
      <input type="range" aria-valuetext={`${now} มิลลิวินาที`} min={OPENED_AT} max={LAST} step="100" value={now}
        onChange={e => setNow(e.target.valueAsNumber)} />
      <b>{now} ms</b>
    </label>
    <Snippet code={lockCode} live={locked ? [7] : []}
      notes={{ 1: String(OPENED_AT), 4: String(now), 6: String(locked) }} />
  </div>;
}
