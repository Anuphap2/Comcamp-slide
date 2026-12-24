import './styles/foundation.css';
import { useId } from 'react';
import {
  Breadboard, ButtonSwitch, Buzzer, Circuit, Dht11, JumperWire, Knob, Lamp, LightSensor, Picture, PushButton, Rails,
  Resistor, Strip, Tag,
} from './CircuitArt.jsx';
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
function Parts({ electric = false }) {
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
        <JumperWire />
      </g>
      <text x="133" y="172">
        สายจัมเปอร์
      </text>
      <g transform="translate(406 78) scale(0.85)">
        <PushButton />
      </g>
      <text x="406" y="172">
        ปุ่มกด
      </text>
      <g transform="translate(133 270) scale(0.8)">
        <Buzzer />
      </g>
      <text x="133" y="368">
        ตัวส่งเสียง
      </text>
      <g transform="translate(407 273) rotate(-90)">
        <Breadboard />
      </g>
      <text x="407" y="368">
        เบรดบอร์ด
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
function GroundClip() {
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
function ButtonClip() {
  return <ClipPlayer label="กดปุ่มแล้วไฟดับ ผิดตรงไหน">{(frame) => <ButtonFrame {...frame} />}</ClipPlayer>;
}
function Signals() {
  return (
    <Picture label="ตัวรับแสง LDR ตัวหมุนปรับค่า 10 กิโลโอห์ม และตัววัดอุณหภูมิความชื้น DHT11">
      {[0, 184, 368].map((x) => (
        <rect key={x} className="parts-tile" x={x} y="14" width="172" height="362" rx="22" />
      ))}
      <g transform="translate(86 133)">
        <LightSensor />
      </g>
      <g transform="translate(270 146)">
        <Knob />
      </g>
      <g transform="translate(394 63)">
        <Dht11 />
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
