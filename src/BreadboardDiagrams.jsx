import { Cue, useSequence } from './Playback.jsx';
import { KeepTerms } from './SlideText.jsx';
import { thaiKeep } from './thaiWrap.js';
import { BoardSwitch, SlideBoard3D, useBoard3D } from './board3d/SlideBoard3D.jsx';

const INK = '#132a43';
const TEAL = '#00878f';
const TEAL_DARK = '#005f66';
const RED = '#c8342b';
const BLUE = '#2563eb';
const GREEN = '#059669';
const AMBER = '#d95b0c';
const PURPLE = '#6d28d9';
const SLATE = '#334155';
const GREEN_INK = '#047857';
const ORANGE = '#b84a00';
const PINK = '#be185d'; // red-light signals: red itself means power

// `wiringId` (a key of companion wiring.js) adds the 2D | 3D switch to the figure.
function StepLayout({ label, caption, steps, children, wiringId, h = 362 }) {
  const { ref, mode, setMode, dark } = useBoard3D();
  return (
    <div className="grid-2 board-steps">
      <figure className="card" ref={ref}>
        {wiringId && <BoardSwitch mode={mode} onChange={setMode} />}
        {wiringId && mode === '3d' ? (
          <SlideBoard3D
            id={wiringId}
            dark={dark}
            onClose={() => setMode('2d')}
            fallback={
              <svg viewBox={`0 0 560 ${h}`} width="100%" role="img" aria-label={label}>
                {children}
              </svg>
            }
          />
        ) : (
          <svg viewBox={`0 0 560 ${h}`} width="100%" role="img" aria-label={label}>
            {children}
          </svg>
        )}
        {caption && <figcaption>{thaiKeep(caption)}</figcaption>}
      </figure>
      <div style={{ display: 'grid', gap: '.32em', alignContent: 'center' }}>
        {steps.map(([title, text], i) => (
          <div key={title} className="card static-step">
            <strong>
              {i + 1} · <KeepTerms>{title}</KeepTerms>
            </strong>
            <p><KeepTerms>{text}</KeepTerms></p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PinBadge({ x, y, text, color = TEAL_DARK, w = 68 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-15} width={w} height={30} rx={8} fill={color} />
      <text y={6} textAnchor="middle" fill="white" fontSize="15" fontWeight="700" fontFamily="var(--mono)">
        {text}
      </text>
    </g>
  );
}

function Rails({ x = 22, y = 26, h = 304, plus = '5V', showPlus = true }) {
  return (
    <g>
      <rect x={x} y={y} width={54} height={h} rx={10} fill="#edf2f7" stroke="#cbd5e1" strokeWidth="1.5" />
      {showPlus && (
        <>
          <line x1={x + 12} y1={y + 24} x2={x + 12} y2={y + h - 14} stroke={RED} strokeWidth="3.5" />
          <text x={x + 12} y={y + 17} textAnchor="middle" fill={RED} fontSize="15" fontWeight="700">
            +
          </text>
        </>
      )}
      <line x1={x + 40} y1={y + 24} x2={x + 40} y2={y + h - 14} stroke="#1d4ed8" strokeWidth="3.5" />
      <text x={x + 40} y={y + 17} textAnchor="middle" fill="#1d4ed8" fontSize="15" fontWeight="700">
        −
      </text>
      {Array.from({ length: 8 }, (_, i) => {
        const cy = y + 36 + i * Math.min(35, (h - 50) / 7);
        return (
          <g key={i}>
            {showPlus && <circle cx={x + 12} cy={cy} r="4.5" fill="white" stroke={RED} strokeWidth="1.8" />}
            <circle cx={x + 40} cy={cy} r="4.5" fill="white" stroke="#1d4ed8" strokeWidth="1.8" />
          </g>
        );
      })}
      {showPlus && (
        <text x={x + 10} y={350} textAnchor="middle" fill={RED} fontSize="13" fontWeight="700">
          {plus}
        </text>
      )}
      <text x={x + 44} y={350} textAnchor="middle" fill={SLATE} fontSize="13" fontWeight="700">
        GND
      </text>
    </g>
  );
}

function HoleGrid({ x = 104, y = 44, rows = [12, 14, 16, 18, 20], cols = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'], rowGap = 48, colGap = 28, trenchGap = 24, highlightRow = null, highlightHalf = 'left', outsideLabels = false }) {
  const half = Math.min(5, cols.length);
  const w = (cols.length - 1) * colGap + (cols.length > 5 ? trenchGap : 0) + 52;
  const h = (rows.length - 1) * rowGap + 56;
  const colX = (i) => x + 36 + i * colGap + (i >= 5 ? trenchGap : 0);
  const rowY = (idx) => y + 30 + idx * rowGap;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#edf2f7" stroke="#cbd5e1" strokeWidth="1.5" />
      {cols.length > 5 && (
        <rect
          x={x + 36 + 4 * colGap + colGap / 2 - 4}
          y={y}
          width={trenchGap - 4}
          height={h}
          fill="#cbd5e1"
        />
      )}
      {highlightRow !== null && rows.includes(highlightRow) && (
        <rect
          x={highlightHalf === 'left' ? colX(0) - 11 : colX(5) - 11}
          y={rowY(rows.indexOf(highlightRow)) - 12}
          width={(half - 1) * colGap + 22}
          height={24}
          rx={12}
          fill={TEAL}
          fillOpacity="0.28"
          stroke={TEAL}
          strokeWidth="2"
        />
      )}
      {cols.map((c, i) => (
        <text key={c} x={colX(i)} y={y + 16} textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
          {c}
        </text>
      ))}
      {rows.map((r, ri) => (
        <g key={r}>
          <text x={x + (outsideLabels ? -12 : 15)} y={rowY(ri) + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
            {r}
          </text>
          {cols.map((c, ci) => (
            <circle key={c} cx={colX(ci)} cy={rowY(ri)} r="4.8" fill="#475569" />
          ))}
        </g>
      ))}
    </g>
  );
}

// Wiring map: board pins on the left, the breadboard rails in the middle, parts on the right.
// Every row is one wire at one height, so each can be followed on its own. A dot is a hole in a rail;
// a wire that only crosses a rail has a gap around it. Rows: [board pin, part leg, colour, rail, keepPin].
// Names for the page turn (pageTurn.js): `keepPin` is a pin tag, `keep` the box of a part, and `keepWired`
// the box with its wires.
const RAIL_X = { '+': 152, '−': 218 };
const RAIL_INK = { '+': RED, '−': INK };

// Lines break only between wires, never inside "X → Y".
const list = (text) => text.split(' · ').flatMap((part, i, all) => [
  <span className="keep-together" key={i}>{part}{i < all.length - 1 && ' ·'}</span>, ' ',
]);

function WireMap({ board, parts, pitch, gap = 10, h, plusFrom = 0, foot = 26, size = 17, children }) {
  let y = 10;
  const boxes = parts.map((part) => {
    const top = y;
    const rows = part.rows.map((row, i) => ({ row, y: top + pitch * (i + 0.5) }));
    y = top + pitch * part.rows.length + gap;
    return { ...part, top, height: pitch * part.rows.length, rows };
  });
  const rows = boxes.flatMap((box) => box.rows);
  const bottom = y - gap;
  const rails = ['+', '−'].filter((sign) => rows.some(({ row }) => row[3] === sign));
  const wire = (x1, x2, cy, color) => (
    <g key={x1}>
      <path d={`M${x1} ${cy}H${x2}`} stroke="var(--md-surface)" strokeWidth="11" />
      <path d={`M${x1} ${cy}H${x2}`} stroke={color} strokeWidth="4.5" />
    </g>
  );
  return (
    <g fontWeight="700" fontSize={size}>
      <rect x={4} y={4} width={104} height={bottom + foot} rx={14} fill="#0b0f19" />
      <text x={56} y={bottom + foot - 6} textAnchor="middle" fill="white">{board}</text>
      {rails.map((sign) => (
        <g key={sign}>
          <path d={`M${RAIL_X[sign]} ${sign === '+' && plusFrom ? rows[plusFrom].y - pitch / 2 + 3 : 8}V${bottom + 2}`} stroke={RAIL_INK[sign]} strokeWidth="9" strokeLinecap="round" />
          <text x={RAIL_X[sign]} y={bottom + foot - 6} textAnchor="middle" fill={RAIL_INK[sign]}>{`ราง ${sign}`}</text>
        </g>
      ))}
      {boxes.map(({ name, top, height, rows: own, art, keep, keepWired }) => (
        <g key={name} data-keep={keepWired}>
          <g data-keep={keep}>
            <rect x={272} y={top} width={284} height={height} rx={10} fill="var(--md-surface-container-lowest)" stroke="var(--md-outline-variant)" strokeWidth="1.5" />
            <text x={544} y={top + height / 2 + size * 0.36} textAnchor="end" fill={INK}>{name}</text>
          </g>
          {own.map(({ row: [pin, leg, color, rail, keepPin], y: cy }) => (
            <g key={cy} fill="none">
              {rail ? (
                <>
                  {pin && wire(104, RAIL_X[rail], cy, color)}
                  {wire(RAIL_X[rail], 278, cy, color)}
                  <circle cx={RAIL_X[rail]} cy={cy} r="7" fill="white" stroke={color} strokeWidth="4" />
                </>
              ) : wire(104, 278, cy, color)}
              <text x={286} y={cy + size * 0.36} fill={color}>{leg}</text>
              {pin && (
                <g data-keep={keepPin}>
                  <rect x={46} y={cy - pitch * 0.45} width={62} height={pitch * 0.9} rx={7} fill={color} stroke="white" strokeWidth="1" />
                  <text x={77} y={cy + size * 0.36} textAnchor="middle" fill="white" fontFamily="var(--mono)">{pin}</text>
                </g>
              )}
            </g>
          ))}
          {art && art(own.map((row) => row.y))}
        </g>
      ))}
      {children?.(bottom)}
    </g>
  );
}

// Voltage divider between its three rows: LDR on top, R 10k below, sharing the middle row.
const divider = (ldr, res) => ([a, b, c]) => (
  <g>
    <path d={`M376 ${a}V${c}`} stroke={SLATE} strokeWidth="3" />
    {[a, b, c].map((y) => <circle key={y} cx={376} cy={y} r="4.5" fill={SLATE} />)}
    <circle cx={376} cy={(a + b) / 2} r="10" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
    <rect x={368} y={(b + c) / 2 - 10} width={16} height={20} rx={4} fill="#edc788" stroke="#926b32" strokeWidth="2.5" />
    <text x={394} y={(a + b) / 2 + 6} fill={INK}>{ldr}</text>
    <text x={394} y={(b + c) / 2 + 6} fill={INK}>{res}</text>
  </g>
);
const button = (name, pin) => ({ name, rows: [[pin, 'ขาซ้ายบน', BLUE], [null, 'ขาขวาล่าง', SLATE, '−']] });
const signalParts = [
  { name: 'LED เขียว', rows: [['D5', 'ขา + ผ่าน R 220Ω', GREEN_INK], [null, 'ขา −', SLATE, '−']] },
  { name: 'LED แดง', rows: [['A2', 'ขา + ผ่าน R 220Ω', PINK], [null, 'ขา −', SLATE, '−']] },
  { name: 'Buzzer', rows: [['D8', 'ขา +', ORANGE], [null, 'ขา −', SLATE, '−']] },
];

// LAB 1B: D2 bell (existing) + D3 quiet button + D8 passive Piezo
export function DoorbellBoard() {
  const [step, setStep] = useSequence(3);
  const steps = [
    ['คงปุ่มกริ่ง D2 เดิมไว้', 'ปุ่มแรกคร่อมร่องที่แถว 12–14 ต่อ a12 ไป D2 และ j14 ลงรางลบ (−) เหมือนเดิม'],
    ['เพิ่มปุ่มเงียบที่ D3', 'วางปุ่มที่สองคร่อมร่องแถว 20–22 ต่อ a20 ไป D3 และ j22 ลงรางลบ (−) ไม่ต้องต่อ 5V'],
    ['เพิ่ม Piezo ที่ D8', 'เสียบตัวส่งเสียงคนละแถว ขา + ไป D8 ขา − ลงรางลบ (−) แล้วต่อรางลบกลับ Uno GND'],
  ];
  return (
    <StepLayout
      label="ผังเบรดบอร์ด LAB 1 ต่อปุ่ม D2 ปุ่ม D3 และตัวส่งเสียง Piezo D8 บน Uno จริง"
      caption="ถอดสาย USB ก่อนเสียบสายเสมอ · ปุ่มทั้งสองไม่ต้องต่อไฟ 5V"
      steps={steps}
      onSelect={setStep}
    >
      <Rails x={14} y={24} h={295} showPlus={false} />
      <HoleGrid x={92} y={24} rows={[12, 14, 17, 20, 22]} rowGap={52} colGap={26} trenchGap={22} />

      {/* GND link from rail */}
      <path d="M54 305 V334 H132" fill="none" stroke={SLATE} strokeWidth="5" strokeLinecap="round" />
      <PinBadge x={170} y={334} text="Uno GND" color={SLATE} w={86} />

      {/* Button 1 (D2) rows 12-14 */}
      <g>
        <rect x={222} y={46} width={64} height={64} rx={10} fill="#1e293b" />
        <circle cx={254} cy={78} r={19} fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
        <path d="M128 54 H232" stroke={TEAL} strokeOpacity=".35" strokeWidth="14" />
        <path d="M128 54 H115 V14 H485" fill="none" stroke={TEAL} strokeWidth="5" strokeLinecap="round" />
        <PinBadge x={515} y={16} text="D2" color={TEAL_DARK} w={56} />
        <path d="M276 106 H386" stroke={SLATE} strokeOpacity=".35" strokeWidth="14" />
        <path d="M386 106 H420 V142 H54" fill="none" stroke={SLATE} strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Button 2 (D3) rows 20-22 */}
      <g>
        <rect x={222} y={202} width={64} height={64} rx={10} fill="#1e293b" />
        <circle cx={254} cy={234} r={19} fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
        <path d="M128 210 H232" stroke={PURPLE} strokeOpacity=".35" strokeWidth="14" />
        <path d="M128 210 V185 H485" fill="none" stroke={PURPLE} strokeWidth="5" strokeLinecap="round" />
        <PinBadge x={515} y={185} text="D3" color={PURPLE} w={56} />
        <path d="M276 262 H386" stroke={SLATE} strokeOpacity=".35" strokeWidth="14" />
        <path d="M386 262 H420 V290 H54" fill="none" stroke={SLATE} strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Piezo (D8) */}
      <g>
        <circle cx={496} cy={276} r={34} fill="#111827" stroke="#475569" strokeWidth="3" />
        <circle cx={496} cy={276} r={8} fill="#020617" />
        <text x={476} y={266} fill="#f87171" fontSize="16" fontWeight="700">
          +
        </text>
        <text x={510} y={266} fill="#94a3b8" fontSize="16" fontWeight="700">
          −
        </text>
        <text x={453} y={239} textAnchor="middle" fill={INK} fontSize="14" fontWeight="700">
          Piezo
        </text>
        <path d="M476 244 V120 H492" fill="none" stroke={AMBER} strokeWidth="5" strokeLinecap="round" />
        <PinBadge x={515} y={115} text="D8" color={AMBER} w={56} />
        <path d="M510 308 V334 H214" fill="none" stroke={SLATE} strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </StepLayout>
  );
}

// LAB 2A: Add Potentiometer (A1) + RGB Module (D9/D10/D11) onto existing LAB 1 Uno breadboard
export function LampBoard() {
  const [step, setStep] = useSequence(3);
  const steps = [
    ['จ่ายไฟเข้ารางข้างแผง', 'ถอด USB ก่อน ต่อ 5V ของ Uno เข้าราง + และ GND เข้าราง − ช่วงเดียวกัน (คงปุ่ม LAB 1 ไว้)'],
    ['เสียบตัวหมุน 10 kΩ → A1', 'เสียบ 3 ขาลงคนละแถว (แถว 3, 4, 5) ขาริมลงราง + และ − ส่วนขากลาง (แถว 4) ไปขา A1'],
    ['ต่อโมดูล RGB → D9, D10, D11', 'ดูป้ายบนโมดูล: R → D9, G → D10, B → D11 และขาลบร่วม (−) ลงราง −'],
  ];
  return (
    <StepLayout
      label="ผังต่อสาย LAB 2 เพิ่มตัวหมุน A1 และโมดูล RGB D9 D10 D11 บน Uno จริง"
      caption="เก็บสายปุ่ม D2, D3 และ Piezo D8 จาก LAB 1 ไว้เดิม · ใช้เฉพาะขาที่มีเครื่องหมาย ~ (9, 10, 11)"
      steps={steps}
      onSelect={setStep}
    >
      <Rails x={16} y={24} h={295} plus="5V" />
      <HoleGrid outsideLabels x={94} y={24} rows={[3, 4, 5, 7, 8]} cols={['a', 'b', 'c', 'd', 'e']} rowGap={48} colGap={28} />

      {/* Power from Uno */}
      <g>
        <PinBadge x={148} y={336} text="Uno 5V" color={RED} w={76} />
        <PinBadge x={244} y={336} text="Uno GND" color={SLATE} w={84} />
        <path d="M28 305 V336 H110" fill="none" stroke={RED} strokeWidth="4.5" />
        <path d="M56 305 V314 H244 V321" fill="none" stroke={SLATE} strokeWidth="4.5" />
      </g>

      {/* Potentiometer on rows 3,4,5 */}
      <g>
        <rect x={115} y={46} width={34} height={114} rx={10} fill="#475569" stroke={INK} strokeWidth="2.5" />
        <circle cx={132} cy={101} r={22} fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
        <line x1={132} y1={101} x2={119} y2={85} stroke="white" strokeWidth="4" strokeLinecap="round" />
        <text x={294} y={62} fontSize="14" fontWeight="700" fill={INK}>
          ตัวหมุน 10 kΩ (แถว 3–5)
        </text>
        {/* Row 3 -> +5V */}
        <path d="M158 54 H227 V12 H7 V60 H28" fill="none" stroke={RED} strokeWidth="4.5" strokeLinecap="round" />
        {/* Row 5 -> GND */}
        <path d="M158 150 H214 V166 H56" fill="none" stroke={SLATE} strokeWidth="4.5" strokeLinecap="round" />
        {/* Middle Row 4 -> A1 */}
        <path d="M132 102 H242" stroke={TEAL} strokeOpacity=".3" strokeWidth="14" />
        <path d="M242 102 H326" fill="none" stroke={TEAL} strokeWidth="5" strokeLinecap="round" />
        <PinBadge x={364} y={102} text="Uno A1" color={TEAL_DARK} w={76} />
      </g>

      {/* RGB Module */}
      <g>
        <rect x={312} y={168} width={104} height={116} rx={12} fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
        <circle cx={364} cy={205} r={22} fill="url(#rgb-glow)" stroke="white" strokeWidth="2.5" />
        <defs>
          <linearGradient id="rgb-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <text x={364} y={244} textAnchor="middle" fill="white" fontSize="14" fontWeight="700">
          โมดูล RGB
        </text>
        <text x={364} y={266} textAnchor="middle" fill="#cbd5e1" fontSize="12" fontFamily="var(--mono)">
          R · G · B · −
        </text>
        {/* R G B wires */}
        <path d="M416 184 H478" fill="none" stroke={RED} strokeWidth="5" />
        <PinBadge x={516} y={184} text="D9 (R)" color={RED} w={76} />
        <path d="M416 218 H478" fill="none" stroke={GREEN} strokeWidth="5" />
        <PinBadge x={516} y={218} text="D10 (G)" color={GREEN} w={76} />
        <path d="M416 252 H478" fill="none" stroke={BLUE} strokeWidth="5" />
        <PinBadge x={516} y={252} text="D11 (B)" color={BLUE} w={76} />
        {/* RGB GND -> - rail */}
        <path d="M364 284 V304 H56" fill="none" stroke={SLATE} strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </StepLayout>
  );
}

// LAB 2B: Close-up Voltage Divider LDR + 10kΩ -> A0
export function LdrBoard() {
  const [step, setStep] = useSequence(3);
  const steps = [
    ['เสียบ LDR ที่แถว 30 กับ 34', 'LDR ไม่มีขั้ว เสียบขาหนึ่งที่ a30 อีกขาที่ a34 แล้วโยง c30 เข้าราง + (5V)'],
    ['เสียบ R 10 kΩ ที่แถว 34 กับ 38', 'ตัวต้านทาน 10 kΩ ไม่มีขั้ว เสียบที่ b34 กับ b38 แล้วโยง c38 ลงราง − (GND)'],
    ['อ่านค่าจากจุดร่วมแถว 34 → A0', 'รู a34, b34, c34 เชื่อมกันใต้แผง! โยงสายจาก c34 ไปเข้าขา A0 ของ Uno'],
  ];
  return (
    <StepLayout
      label="ผังเบรดบอร์ดวงจรแบ่งแรงดัน LDR กับตัวต้านทาน 10 กิโลโอห์ม เข้าขา A0"
      caption="แถว 34 (สีเขียวฟ้า) คือจุดพบกันของ LDR, ตัวต้านทาน 10 kΩ และสายสัญญาณไป A0"
      steps={steps}
      onSelect={setStep}
    >
      <Rails x={18} y={26} h={295} plus="5V" />
      <HoleGrid
        outsideLabels
        x={106}
        y={26}
        rows={[30, 32, 34, 36, 38]}
        cols={['a', 'b', 'c', 'd', 'e']}
        rowGap={54}
        colGap={38}
        highlightRow={step >= 2 ? 34 : null}
      />

      {/* Step 1: LDR a30-a34 + c30->5V */}
      <g>
        <line x1={142} y1={56} x2={142} y2={164} stroke="#92400e" strokeWidth="5" />
        <circle cx={142} cy={110} r={22} fill="#fde68a" stroke="#b45309" strokeWidth="3.5" />
        <path d="M128 110 h6 l4 -9 l6 18 l6 -18 l5 9 h5" fill="none" stroke="#92400e" strokeWidth="2.8" />
        <path d="M218 56 H240 V12 H7 V62 H30" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" />
        <text x={346} y={50} fill={RED} fontSize="14" fontWeight="700">
          c30 → ราง + (5V) · LDR (a30–a34)
        </text>
      </g>

      {/* Step 2: R 10k b34-b38 + c38->GND */}
      <g>
        <line x1={180} y1={164} x2={180} y2={272} stroke="#475569" strokeWidth="5" />
        <rect x={166} y={190} width={28} height={56} rx={8} fill="#edc788" stroke="#926b32" strokeWidth="2.5" />
        <rect x={166} y={199} width={28} height={7} fill="#78350f" />
        <rect x={166} y={211} width={28} height={7} fill="#111827" />
        <rect x={166} y={223} width={28} height={7} fill="#ea580c" />
        <text x={346} y={225} fill={INK} fontSize="14" fontWeight="700">
          R 10 kΩ (b34–b38)
        </text>
        <path d="M218 272 V304 H58" fill="none" stroke={SLATE} strokeWidth="5" strokeLinecap="round" />
        <text x={346} y={302} fill={SLATE} fontSize="14" fontWeight="700">
          c38 → ราง − (GND)
        </text>
      </g>

      {/* Step 3: Row 34 common node -> A0 */}
      <g>
        <path d="M218 164 H452" fill="none" stroke={TEAL} strokeWidth="6" strokeLinecap="round" />
        <circle cx={218} cy={164} r="8" fill={TEAL} stroke="white" strokeWidth="2.5" />
        <PinBadge x={496} y={164} text="Uno A0" color={TEAL_DARK} w={84} />
        <rect x={346} y={114} width={196} height={32} rx={8} fill="#e0f2fe" stroke={TEAL} strokeWidth="1.5" />
        <text x={444} y={135} textAnchor="middle" fill={TEAL_DARK} fontSize="13.5" fontWeight="700">
          จุดร่วม a34 = b34 = c34
        </text>
      </g>
    </StepLayout>
  );
}

// LAB 3: Add ONLY DHT11 (3 wires) onto existing Day 1 morning breadboard
export function DhtBoard() {
  const [step, setStep] = useSequence(3);
  const steps = [
    ['วางโมดูล DHT11 บนแถวว่าง 3 แถว', 'คงสาย LAB 1–2 ทั้งหมดไว้! ถอด USB ก่อน แล้วเสียบขาโมดูล 3 ขาลงคนละแถว'],
    ['ต่อไฟเลี้ยง + และ − ให้ตรงป้าย', 'อ่านป้าย + / VCC และ − / GND บนโมดูลจริง (ห้ามเดาจากสีสาย) โยงลงราง + และ −'],
    ['ต่อขาข้อมูล DATA / S → D4', 'โยงขาข้อมูล (ป้าย out / DATA / S) ไปเสียบที่ขา D4 ของ Uno เสร็จแล้วให้พี่ตรวจ'],
  ];
  return (
    <StepLayout
      label="ผังต่อสาย LAB 3 เพิ่มโมดูล DHT11 เพียง 3 เส้นลงบนแผงเดิม"
      caption="บ่ายนี้เพิ่มแค่ 3 เส้น! ถอด USB ก่อนเสียบ และอ่านป้ายขาจริงบนโมดูล DHT11 ทุกครั้ง"
      steps={steps}
      onSelect={setStep}
    >
      <Rails x={18} y={26} h={295} plus="5V" />
      <HoleGrid x={104} y={56} rows={[24, 25, 26, 27, 28]} cols={['a', 'b', 'c', 'd', 'e']} rowGap={46} colGap={34} />

      <rect x={104} y={14} width={220} height={30} rx={8} fill="#dcfce7" stroke={GREEN} strokeWidth="1.5" />
      <text x={214} y={34} textAnchor="middle" fill="#166534" fontSize="13.5" fontWeight="700">
        สาย LAB 1–2 ยังอยู่ครบบนแผงเดิม!
      </text>

      {/* DHT11 Module */}
      <g>
        <rect x={380} y={96} width={100} height={144} rx={10} fill="#0284c7" stroke="#0369a1" strokeWidth="3" />
        <g fill="#bae6fd" opacity=".8">
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}-${c}`} x={396 + c * 24} y={114 + r * 22} width={16} height={13} rx={2} />
            )),
          )}
        </g>
        <text x={430} y={220} textAnchor="middle" fill="white" fontSize="15" fontWeight="700">
          DHT11
        </text>
        {/* 3 legs — labels placed cleanly ABOVE each wire */}
        <text x={372} y={123} textAnchor="end" fill={RED} fontSize="13" fontWeight="700" fontFamily="var(--mono)">
          + / VCC
        </text>
        <text x={372} y={169} textAnchor="end" fill={TEAL_DARK} fontSize="13" fontWeight="700" fontFamily="var(--mono)">
          DATA/S
        </text>
        <text x={372} y={215} textAnchor="end" fill={SLATE} fontSize="13" fontWeight="700" fontFamily="var(--mono)">
          − / GND
        </text>
      </g>

      {/* Step 2: VCC + GND */}
      <g>
        <path d="M380 132 H242 V106 H86 V92 H30" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" />
        <path d="M380 224 H242 V295 H86 V276 H58" fill="none" stroke={SLATE} strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Step 3: DATA -> D4 */}
      <g>
        <path d="M380 178 H274 V276 H472" fill="none" stroke={TEAL} strokeWidth="5.5" strokeLinecap="round" />
        <PinBadge x={508} y={276} text="Uno D4" color={TEAL_DARK} w={84} />
      </g>
    </StepLayout>
  );
}

// LAB 4: Add IR Receiver (3 wires -> D7)
export function IrBoard() {
  const [step, setStep] = useSequence(3);
  const steps = [
    ['วางตัวรับ IR บนแถวว่าง 3 แถว', 'ถอด USB ก่อน เสียบตัวรับ IR แยก 3 แถว หันโดมรับสัญญาณออกด้านหน้าโต๊ะ'],
    ['ต่อ VCC (5V) และ GND ตามผังรุ่นจริง', 'สำคัญมาก: ตัวรับ IR ต่างรุ่นเรียงขาต่างกัน ให้ดูป้าย/ผังรุ่นจริงจากพี่ก่อนเสียบไฟ!'],
    ['ต่อขา OUT / S → D7', 'โยงขาสัญญาณไปขา D7 ของ Uno (ขา A0 ยังใช้กับ LDR เดิม) ถ้าไม่มีตัวรับใช้ปุ่ม D3 ต่อได้'],
  ];
  return (
    <StepLayout
      label="ผังต่อสาย LAB 4 เพิ่มตัวรับสัญญาณรีโมต IR ที่ขา D7"
      caption="ตรวจลำดับขาตัวรับ IR จากรุ่นจริงกับพี่ TA ก่อนเสียบ USB ทุกครั้ง"
      steps={steps}
      onSelect={setStep}
    >
      <Rails x={18} y={26} h={295} plus="5V" />
      <HoleGrid x={104} y={56} rows={[15, 16, 17, 18, 19]} cols={['a', 'b', 'c', 'd', 'e']} rowGap={46} colGap={34} />

      <rect x={104} y={14} width={432} height={30} rx={8} fill="#fef3c7" stroke={AMBER} strokeWidth="1.5" />
      <text x={320} y={34} textAnchor="middle" fill="#9a3412" fontSize="13.5" fontWeight="700">
        ห้ามเดาขาตัวรับ IR จากรูป — อ่านป้าย S / + / − หรือถามพี่ TA ก่อนเสียบไฟ
      </text>

      {/* IR receiver body */}
      <g>
        <rect x={378} y={96} width={76} height={100} rx={10} fill="#1e293b" stroke="#475569" strokeWidth="3" />
        <circle cx={416} cy={146} r={22} fill="#0f172a" stroke="#64748b" strokeWidth="3" />
        <text x={416} y={216} textAnchor="middle" fill={INK} fontSize="14" fontWeight="700">
          ตัวรับ IR
        </text>
        <text x={370} y={107} textAnchor="end" fill={TEAL_DARK} fontSize="13" fontWeight="700" fontFamily="var(--mono)">
          OUT / S
        </text>
        <text x={370} y={141} textAnchor="end" fill={SLATE} fontSize="13" fontWeight="700" fontFamily="var(--mono)">
          GND / −
        </text>
        <text x={370} y={175} textAnchor="end" fill={RED} fontSize="13" fontWeight="700" fontFamily="var(--mono)">
          VCC / +
        </text>
      </g>

      <g>
        <path d="M378 184 H242 V295 H86 V276 H30" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" />
        <path d="M378 150 H210 V246 H58" fill="none" stroke={SLATE} strokeWidth="5" strokeLinecap="round" />
      </g>

      <g>
        <path d="M378 116 H274 V276 H472" fill="none" stroke={TEAL} strokeWidth="5.5" strokeLinecap="round" />
        <PinBadge x={508} y={276} text="Uno D7" color={TEAL_DARK} w={84} />
      </g>
    </StepLayout>
  );
}

// LAB 5.1: NodeMCU 3.3V Smart Room Breadboard
export function EspRoomBoard() {
  const steps = [
    ['3V3 → ราง + และ GND → ราง −', list('ห้ามใช้ VIN, VU หรือ 5V')],
    ['ต่อแสง LDR + R 10 kΩ → A0', list('LDR ที่ a12–a16 · R 10 kΩ ที่ b16–b20 แล้วโยงสายจากช่อง c')],
    ['ต่อโมดูล DHT11 → D6', list('ใช้รุ่น 3.3V · VCC → ราง + · GND → ราง − · DATA → D6')],
    ['ต่อโมดูล RGB → D1, D2, D5', list('R → D1 · G → D2 · B → D5 · ขา − → ราง −')],
  ];
  return (
    <StepLayout
      wiringId="room-wiring"
      h={400}
      label="ผังต่อสาย LAB 5: 3V3 เข้าราง + และ GND เข้าราง − · c12 ไปราง +, c16 ไป A0, c20 ไปราง − · DHT11 DATA ไป D6 · RGB ไป D1 D2 D5 ขาลบลงราง −"
      caption="ให้พี่ TA ตรวจก่อนเสียบ USB"
      steps={steps}
    >
      <WireMap
        board="NodeMCU"
        pitch={33}
        gap={12}
        size={18}
        parts={[
          {
            name: '',
            rows: [['3V3', 'รู c12', RED, '+'], ['A0', 'รู c16', TEAL_DARK, null, 'pin-a0'], ['GND', 'รู c20', SLATE, '−']],
            art: divider('LDR a12–a16', 'R 10 kΩ b16–b20'),
          },
          { name: 'DHT11', rows: [[null, 'VCC', RED, '+'], ['D6', 'DATA', BLUE], [null, 'GND', SLATE, '−']] },
          { name: 'โมดูล RGB', rows: [['D1', 'R', PINK, null, 'pin-d1'], ['D2', 'G', GREEN_INK], ['D5', 'B', BLUE], [null, 'ขา −', SLATE, '−']] },
        ]}
      />
    </StepLayout>
  );
}

// Upgraded Smart Home LAB 1: LCD 1602 I2C + 2 Buttons + Buzzer + LEDs
export function SmartDisplayBoard() {
  const steps = [
    ['จอ LCD 1602 I2C', list('GND → ราง − · VCC → 5V · SDA → A4 · SCL → A5 · ตั้ง Type = PCF8574 · Address = 32 · LCD_ADDR = 0x20')],
    ['ปุ่มกด 2 ตัว', list('วางคร่อมร่องกลาง · ขาซ้ายบน → D2 / D3 · ขาขวาล่าง → ราง −')],
    ['Buzzer', list('ขา + → D8 · ขา − → ราง −')],
    ['ไฟสถานะ', list('LED เขียว → R 220Ω → D5 · LED แดง → R 220Ω → A2 · ขา − → ราง −')],
  ];
  return (
    <StepLayout
      wiringId="bell-wires"
      h={410}
      label="ผังต่อสาย LAB 1: GND เข้าราง − เส้นเดียว · LCD VCC ไป 5V, SDA ไป A4, SCL ไป A5 · ปุ่ม D2 และ D3 · LED D5 และ A2 ผ่าน R 220Ω · Buzzer D8 · ขาลบทุกตัวลงราง −"
      caption="หยุด Simulation ก่อนต่อสาย"
      steps={steps}
    >
      <WireMap
        board="Uno"
        pitch={24}
        gap={6}
        parts={[
          { name: 'จอ LCD', keepWired: 'lcd', rows: [['GND', 'GND', SLATE, '−'], ['5V', 'VCC', RED], ['A4', 'SDA', TEAL_DARK], ['A5', 'SCL', TEAL_DARK]] },
          button('ปุ่มกริ่ง', 'D2'),
          button('ปุ่ม DND', 'D3'),
          ...signalParts,
        ]}
      />
    </StepLayout>
  );
}

// Upgraded Smart Home LAB 2: RC522 RFID (3.3V!) + 9G Servo (D6) + LCD
export function RfidDoorBoard() {
  const steps = [
    ['RC522 RFID', list('VCC → 3.3V ห้ามลงราง + · GND → ราง − · RST → D9 · SDA (SS) → D10 · MOSI → D11 · MISO → D12 · SCK → D13')],
    ['9G Servo', list('สายส้ม → D6 · สายแดง → ราง + (5V) · สายน้ำตาล → ราง − · ห้ามบิดแกน')],
    ['ต่อปุ่ม D2 กับ GND แล้วเพิ่มไฟและเสียง', list('LED เขียว → D5 · LED แดง → A2 · LED ต้องผ่าน R 220Ω · Buzzer → D8 · ขา − → ราง −')],
  ];
  return (
    <StepLayout
      wiringId="rfid-wires"
      h={432}
      label="ผังต่อสาย LAB 2: RC522 VCC ไป 3.3V เท่านั้น, GND ลงราง −, RST D9, SDA D10, MOSI D11, MISO D12, SCK D13 · Servo ส้ม D6, แดงราง + 5V, น้ำตาลราง − · LED D5 และ A2 ผ่าน R 220Ω · Buzzer D8"
      caption="ให้พี่ TA ตรวจก่อนเสียบ USB"
      steps={steps}
    >
      {/* RC522 rows follow the header order printed on the module; the + rail starts below the 3.3V wire. */}
      <WireMap
        board="Uno"
        pitch={22.8}
        gap={6}
        plusFrom={1}
        parts={[
          {
            name: 'RC522',
            keep: 'rc522',
            rows: [
              ['3.3V', 'VCC', RED],
              ['D9', 'RST', PURPLE],
              ['GND', 'GND', SLATE, '−'],
              ['D12', 'MISO', PURPLE],
              ['D11', 'MOSI', PURPLE],
              ['D13', 'SCK', PURPLE],
              ['D10', 'SDA', PURPLE],
            ],
            art: ([y]) => (
              <g>
                <rect x={336} y={y - 10} width={122} height={21} rx={6} fill={RED} />
                <text x={397} y={y + 6} textAnchor="middle" fill="white">ห้าม 5V</text>
              </g>
            ),
          },
          { name: 'Servo', keep: 'servo', rows: [['D6', 'สายส้ม', ORANGE], ['5V', 'สายแดง', RED, '+'], [null, 'สายน้ำตาล', SLATE, '−']] },
          ...signalParts,
        ]}
      />
    </StepLayout>
  );
}

// Upgraded Smart Home LAB 3: Add DHT11 (D4) + LDR+10k (A0)
export function SmartCurtainBoard() {
  const steps = [
    ['เพิ่ม DHT11', list('ขา + → ราง + · ขา − → ราง − · DATA → D4 (ไม่ใช่ A4)')],
    ['เพิ่ม LDR + R 10 kΩ', list('LDR → ราง + · แถวร่วม → A0 · R 10 kΩ → ราง −')],
    ['ปุ่ม D3 (ใหม่)', list('วางคร่อมร่องกลาง · ขาซ้ายบน → D3 · ขาขวาล่าง → ราง −')],
    ['ใช้ของเดิมจาก LAB 2', list('รางไฟ 5V / GND · ปุ่ม D2 · Servo D6 · LED D5 กับ A2 · Buzzer D8 · ถอด RC522 ออกได้')],
  ];
  return (
    <StepLayout
      wiringId="curtain-wires"
      h={362}
      label="ผังเพิ่มสาย LAB 3: DHT11 ขาบวกลงราง +, DATA ไป D4, ขาลบลงราง − · LDR ลงราง +, แถวร่วมไป A0, R 10 kΩ ลงราง − · ปุ่ม D3 ใหม่ ขาซ้ายบนไป D3 ขาขวาล่างลงราง −"
      caption="ให้พี่ TA ตรวจก่อนเสียบ USB"
      steps={steps}
    >
      <WireMap
        board="Uno"
        pitch={36}
        gap={12}
        size={18}
        parts={[
          { name: 'DHT11', rows: [['5V', 'ขา +', RED, '+'], ['D4', 'DATA', BLUE, null, 'pin-d4'], ['GND', 'ขา −', SLATE, '−']] },
          {
            name: '',
            rows: [[null, 'ขา LDR', RED, '+'], ['A0', 'แถวร่วม', TEAL_DARK, null, 'pin-a0'], [null, 'ขา R', SLATE, '−']],
            art: divider('LDR', 'R 10 kΩ'),
          },
          button('ปุ่ม D3 (ใหม่)', 'D3'),
        ]}
      />
    </StepLayout>
  );
}

// Upgraded Smart Home LAB 4: Choice Security Sensor (Flame / Sound / Water -> A1)
export function SecuritySensorBoard() {
  const steps = [
    ['เลือก 1 จาก 3 โมดูลในกล่อง', list('Flame (ไฟไหม้) · Sound (เสียง/ปรบมือ) · Water Level (น้ำรั่ว/ล้น)')],
    ['ต่อ 3 สาย', list('VCC → ราง + · GND → ราง − · ขา AO (หรือ S) → A1')],
    ['ตั้ง SENSOR_MODE ให้ตรงโมดูล', list('1 = Flame · 2 = Sound · 3 = Water')],
  ];
  return (
    <StepLayout
      wiringId="security-wires"
      label="ผัง LAB 4: เลือกโมดูล Flame, Sound หรือ Water Level หนึ่งตัว ต่อ VCC ลงราง +, GND ลงราง − และ AO หรือ S ไป A1 · ปุ่ม D3, LED D5 กับ A2 และ Buzzer D8 ใช้ของเดิม"
      caption="รางไฟ, ปุ่ม D3, LED D5 / A2 และ Buzzer D8 ใช้ของเดิม"
      steps={steps}
    >
      <WireMap
        board="Uno"
        pitch={48}
        size={19}
        foot={30}
        parts={[{ name: 'โมดูลที่เลือก', rows: [['5V', 'VCC', RED, '+'], ['A1', 'AO / S', TEAL_DARK], ['GND', 'GND', SLATE, '−']] }]}
      >
        {(bottom) =>
          [['1 · Flame', 'เจอเปลวไฟ', 'ค่าลดลง'], ['2 · Sound', 'หมุนปรับ', 'ความไวได้'], ['3 · Water', 'ให้น้ำแตะ', 'แค่แผ่นโลหะ']].map(([title, a, b], i) => (
            <g key={title}>
              <rect x={4 + i * 188} y={bottom + 56} width={176} height={132} rx={14} fill="var(--md-surface-container-lowest)" stroke="var(--md-outline-variant)" strokeWidth="1.5" />
              <text x={92 + i * 188} y={bottom + 94} textAnchor="middle" fontSize="22" fill={INK}>{title}</text>
              {[a, b].map((line, k) => (
                <text key={line} x={92 + i * 188} y={bottom + 128 + k * 27} textAnchor="middle" fontWeight="600" fill={SLATE}>{line}</text>
              ))}
            </g>
          ))
        }
      </WireMap>
    </StepLayout>
  );
}
