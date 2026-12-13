import { Cue, useSequence } from './Playback.jsx';
import { KeepTerms } from './SlideText.jsx';

const INK = '#132a43';
const TEAL = '#00878f';
const TEAL_DARK = '#005f66';
const RED = '#c8342b';
const BLUE = '#2563eb';
const GREEN = '#059669';
const AMBER = '#d95b0c';
const PURPLE = '#6d28d9';
const SLATE = '#334155';

function StepLayout({ label, caption, steps, active, onSelect, children }) {
  return (
    <div className="grid-2 board-steps">
      <figure className="card">
        <svg viewBox="0 0 560 362" width="100%" role="img" aria-label={label}>
          {children}
        </svg>
        <figcaption>{caption}</figcaption>
      </figure>
      <div style={{ display: 'grid', gap: '.48em', alignContent: 'center' }}>
        {steps.map(([title, text], i) => (
          <Cue
            key={title}
            onClick={() => onSelect(i)}
            aria-pressed={i === active}
            className="card"
            style={{
              cursor: 'pointer',
              font: 'inherit',
              textAlign: 'left',
              color: 'var(--ink)',
              background: active === i ? '#def5f3' : 'white',
              borderColor: active === i ? 'var(--teal)' : 'var(--line)',
            }}
          >
            <strong>
              {i + 1} · <KeepTerms>{title}</KeepTerms>
            </strong>
            <p><KeepTerms>{text}</KeepTerms></p>
          </Cue>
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
      active={step}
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
      <g className={step < 1 ? 'upcoming' : undefined}>
        <rect x={222} y={202} width={64} height={64} rx={10} fill="#1e293b" />
        <circle cx={254} cy={234} r={19} fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
        <path d="M128 210 H232" stroke={PURPLE} strokeOpacity=".35" strokeWidth="14" />
        <path d="M128 210 V185 H485" fill="none" stroke={PURPLE} strokeWidth="5" strokeLinecap="round" />
        <PinBadge x={515} y={185} text="D3" color={PURPLE} w={56} />
        <path d="M276 262 H386" stroke={SLATE} strokeOpacity=".35" strokeWidth="14" />
        <path d="M386 262 H420 V290 H54" fill="none" stroke={SLATE} strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Piezo (D8) */}
      <g className={step < 2 ? 'upcoming' : undefined}>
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
      active={step}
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
      <g className={step < 1 ? 'upcoming' : undefined}>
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
      <g className={step < 2 ? 'upcoming' : undefined}>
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
      active={step}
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
      <g className={step < 1 ? 'upcoming' : undefined}>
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
      <g className={step < 2 ? 'upcoming' : undefined}>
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
      active={step}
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
      <g className={step < 1 ? 'upcoming' : undefined}>
        <path d="M380 132 H242 V106 H86 V92 H30" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" />
        <path d="M380 224 H242 V295 H86 V276 H58" fill="none" stroke={SLATE} strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Step 3: DATA -> D4 */}
      <g className={step < 2 ? 'upcoming' : undefined}>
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
      active={step}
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

      <g className={step < 1 ? 'upcoming' : undefined}>
        <path d="M378 184 H242 V295 H86 V276 H30" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" />
        <path d="M378 150 H210 V246 H58" fill="none" stroke={SLATE} strokeWidth="5" strokeLinecap="round" />
      </g>

      <g className={step < 2 ? 'upcoming' : undefined}>
        <path d="M378 116 H274 V276 H472" fill="none" stroke={TEAL} strokeWidth="5.5" strokeLinecap="round" />
        <PinBadge x={508} y={276} text="Uno D7" color={TEAL_DARK} w={84} />
      </g>
    </StepLayout>
  );
}

// LAB 5.1: NodeMCU 3.3V Smart Room Breadboard
export function EspRoomBoard() {
  const [step, setStep] = useSequence(4);
  const steps = [
    ['จ่ายไฟ 3V3 เข้าราง + และ GND เข้าราง −', 'เก็บ Uno ออกทั้งหมด! ใช้สายจากขา 3V3 ของ NodeMCU เท่านั้น ห้ามใช้ VIN หรือ 5V'],
    ['ต่อแสง LDR + R 10 kΩ → A0', 'LDR ที่ a12–a16 · R 10 kΩ ที่ b16–b20 · c12 ไปราง + · c20 ไปราง − · จุดร่วม c16 ไป A0'],
    ['ต่อโมดูล DHT11 → D6', 'ใช้ DHT11 รุ่น 3.3V ต่อ VCC เข้าราง +, GND เข้าราง − และขา DATA ไป D6'],
    ['ต่อโมดูล RGB → D1, D2, D5', 'ต่อ R → D1, G → D2, B → D5 และขาลบร่วม (−) ลงราง − (ปุ่ม D7 จะเติมหน้าถัดไป)'],
  ];
  return (
    <StepLayout
      label="ผังเบรดบอร์ด LAB 5 ต่อ NodeMCU 3.3V กับ LDR A0, DHT11 D6 และ RGB D1 D2 D5"
      caption="กฎเหล็กวันที่ 2: ใช้ไฟ 3V3 จาก NodeMCU เท่านั้น · ห้ามต่อสายข้ามบอร์ดกับ Uno · ให้พี่ตรวจก่อนเสียบ USB"
      steps={steps}
      active={step}
      onSelect={setStep}
    >
      {/* 3.3V Safety Banner */}
      <rect x={14} y={8} width={532} height={30} rx={8} fill="#fee2e2" stroke={RED} strokeWidth="1.8" />
      <text x={280} y={28} textAnchor="middle" fill="#991b1b" fontSize="14" fontWeight="700">
        ใช้ไฟ 3V3 จาก NodeMCU เท่านั้น · ห้ามใช้ VIN / VU / 5V เด็ดขาด
      </text>

      <Rails x={16} y={48} h={280} plus="3V3" />
      <HoleGrid
        x={92}
        y={48}
        rows={[12, 16, 20]}
        cols={['a', 'b', 'c', 'd', 'e']}
        rowGap={54}
        colGap={28}
        highlightRow={step === 1 ? 16 : null}
      />

      {/* Step 1: 3V3 + GND from NodeMCU */}
      <g>
        <PinBadge x={136} y={336} text="ESP 3V3" color={RED} w={82} />
        <PinBadge x={236} y={336} text="ESP GND" color={SLATE} w={84} />
        <path d="M28 314 V336 H95" fill="none" stroke={RED} strokeWidth="4.5" />
        <path d="M56 322 V311 H236 V321" fill="none" stroke={SLATE} strokeWidth="4.5" />
      </g>

      {/* Step 2: LDR + 10kΩ -> A0 */}
      <g className={step < 1 ? 'upcoming' : undefined}>
        <line x1={128} y1={78} x2={128} y2={132} stroke="#92400e" strokeWidth="4.5" />
        <circle cx={128} cy={105} r={15} fill="#fde68a" stroke="#b45309" strokeWidth="2.8" />
        <line x1={156} y1={132} x2={156} y2={186} stroke="#475569" strokeWidth="4.5" />
        <rect x={147} y={145} width={18} height={28} rx={4} fill="#edc788" stroke="#926b32" strokeWidth="2" />
        <path d="M184 78 H198 V44 H7 V72 H28" fill="none" stroke={RED} strokeWidth="4" />
        <path d="M184 186 V218 H56" fill="none" stroke={SLATE} strokeWidth="4" />
        <path d="M184 132 H302" fill="none" stroke={TEAL} strokeWidth="5" />
        <PinBadge x={340} y={132} text="ESP A0" color={TEAL_DARK} w={76} />
      </g>

      {/* Step 3: DHT11 -> D6 */}
      <g className={step < 2 ? 'upcoming' : undefined}>
        <rect x={302} y={208} width={120} height={82} rx={10} fill="#0284c7" stroke="#0369a1" strokeWidth="2.5" />
        <text x={362} y={248} textAnchor="middle" fill="white" fontSize="15" fontWeight="700">
          DHT11
        </text>
        <text x={362} y={272} textAnchor="middle" fill="#bae6fd" fontSize="11.5" fontFamily="var(--mono)">
          3V3 · DATA · GND
        </text>
        <path d="M302 224 H270 V206 H28" fill="none" stroke={RED} strokeWidth="3.5" strokeDasharray="6 3" />
        <path d="M302 278 H56" fill="none" stroke={SLATE} strokeWidth="3.5" strokeDasharray="6 3" />
        <path d="M422 249 H468" fill="none" stroke={BLUE} strokeWidth="5" />
        <PinBadge x={510} y={249} text="ESP D6" color={BLUE} w={76} />
      </g>

      {/* Step 4: RGB -> D1 / D2 / D5 */}
      <g className={step < 3 ? 'upcoming' : undefined}>
        <rect x={398} y={62} width={150} height={116} rx={12} fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
        <text x={473} y={88} textAnchor="middle" fill="white" fontSize="14" fontWeight="700">
          โมดูล RGB
        </text>
        <text x={473} y={114} textAnchor="middle" fill="#fca5a5" fontSize="13.5" fontWeight="700" fontFamily="var(--mono)">
          R → D1
        </text>
        <text x={473} y={136} textAnchor="middle" fill="#6ee7b7" fontSize="13.5" fontWeight="700" fontFamily="var(--mono)">
          G → D2
        </text>
        <text x={473} y={158} textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700" fontFamily="var(--mono)">
          B → D5 · − → GND
        </text>
      </g>
    </StepLayout>
  );
}
