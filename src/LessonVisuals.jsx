// Crisp, projector-readable visual diagrams for every hands-on teaching slide.
// Designed for 16:9 left-column slots in Workshop.jsx (zero text overflow, zero emoji).
import { thaiKeep } from './thaiWrap.js';
import { Syntax } from './SlideText.jsx';

const t = (tone, role) => `var(--lv-${tone}-${role})`;
const ON = 'var(--lv-neutral-on)';
const ON_VARIANT = 'var(--lv-neutral-on-variant)';
const OUTLINE = 'var(--lv-outline)';
const PANEL = 'var(--lv-neutral-panel)';
const CODE_BG = 'var(--lv-code-bg)';
const CODE_HEADER = 'var(--lv-code-header)';
const CODE_TEXT = 'var(--lv-code-text)';
const CODE_MINT = 'var(--lv-code-mint)';
const CODE_GREEN = 'var(--lv-code-green)';
const CODE_AMBER = 'var(--lv-code-amber)';
const CODE_BLUE = 'var(--lv-code-blue)';
const CODE_DIM = 'var(--lv-code-dim)';
const CODE_TRACK = 'var(--lv-code-track)';
const KNOB = 'var(--lv-knob)';
const KNOB_RIM = 'var(--lv-knob-rim)';
const KNOB_NEEDLE = 'var(--lv-knob-needle)';

// Default 520 wide; pass a narrower `w` to compose a taller figure.
function Box({ label, children, w = 520, h = 210 }) {
  return (
    <svg className="lesson-visual" viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label={label} style={{ display: 'block' }}>
      {children}
    </svg>
  );
}

// 1. two-builds: 3-day camp journey visual
export function CampRoadmapVisual() {
  const cols = [
    ['วันที่ 1', 'Arduino Uno', 'กริ่ง · โคมไฟ · จับเวลา', 'ok'],
    ['วันที่ 2 เช้า', 'ESP8266 Wi-Fi', 'คุมห้องผ่านมือถือ', 'info'],
    ['วันที่ 2 บ่าย–3', 'โปรเจกต์กลุ่ม', 'ต่อยอด + ขึ้นเวทีโชว์', 'warn'],
  ];
  return (
    <Box label="แผนภาพ 3 วัน จาก Uno จริง สู่ ESP8266 คุมมือถือ และโปรเจกต์กลุ่ม" h={175}>
      {cols.map(([day, title, sub, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={day}>
            <rect x={x} y={14} width={160} height={146} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <rect x={x + 14} y={28} width={132} height={28} rx={14} fill={t(tone, 'solid')} />
            <text x={x + 80} y={47} textAnchor="middle" fill={t(tone, 'on-solid')} fontSize="15" fontWeight="700">
              {day}
            </text>
            <text x={x + 80} y={96} textAnchor="middle" fill={t(tone, 'on')} fontSize="19" fontWeight="700">
              {title}
            </text>
            <text x={x + 80} y={128} textAnchor="middle" fill={t(tone, 'on')} fontSize="14.5" fontWeight="600">
              {sub}
            </text>
            {i < 2 && (
              <path
                d={`M${x + 162} 87 H${x + 172}`}
                stroke={ON_VARIANT}
                strokeWidth="4"
                markerEnd="url(#arr-slate)"
              />
            )}
          </g>
        );
      })}
    </Box>
  );
}

// 2. first-boot: Uno -> USB -> Serial Monitor visual
export function FirstBootVisual() {
  return (
    <Box label="ส่งโค้ด FirstBoot ผ่าน USB แล้วอ่านชื่อตัวเองบน Serial Monitor 9600" h={185}>
      <rect x={8} y={32} width={138} height={112} rx={16} fill={t('ok', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <text x={77} y={78} textAnchor="middle" fill={t('ok', 'on')} fontSize="19" fontWeight="700">
        Uno R3
      </text>
      <text x={77} y={108} textAnchor="middle" fill={t('ok', 'on')} fontSize="15" fontWeight="600">
        เสียบสาย USB
      </text>

      <path d="M150 88 H212" stroke={t('ok', 'accent')} strokeWidth="5" markerEnd="url(#arr-teal)" />
      <text x={181} y={74} textAnchor="middle" fill={t('ok', 'accent')} fontSize="14" fontWeight="700">
        Upload
      </text>

      <rect x={222} y={14} width={290} height={154} rx={16} fill={CODE_BG} />
      <rect x={222} y={14} width={290} height={34} rx={14} fill={CODE_HEADER} />
      <text x={240} y={36} fill={CODE_MINT} fontSize="14" fontWeight="700" fontFamily="var(--mono)">
        Serial Monitor · 9600
      </text>
      <text x={244} y={82} fill={CODE_AMBER} fontSize="22" fontWeight="700" fontFamily="var(--mono)">
        TON  &lt;── ชื่อเรา
      </text>
      <text x={244} y={114} fill={CODE_TEXT} fontSize="20" fontWeight="600" fontFamily="var(--mono)">
        READY
      </text>
      <text x={244} y={144} fill={CODE_DIM} fontSize="20" fontWeight="600" fontFamily="var(--mono)">
        READY ... (ทุก 1 วิ)
      </text>
    </Box>
  );
}

// 3. lab1: Doorbell 3-step visual flow
export function DoorbellFlowVisual() {
  const steps = [
    ['กด D2', 'RING', 'กริ่งดังปกติ', 'ok'],
    ['กด D3', 'QUIET', 'เงียบ · นับคนกด', 'warn'],
    ['กด D3 อีกที', 'missed:3', 'สรุปยอดที่พลาด', 'ok'],
  ];
  return (
    <Box label="จังหวะการทำงานของกริ่ง 3 ขั้น: RING, QUIET และ missed:3" h={170}>
      {steps.map(([btn, out, desc, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={btn}>
            <rect x={x} y={12} width={158} height={144} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 79} y={44} textAnchor="middle" fill={t(tone, 'on')} fontSize="16" fontWeight="700">
              {btn}
            </text>
            <rect x={x + 18} y={58} width={122} height={42} rx={12} fill={CODE_BG} />
            <text x={x + 79} y={86} textAnchor="middle" fill={CODE_MINT} fontSize="19" fontWeight="700" fontFamily="var(--mono)">
              {out}
            </text>
            <text x={x + 79} y={132} textAnchor="middle" fill={t(tone, 'on')} fontSize="15" fontWeight="600">
              {desc}
            </text>
            {i < 2 && <path d={`M${x + 162} 78 l6 6 l-6 6`} fill="none" stroke={ON_VARIANT} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      })}
    </Box>
  );
}

// 4. controller & threshold: Smart Desk Lamp 2 modes
export function DeskLampModesVisual() {
  return (
    <Box label="โคมไฟโต๊ะ 2 โหมด: MANUAL หมุนหรี่เองด้วย A1 และ AUTO เปิดไฟส้มเมื่อแสง A0 มืดกว่าเกณฑ์" h={195}>
      {/* MANUAL */}
      <rect x={8} y={14} width={238} height={166} rx={16} fill={t('info', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <rect x={24} y={28} width={114} height={28} rx={14} fill={t('info', 'solid')} />
      <text x={81} y={47} textAnchor="middle" fill={t('info', 'on-solid')} fontSize="14.5" fontWeight="700" fontFamily="var(--mono)">
        MANUAL
      </text>
      <circle cx={66} cy={112} r={28} fill={KNOB} stroke={KNOB_RIM} strokeWidth="3" />
      <line x1={66} y1={112} x2={82} y2={94} stroke={KNOB_NEEDLE} strokeWidth="4" strokeLinecap="round" />
      <text x={66} y={160} textAnchor="middle" fill={t('info', 'on')} fontSize="14" fontWeight="700">
        หมุน A1
      </text>
      <path d="M102 112 H142" stroke={t('info', 'accent')} strokeWidth="4" markerEnd="url(#arr-teal)" />
      <circle cx={190} cy={112} r={30} fill={t('warn', 'solid')} />
      <text x={190} y={117} textAnchor="middle" fill={t('warn', 'on-solid')} fontSize="15" fontWeight="700">
        0–255
      </text>
      <text x={190} y={160} textAnchor="middle" fill={t('info', 'on')} fontSize="14" fontWeight="700">
        หรี่ไฟ RGB
      </text>

      {/* Switch badge */}
      <rect x={274} y={14} width={238} height={166} rx={16} fill={t('warn', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <rect x={232} y={76} width={56} height={36} rx={18} fill={CODE_BG} />
      <text x={260} y={99} textAnchor="middle" fill={CODE_TEXT} fontSize="15" fontWeight="700" fontFamily="var(--mono)">
        D3
      </text>

      {/* AUTO */}
      <rect x={290} y={28} width={96} height={28} rx={14} fill={t('warn', 'solid')} />
      <text x={338} y={47} textAnchor="middle" fill={t('warn', 'on-solid')} fontSize="14.5" fontWeight="700" fontFamily="var(--mono)">
        AUTO
      </text>
      <circle cx={332} cy={112} r={26} fill={t('neutral', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <path d="M318 112 h5 l4 -8 l5 16 l5 -16 l4 8 h5" fill="none" stroke={t('warn', 'on')} strokeWidth="2.5" />
      <text x={332} y={160} textAnchor="middle" fill={t('warn', 'on')} fontSize="14" fontWeight="700">
        มืด &lt; 450
      </text>
      <path d="M366 112 H406" stroke={t('warn', 'accent')} strokeWidth="4" markerEnd="url(#arr-amber)" />
      <circle cx={456} cy={112} r={30} fill={t('warn', 'solid')} />
      <text x={456} y={117} textAnchor="middle" fill={t('warn', 'on-solid')} fontSize="15" fontWeight="700">
        ON
      </text>
      <text x={456} y={160} textAnchor="middle" fill={t('warn', 'on')} fontSize="14" fontWeight="700">
        เปิดส้มอุ่น
      </text>
    </Box>
  );
}

// 5. desk-check: 3-point quick hardware verification
export function DeskCheckVisual() {
  const items = [
    ['หมุน A1', 'ไฟแดง D9 สว่างตาม', 'danger'],
    ['กด D3 ค้าง', 'start: 1 → 0', 'ok'],
    ['กด D2 สั้น', 'Piezo D8 ส่งเสียง', 'warn'],
  ];
  return (
    <Box label="เช็ก 3 จุดบนบอร์ด: หมุน A1, กด D3, กด D2" h={155}>
      {items.map(([k, v, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={k}>
            <rect x={x} y={14} width={160} height={126} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <circle cx={x + 80} cy={48} r={18} fill={t(tone, 'solid')} />
            <text x={x + 80} y={54} textAnchor="middle" fill={t(tone, 'on-solid')} fontSize="18" fontWeight="700">
              {i + 1}
            </text>
            <text x={x + 80} y={92} textAnchor="middle" fill={t(tone, 'on')} fontSize="18" fontWeight="700">
              {k}
            </text>
            <text x={x + 80} y={120} textAnchor="middle" fill={t(tone, 'on')} fontSize="14.5" fontWeight="700">
              {v}
            </text>
          </g>
        );
      })}
    </Box>
  );
}

// 6. curtain-test: Calibrating LIMIT between dark and bright
export function CalibrateLimitVisual() {
  return (
    <Box label="วิธีตั้งค่า LIMIT ให้อยู่กึ่งกลางระหว่างตอนเอามือบังกับตอนเปิดมือ" h={175}>
      <rect x={10} y={18} width={500} height={140} rx={16} fill={PANEL} stroke={OUTLINE} strokeWidth="1" />
      <line x1={48} y1={90} x2={472} y2={90} stroke={ON_VARIANT} strokeWidth="6" strokeLinecap="round" />
      <circle cx={108} cy={90} r={16} fill={t('warn', 'solid')} />
      <text x={108} y={56} textAnchor="middle" fill={t('warn', 'accent')} fontSize="16" fontWeight="700">
        มือบัง (มืด)
      </text>
      <text x={108} y={134} textAnchor="middle" fill={ON} fontSize="17" fontWeight="700" fontFamily="var(--mono)">
        เช่น 220
      </text>

      <rect x={212} y={54} width={96} height={72} rx={12} fill={t('ok', 'solid')} />
      <text x={260} y={82} textAnchor="middle" fill={t('ok', 'on-solid')} fontSize="15" fontWeight="700">
        ตั้ง LIMIT
      </text>
      <text x={260} y={110} textAnchor="middle" fill={t('ok', 'on-solid')} fontSize="17" fontWeight="700" fontFamily="var(--mono)">
        400
      </text>

      <circle cx={412} cy={90} r={16} fill={t('warn', 'solid')} />
      <text x={412} y={56} textAnchor="middle" fill={t('warn', 'accent')} fontSize="16" fontWeight="700">
        เปิดมือ (สว่าง)
      </text>
      <text x={412} y={134} textAnchor="middle" fill={ON} fontSize="17" fontWeight="700" fontFamily="var(--mono)">
        เช่น 580
      </text>
    </Box>
  );
}

// 7. kit-parts: Afternoon Day 1 — 80% already wired + just 3 wires for DHT11!
export function AfternoonAddVisual() {
  return (
    <Box label="แผงเช้ามีครบแล้ว 80 เปอร์เซ็นต์ บ่ายนี้เติมแค่ DHT11 สามเส้น" h={175}>
      <rect x={8} y={20} width={220} height={134} rx={16} fill={t('ok', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <text x={118} y={54} textAnchor="middle" fill={t('ok', 'on')} fontSize="17" fontWeight="700">
        แผงเช้าอยู่ครบแล้ว
      </text>
      <text x={118} y={88} textAnchor="middle" fill={t('ok', 'on')} fontSize="15.5" fontWeight="600">
        ปุ่ม D2, D3 · เสียง D8
      </text>
      <text x={118} y={114} textAnchor="middle" fill={t('ok', 'on')} fontSize="15.5" fontWeight="600">
        ตัวหมุน A1 · RGB · แสง A0
      </text>

      <text x={256} y={96} textAnchor="middle" fill={ON} fontSize="34" fontWeight="700">
        +
      </text>

      <rect x={284} y={20} width={228} height={134} rx={16} fill={t('info', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <rect x={302} y={42} width={52} height={64} rx={12} fill={t('info', 'solid')} />
      <text x={328} y={80} textAnchor="middle" fill={t('info', 'on-solid')} fontSize="13" fontWeight="700">
        DHT11
      </text>
      <text x={430} y={64} textAnchor="middle" fill={t('info', 'on')} fontSize="18" fontWeight="700">
        เติมแค่ 3 เส้น!
      </text>
      <text x={430} y={94} textAnchor="middle" fill={t('info', 'on')} fontSize="15" fontWeight="600" fontFamily="var(--mono)">
        5V · GND · D4
      </text>
      <text x={430} y={124} textAnchor="middle" fill={t('info', 'on')} fontSize="14.5" fontWeight="600">
        วัด °C และ %RH
      </text>
    </Box>
  );
}

// 8. timer: 3 RGB status colors for FocusHub
export function FocusColorsVisual() {
  const states = [
    ['เขียว', 'พร้อมเริ่ม', 'หมุน A1 ตั้งเวลา', 'ok'],
    ['น้ำเงิน', 'กำลังอ่าน', 'จับเวลา · กริ่งเงียบ', 'info'],
    ['แดง', 'เตือนห้อง', 'มืด หรือ ร้อนเกินไป', 'danger'],
  ];
  return (
    <Box label="ความหมายของไฟ 3 สีบนโต๊ะอ่านหนังสือ: เขียวพร้อม น้ำเงินกำลังอ่าน แดงเตือน" h={175}>
      {states.map(([name, title, sub, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={name}>
            <rect x={x} y={14} width={160} height={146} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <circle cx={x + 80} cy={56} r={24} fill={t(tone, 'solid')} />
            <text x={x + 80} y={108} textAnchor="middle" fill={t(tone, 'on')} fontSize="18" fontWeight="700">
              {title}
            </text>
            <text x={x + 80} y={136} textAnchor="middle" fill={t(tone, 'on')} fontSize="14.5" fontWeight="600">
              {sub}
            </text>
          </g>
        );
      })}
    </Box>
  );
}

// 9. silent-test: Timeline of quiet study + 3 missed bells
export function SilentTestVisual() {
  return (
    <Box label="ลำดับทดสอบคืนก่อนสอบ: เริ่มจับเวลา กดกริ่ง 3 ครั้งเงียบ จบรอบขึ้น missed 3" h={175}>
      <rect x={8} y={22} width={504} height={130} rx={16} fill={PANEL} stroke={OUTLINE} strokeWidth="1" />
      <line x1={48} y1={86} x2={472} y2={86} stroke={t('ok', 'accent')} strokeWidth="5" />
      {[
        [72, 'กด D3', 'เริ่ม 20s', 'info'],
        [208, 'กด D2 × 3', 'เงียบสนิท', 'warn'],
        [344, 'บัง LDR', 'ไฟเตือนแดง', 'danger'],
        [456, 'ครบเวลา', 'missed:3', 'ok'],
      ].map(([x, top, bot, tone]) => (
        <g key={top}>
          <circle cx={x} cy={86} r={14} fill={t(tone, 'solid')} />
          <text x={x} y={54} textAnchor="middle" fill={t(tone, 'accent')} fontSize="15" fontWeight="700">
            {top}
          </text>
          <text x={x} y={124} textAnchor="middle" fill={ON} fontSize="14.5" fontWeight="700">
            {bot}
          </text>
        </g>
      ))}
    </Box>
  );
}

// 10. day-one: Standalone desk check without Serial screen
export function DayOneWrapVisual() {
  const labs = [
    ['LAB 1', 'กริ่งหน้าห้อง', 'มีโหมดห้ามรบกวน', 'info'],
    ['LAB 2', 'ประตูคีย์การ์ด', 'ล็อกกลับเองได้', 'ok'],
    ['LAB 3', 'ม่านอัตโนมัติ', 'ปรับตามแสง · วัดอากาศ', 'warn'],
    ['LAB 4', 'ระบบเตือนภัย', 'เลือกเซนเซอร์เอง', 'danger'],
  ];
  return (
    <Box label="สิ่งที่สร้างวันนี้ 4 แล็บ: กริ่งหน้าห้อง ประตูคีย์การ์ด ม่านอัตโนมัติ และระบบเตือนภัย" h={332}>
      {labs.map(([lab, title, sub, tone], i) => {
        const x = i % 2 ? 266 : 0;
        const y = i < 2 ? 0 : 172;
        return (
          <g key={lab} fill={t(tone, 'on')} textAnchor="middle">
            <rect x={x} y={y} width={254} height={160} rx={24} fill={t(tone, 'container')} />
            <text x={x + 127} y={y + 40} fontSize="18" fontWeight="700">{lab}</text>
            <text x={x + 127} y={y + 90} fontSize="27" fontWeight="700">{title}</text>
            <text x={x + 127} y={y + 128} fontSize="19" fontWeight="600">{sub}</text>
          </g>
        );
      })}
    </Box>
  );
}

// 12. room-connect: 3 must-remember steps on Day 2 morning
export function EspConnectVisual() {
  const steps = [
    ['1 · เปลี่ยนบอร์ด', 'NodeMCU 1.0', 'info'],
    ['2 · Serial Monitor', '115200', 'warn'],
    ['3 · เปิดเว็บ', '192.168.4.1', 'ok'],
  ];
  return (
    <Box label="3 จุดห้ามลืมเช้าวันที่ 2: เปลี่ยนบอร์ดเป็น NodeMCU, ตั้ง Serial 115200, เปิด http 192.168.4.1" h={160}>
      {steps.map(([k, v, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={k}>
            <rect x={x} y={16} width={160} height={126} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 80} y={56} textAnchor="middle" fill={t(tone, 'on')} fontSize="16" fontWeight="700">
              {k}
            </text>
            <rect x={x + 14} y={76} width={132} height={42} rx={12} fill={CODE_BG} />
            <text x={x + 80} y={103} textAnchor="middle" fill={CODE_MINT} fontSize="16" fontWeight="700" fontFamily="var(--mono)">
              {v}
            </text>
          </g>
        );
      })}
    </Box>
  );
}

// 13. network: Phone <-> Board Local Wi-Fi (no internet needed!)
export function LocalWifiVisual() {
  return (
    <Box label="มือถือคุยกับ NodeMCU ที่ 192.168.4.1 ส่วนอินเทอร์เน็ตด้านนอกไม่มี" h={180}>
      <rect x={12} y={32} width={136} height={116} rx={18} fill={CODE_BG} />
      <text x={80} y={82} textAnchor="middle" fill={CODE_TEXT} fontSize="18" fontWeight="700">
        มือถือเรา
      </text>
      <text x={80} y={110} textAnchor="middle" fill={CODE_MINT} fontSize="13.5" fontFamily="var(--mono)">
        Room_Ton
      </text>

      <path d="M156 76 H244" stroke={t('ok', 'accent')} strokeWidth="5" markerEnd="url(#arr-teal)" />
      <path d="M244 106 H156" stroke={t('warn', 'accent')} strokeWidth="5" markerEnd="url(#arr-amber)" />
      <text x={200} y={62} textAnchor="middle" fill={ON} fontSize="20" fontWeight="700">
        ?
      </text>

      <rect x={254} y={32} width={144} height={116} rx={16} fill={t('ok', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <text x={326} y={78} textAnchor="middle" fill={t('ok', 'on')} fontSize="18" fontWeight="700">
        NodeMCU
      </text>
      <text x={326} y={108} textAnchor="middle" fill={t('ok', 'on')} fontSize="13.5" fontFamily="var(--mono)">
        192.168.4.1
      </text>

      {/* Crossed internet cloud */}
      <line x1={404} y1={90} x2={428} y2={90} stroke={OUTLINE} strokeWidth="4" strokeDasharray="5 5" />
      <rect x={432} y={48} width={80} height={84} rx={16} fill={PANEL} stroke={OUTLINE} strokeWidth="1" />
      <text x={472} y={84} textAnchor="middle" fill={ON_VARIANT} fontSize="14" fontWeight="700">
        เน็ตนอก
      </text>
      <text x={472} y={110} textAnchor="middle" fill={t('danger', 'accent')} fontSize="15" fontWeight="700">
        ไม่มี
      </text>
    </Box>
  );
}

// 14. room-scenes: 6 color mode swatches
export function SixModesVisual() {
  const modes = [
    ['Auto', 'ติด/ดับตามแสง', '#f59e0b'],
    ['Focus', 'หรี่อ่านหนังสือ', '#38bdf8'],
    ['Gaming', 'สลับสีวนลูป', '#a855f7'],
    ['Sleep', 'ค่อย ๆ ดับ 10s', '#ea580c'],
    ['Morning', 'ค่อย ๆ สว่าง 10s', '#eab308'],
    ['Custom', 'เลือกสีเอง', '#14b8a6'],
  ];
  return (
    <Box label="6 โหมดสีของ Smart Room: Auto, Focus, Gaming, Sleep, Morning, Custom" h={195}>
      {modes.map(([name, desc, color], i) => {
        // D7 cycles the modes in this order, left to right, top to bottom.
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 6 + col * 172;
        const y = 10 + row * 92;
        return (
          <g key={name}>
            <rect x={x} y={y} width={160} height={80} rx={16} fill={t('neutral', 'container')} stroke={OUTLINE} strokeWidth="1" />
            <circle cx={x + 26} cy={y + 40} r={14} fill={color} />
            <text x={x + 48} y={y + 34} fill={ON} fontSize="16" fontWeight="700">
              {name}
            </text>
            <text x={x + 48} y={y + 58} fill={ON_VARIANT} fontSize="13.5" fontWeight="600">
              {desc}
            </text>
          </g>
        );
      })}
    </Box>
  );
}

// 15. timer-offline: the phone's Wi-Fi drops mid-round; what the board does is the open question.
export function OfflineTimerVisual() {
  return (
    <Box label="ไทม์ไลน์ 20 วินาที: มือถือต่อ Wi-Fi แล้วปิด Wi-Fi แล้วเชื่อมกลับ ส่วนบอร์ดระหว่างนั้นทำอะไรอยู่" h={170}>
      <text x={6} y={52} fill={ON} fontSize="18" fontWeight="700">
        มือถือ
      </text>
      {[
        ['Wi-Fi ต่ออยู่', 80, 120, 'ok'],
        ['ปิด Wi-Fi มือถือ', 204, 190, 'warn'],
        ['เชื่อมกลับ', 398, 114, 'ok'],
      ].map(([label, x, w, tone]) => (
        <g key={label}>
          <rect x={x} y={18} width={w} height={48} rx={14} fill={t(tone, 'container')} />
          <text x={x + w / 2} y={49} textAnchor="middle" fill={t(tone, 'on')} fontSize="16" fontWeight="700">
            {label}
          </text>
        </g>
      ))}
      <text x={6} y={129} fill={ON} fontSize="18" fontWeight="700">
        บอร์ด
      </text>
      <rect x={80} y={96} width={432} height={58} rx={16} fill={t('neutral', 'container-high')} />
      <text x={296} y={133} textAnchor="middle" fill={ON} fontSize="20" fontWeight="700">
        บอร์ดทำอะไรอยู่?
      </text>
    </Box>
  );
}

// 15b. rule-predict: the thresholds and each room's history, with no hint of the answer.
export function RulePredictData() {
  return (
    <div className="bell-signal predict-data">
      <dl className="pd-rule">
        <div>
          <dt>ไฟติด</dt>
          <dd>แสงต่ำกว่า <b>370</b></dd>
        </div>
        <div>
          <dt>ไฟดับ</dt>
          <dd>แสงเกิน <b>430</b></dd>
        </div>
      </dl>
      <dl className="pd-rooms">
        {[
          ['ห้อง A', 'เคยมืด', 200],
          ['ห้อง B', 'เคยสว่าง', 600],
        ].map(([room, was, v]) => (
          <div key={room}>
            <dt>{room}</dt>
            <dd>{was} <b>{v}</b></dd>
            <dd>ตอนนี้ <b>400</b></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// 16. room-rule: Hysteresis ±30 number line
export function DeadbandVisual() {
  return (
    <Box label="เส้นจำนวนเกณฑ์ Auto 400 บวกลบ 30: ต่ำกว่า 370 เปิด เกิน 430 ดับ ระหว่างกลางคงเดิม" h={175}>
      <rect x={8} y={18} width={504} height={140} rx={16} fill={PANEL} stroke={OUTLINE} strokeWidth="1" />
      <rect x={30} y={64} width={150} height={46} rx={12} fill={t('warn', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <text x={105} y={93} textAnchor="middle" fill={t('warn', 'on')} fontSize="16" fontWeight="700">
        &lt; 370 เปิดไฟ
      </text>

      <rect x={188} y={64} width={144} height={46} rx={12} fill={t('ok', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <text x={260} y={93} textAnchor="middle" fill={t('ok', 'on')} fontSize="16" fontWeight="700">
        370–430 คงเดิม
      </text>

      <rect x={340} y={64} width={150} height={46} rx={12} fill={t('neutral', 'container-high')} stroke={OUTLINE} strokeWidth="1" />
      <text x={415} y={93} textAnchor="middle" fill={ON} fontSize="16" fontWeight="700">
        &gt; 430 ดับไฟ
      </text>

      <text x={260} y={48} textAnchor="middle" fill={ON} fontSize="15.5" fontWeight="700">
        เกณฑ์กลาง 400 (±30 กันไฟกะพริบ)
      </text>
      <text x={260} y={140} textAnchor="middle" fill={ON_VARIANT} fontSize="14.5" fontWeight="600">
        ช่วงกลางจำสถานะเดิมไว้ → แสงแกว่งนิดเดียวไฟไม่ติดดับรัว
      </text>
    </Box>
  );
}

// 17. ota-bonus: Wireless OTA 3-step visual flow
export function OtaFlowVisual() {
  return (
    <Box label="ขั้นตอนอัปเดตไร้สาย OTA: แก้ v2 แล้ว Export bin ส่งผ่าน Wi-Fi หน้า /update บอร์ดรีบูตเป็น v2" h={175}>
      {[
        ['1 · Export .bin', 'แก้เป็น "v2"', 'info'],
        ['2 · ส่งผ่าน Wi-Fi', '/update', 'warn'],
        ['3 · รีบูต 10 วิ', 'ขึ้น v2 ทันที!', 'ok'],
      ].map(([t0, s, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={t0}>
            <rect x={x} y={18} width={158} height={136} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 79} y={66} textAnchor="middle" fill={t(tone, 'on')} fontSize="16.5" fontWeight="700">
              {t0}
            </text>
            <rect x={x + 18} y={84} width={122} height={40} rx={12} fill={CODE_BG} />
            <text x={x + 79} y={110} textAnchor="middle" fill={CODE_MINT} fontSize="16" fontWeight="700" fontFamily="var(--mono)">
              {s}
            </text>
            {i < 2 && <path d={`M${x + 160} 86 H${x + 170}`} stroke={ON_VARIANT} strokeWidth="4" />}
          </g>
        );
      })}
    </Box>
  );
}

// 17b. ota-bonus: the one constant to edit, above the three-step flow.
export function OtaEditVisual() {
  return (
    <div className="ota-stack">
      <pre>
        <Syntax marks={['"v1"']}>{'const char* FW_VER = "v1";'}</Syntax>
      </pre>
      <OtaFlowVisual />
    </div>
  );
}

// 17c. team-test: the three QC stamps as tonal checklist rows.
export function QcBadgesVisual() {
  const badges = [
    ['1', 'ตรา 1 · ปลอดภัย', 'สายไฟเรียบร้อย ไม่มีลัดวงจร (RC522=3.3V · ESP8266=3V3)', 'warn'],
    ['2', 'ตรา 2 · ใช้งานจริง', 'สมอง Uno (กลไก) + สมอง ESP8266 (เว็บมือถือ/กฎ) ทำงานครบ', 'info'],
    ['3', 'ตรา 3 · ทนมือลูกค้า', 'ทดสอบ 2 เคสผ่านสด (ปกติ + แกล้ง/ปิด Wi-Fi) + ถ่ายคลิปสำรอง 30 วิ', 'ok'],
  ];
  return (
    <ol className="qc-list lesson-visual" role="list" aria-label="ตรวจ QC 3 ตรา">
      {badges.map(([n, title, text, tone]) => (
        <li key={n} className={'qc-badge tone-' + tone}>
          <b>{n}</b>
          <div>
            <strong>{thaiKeep(title)}</strong>
            <span>{thaiKeep(text)}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

// 18. Upgraded Smart Home 3-Day Roadmap
const ROADMAP_ICONS = {
  board: (
    <>
      <rect x="4" y="6" width="16" height="12" rx="2" />
      <path d="M8 6V3.5M12 6V3.5M16 6V3.5M8 20.5V18M12 20.5V18M16 20.5V18" />
      <rect x="9" y="9.5" width="6" height="5" rx="1" />
    </>
  ),
  wifi: (
    <>
      <path d="M3 9.5a13 13 0 0 1 18 0M6.2 13a8.5 8.5 0 0 1 11.6 0M9.4 16.4a4 4 0 0 1 5.2 0" />
      <circle cx="12" cy="19.2" r="0.9" />
    </>
  ),
  flag: (
    <>
      <path d="M5.5 21V4" />
      <path d="M5.5 4.5h11l-2.2 3.8 2.2 3.8h-11" />
    </>
  ),
};

// Three-phase camp roadmap as M3 filled cards (HTML, so Thai wraps and scales with the slide).
export function SmartHomeRoadmapVisual() {
  const cols = [
    ['วันที่ 1 · Uno จริง', 'ต่อจริงทีละชิ้น', 'จอ · มอเตอร์ · เซนเซอร์', 'ok', 'board'],
    ['วันที่ 2 เช้า · Wi-Fi', 'เชื่อมขึ้นมือถือ', 'API · กฎอัตโนมัติ · OTA', 'info', 'wifi'],
    ['วันที่ 2 บ่าย–3', 'ภารกิจลับ!', 'รวมทีมสร้าง & ขึ้นเวที', 'warn', 'flag'],
  ];
  return (
    <ol className="roadmap" role="list" aria-label="แผนการเดินทาง 3 วัน">
      {cols.map(([day, title, sub, tone, icon]) => (
        <li key={day} className={'roadmap-card tone-' + tone}>
          <svg className="roadmap-icon" viewBox="0 0 24 24" aria-hidden="true">
            {ROADMAP_ICONS[icon]}
          </svg>
          <span className="roadmap-day">{day}</span>
          <strong className="roadmap-title">{title}</strong>
          <span className="roadmap-sub">{sub}</span>
        </li>
      ))}
    </ol>
  );
}

// 19. RFID Smart Door Lock Flow
export function RfidAuthFlowVisual() {
  const results = [
    ['UID ตรงใน ALLOW_UIDS', 'ปลดล็อก 90°', 'ok', 0],
    ['ไม่ตรง ครบ 3 ครั้ง', 'LOCKOUT 10 วิ', 'danger', 266],
  ];
  return (
    <Box label="ขั้นตอน Smart Door Lock: แตะบัตรแล้วอ่าน UID ถ้าตรงใน ALLOW_UIDS ปลดล็อก 90 องศา ถ้าไม่ตรงครบ 3 ครั้ง Lockout 10 วินาที" h={220}>
      <rect x={100} y={0} width={320} height={64} rx={20} fill={t('info', 'container')} />
      <text x={260} y={40} textAnchor="middle" fill={t('info', 'on')} fontSize="22" fontWeight="700">แตะบัตร · อ่าน UID</text>
      <path d="M186 72 L140 104 m1 -11 l-1 11 l11 1 M334 72 L380 104 m-1 -11 l1 11 l-11 1" fill="none" stroke={ON_VARIANT} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {results.map(([when, then, tone, x]) => (
        <g key={when} fill={t(tone, 'on')} textAnchor="middle">
          <rect x={x} y={112} width={254} height={108} rx={20} fill={t(tone, 'container')} />
          <text x={x + 127} y={151} fontSize="19" fontWeight="600">{when}</text>
          <text x={x + 127} y={193} fontSize="26" fontWeight="700">{then}</text>
        </g>
      ))}
    </Box>
  );
}

// 21. Multi-Zone Smart Home Group Hackathon Visual
export function SmartHomeZonesVisual() {
  const zones = [
    ['ประตูหน้าบ้าน', 'RFID + Keypad + Servo', 8, 12, 'info'],
    ['ห้องนั่งเล่น', 'ESP8266 + IF-THEN', 266, 12, 'ok'],
    ['ห้องครัว / นิรภัย', 'Flame + Water + Alarm', 8, 98, 'danger'],
    ['ห้องนอน / อ่านหนังสือ', 'Sound + LDR + ม่าน', 266, 98, 'warn'],
  ];
  return (
    <Box label="4 โซน Smart Home Hackathon: ประตูหน้าบ้าน, ห้องนั่งเล่น, ห้องครัวและนิรภัย, ห้องนอนและอ่านหนังสือ" h={184}>
      {zones.map(([title, sub, x, y, tone]) => (
        <g key={title}>
          <rect x={x} y={y} width={244} height={74} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
          <text x={x + 122} y={y + 32} textAnchor="middle" fill={t(tone, 'on')} fontSize="17" fontWeight="700">{title}</text>
          <text x={x + 122} y={y + 56} textAnchor="middle" fill={t(tone, 'on')} fontSize="13.5" fontWeight="600" fontFamily="var(--mono)">{sub}</text>
        </g>
      ))}
    </Box>
  );
}

// 22. Security Lab compact flow visual (prevents overflow in lesson-split)
export function SecurityFlowVisual() {
  const steps = [
    ['1 · Plotter', 'ตั้ง SENSOR_LIMIT', 'info'],
    ['2 · กัน Noise', 'เข้าเกณฑ์ติดกัน 3 รอบ', 'warn'],
    ['3 · Alarm Latch', 'ค้างเตือน จนกด D3', 'danger'],
  ];
  return (
    <Box label="ขั้นตอนตรวจจับภัย: ดูค่าใน Serial Plotter แล้วตั้ง SENSOR_LIMIT ต้องเข้าเกณฑ์ติดกัน 3 รอบ แล้วค้างเตือนจนกด D3" h={228}>
      {steps.map(([name, detail, tone], i) => {
        const y = i * 84;
        return (
          <g key={name} fill={t(tone, 'on')}>
            <rect x={0} y={y} width={520} height={60} rx={20} fill={t(tone, 'container')} />
            <text x={24} y={y + 38} fontSize="22" fontWeight="700">{name}</text>
            <text x={496} y={y + 37} textAnchor="end" fontSize="20" fontWeight="600">{detail}</text>
            {i < 2 && <path d={`M260 ${y + 63} v17 m-7 -7 l7 7 l7 -7`} fill="none" stroke={ON_VARIANT} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      })}
    </Box>
  );
}

// 25. I2C vs SPI quick visual for high schoolers
export function I2cSpiVisual() {
  const cards = [
    ['I2C', 'จอ LCD 1602', 'ok', [['5V'], ['GND'], ['SDA', 'A4'], ['SCL', 'A5']], 'Address 0x27 / 0x3F'],
    ['SPI', 'RC522 RFID', 'info', [['3.3V', '', true], ['GND'], ['RST', 'D9'], ['SDA', 'D10'], ['MOSI', 'D11'], ['MISO', 'D12'], ['SCK', 'D13']], ''],
  ];
  return (
    <div className="pin-compare lesson-visual">
      {cards.map(([bus, part, tone, pins, note]) => (
        <section key={bus} className={'pin-card tone-' + tone} aria-label={`${bus} ${part} ใช้ ${pins.length} เส้น`}>
          <header>
            <h3>
              {bus} <span>{part}</span>
            </h3>
            <b>{pins.length} เส้น</b>
          </header>
          <ul role="list">
            {pins.map(([name, pin, warn]) => (
              <li key={name} className={warn ? 'warn' : ''}>
                {name}
                {pin && <span>{pin}</span>}
              </li>
            ))}
          </ul>
          {note && <p>{note}</p>}
        </section>
      ))}
    </div>
  );
}

// button-map: the first button on the breadboard, two wires only.
export function ButtonMapVisual() {
  const cols = Array.from('abcdefghij');
  const rows = [11, 12, 13, 14, 15];
  const pill = (x, y, w, text, fill, on) => (
    <g>
      <rect x={x - w / 2} y={y - 18} width={w} height={34} rx={17} fill={fill} />
      <text x={x} y={y + 6} textAnchor="middle" fill={on} fontSize="21" fontWeight="700" fontFamily="var(--mono)">
        {text}
      </text>
    </g>
  );
  return (
    <svg
      className="lesson-visual"
      viewBox="0 0 540 330"
      width="100%"
      role="img"
      aria-label="ปุ่มคร่อมร่องกลางแถว 12 และ 14 สายขา 2 เข้ารู a12 สาย GND เข้ารู j14"
      style={{ display: 'block' }}
    >
      <rect width={540} height={330} rx={22} fill="var(--md-surface-container)" />
      <rect x={81} y={12} width={378} height={298} rx={18} fill="var(--md-surface-container-lowest)" />
      <rect x={258} y={12} width={24} height={298} fill="var(--md-surface-container-high)" />
      {cols.map((col, i) => {
        const x = 111 + i * 32 + (i >= 5 ? 30 : 0);
        return (
          <g key={col}>
            <text x={x} y={40} textAnchor="middle" fontSize="20" fill={ON_VARIANT}>
              {col}
            </text>
            {rows.map((n) => (
              <circle key={n} cx={x} cy={73 + (n - 11) * 49} r={7} fill="var(--md-outline)" />
            ))}
          </g>
        );
      })}
      {rows.map((n) => (
        <text key={n} x={54} y={(n === 12 ? 63 : 80) + (n - 11) * 49} textAnchor="middle" fontSize="18" fill={ON_VARIANT}>
          {n}
        </text>
      ))}
      <path d="M111 122H239" stroke={t('ok', 'accent')} strokeOpacity=".28" strokeWidth="21" />
      <path d="M111 122H29V68" fill="none" stroke={t('ok', 'accent')} strokeWidth="8" strokeLinecap="round" />
      {pill(29, 48, 44, '2', t('ok', 'solid'), t('ok', 'on-solid'))}
      <path d="M301 220H429" stroke={t('warn', 'accent')} strokeOpacity=".3" strokeWidth="21" />
      <path d="M429 220H496V262" fill="none" stroke={t('warn', 'accent')} strokeWidth="8" strokeLinecap="round" />
      {pill(496, 290, 72, 'GND', t('warn', 'solid'), t('warn', 'on-solid'))}
      <rect x={218} y={123} width={104} height={96} rx={14} fill={CODE_BG} />
      {[239, 301].map((x) =>
        [122, 220].map((y) => (
          <circle key={x + '-' + y} cx={x} cy={y} r={9} fill="#ffca61" stroke={CODE_BG} strokeWidth="3" />
        )),
      )}
      <circle cx={270} cy={171} r={33} fill="#fbbf24" stroke="#e49709" strokeWidth="5" />
    </svg>
  );
}

// bell-code: a row of readings the learner counts presses from.
export function SignalChips({ label, values }) {
  return (
    <>
      <span className="signal-label">{thaiKeep(label)}</span>
      <span className="signal-row" role="list">
        {values.map((v, i) => (
          <span role="listitem" key={i} className={'chip ' + v.toLowerCase()}>
            {v}
          </span>
        ))}
      </span>
    </>
  );
}

// rfid-hook: tap -> check the list -> open the latch.
export function RfidTapVisual() {
  const nodes = [
    ['แตะบัตร', 'RC522', 'info'],
    ['ตรวจรายชื่อ', 'UID', 'neutral'],
    ['หมุนกลอน', 'Servo D6', 'ok', 'เมื่อ UID ตรงในรายการ'],
  ];
  return (
    <Box label="ลำดับของประตูคีย์การ์ด: แตะบัตรที่ RC522 อ่าน UID ตรวจรายชื่อ แล้วสั่ง Servo ที่ D6 หมุนกลอนเฉพาะเมื่อ UID ตรงในรายการ" h={360}>
      {nodes.map(([head, part, tone, sub], i) => {
        const y = i * 130;
        return (
          <g key={head} fill={t(tone, 'on')}>
            <rect x={0} y={y} width={520} height={100} rx={24} fill={t(tone, 'container')} />
            <text x={32} y={y + (sub ? 46 : 60)} fontSize="28" fontWeight="700">{head}</text>
            <text x={488} y={y + 60} textAnchor="end" fontSize="27" fontWeight="700" fontFamily="var(--mono)">{part}</text>
            {sub && <text x={32} y={y + 80} fontSize="19" fontWeight="600">{sub}</text>}
            {i < 2 && <path d={`M260 ${y + 105} v20 m-8 -8 l8 8 l8 -8`} fill="none" stroke={ON_VARIANT} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      })}
    </Box>
  );
}

// 26. Servo angle + detach() engineering trick visual
export function ServoDetachVisual() {
  return (
    <Box label="9G Servo ที่ขา D6: 0 องศาล็อก 90 องศาเปิด หมุนได้ถึง 180 องศา แล้วสั่ง detach หลังหมุน 0.7 วินาที" h={360}>
      <rect x={0} y={0} width={520} height={272} rx={24} fill={t('neutral', 'container-high')} />
      <path d="M128 212 A 132 132 0 0 1 392 212" fill="none" stroke={OUTLINE} strokeWidth="18" strokeLinecap="round" />
      <path d="M128 212 A 132 132 0 0 1 260 80" fill="none" stroke={t('ok', 'accent')} strokeWidth="18" strokeLinecap="round" />
      <line x1={260} y1={212} x2={260} y2={102} stroke={t('warn', 'accent')} strokeWidth="10" strokeLinecap="round" />
      <circle cx={260} cy={212} r={18} fill={ON} />
      <g fill={ON} textAnchor="middle" fontSize="24" fontWeight="700">
        <text x={260} y={47}>90° เปิด</text>
        <text x={128} y={250}>0° ล็อก</text>
        <text x={392} y={250}>180°</text>
        <text x={260} y={256} fill={ON_VARIANT} fontSize="21">ขา D6</text>
      </g>
      <rect x={0} y={284} width={520} height={76} rx={20} fill={CODE_BG} />
      <text x={28} y={332} fill={CODE_TEXT} fontSize="28" fontWeight="700" fontFamily="var(--mono)">detach();</text>
      <text x={492} y={330} textAnchor="end" fill={CODE_TEXT} fontSize="21" fontWeight="600">หลังหมุน 0.7 วิ</text>
    </Box>
  );
}

// 27. AI-Assisted Hardware Prompting 4-part formula
export function AiPromptVisual() {
  const parts = [
    ['1 · Hardware & Pins', 'ESP8266 · DHT11=D6 · A0=LDR', 'info'],
    ['2 · Voltage Safety', 'USB เดียว · 3.3V / 5V', 'danger'],
    ['3 · Logic Rule', 'ไม่ใช้ delay() · มี Hysteresis', 'ok'],
    ['4 · Verify 2 Cases', 'เทสปกติ + เคสแกล้ง/ออฟไลน์', 'warn'],
  ];
  return (
    <Box label="สูตร Prompt 4 ส่วนสำหรับงานฮาร์ดแวร์: ระบุบอร์ดและขา, ระบุแรงดันไฟปลอดภัย, ระบุเงื่อนไขไม่ใช้ delay และมี Hysteresis, และตรวจสอบจริง 2 เคส" h={184}>
      {parts.map(([t0, s, tone], i) => {
        const x = i % 2 === 0 ? 8 : 266;
        const y = i < 2 ? 12 : 98;
        return (
          <g key={t0}>
            <rect x={x} y={y} width={246} height={74} rx={12} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 123} y={y + 30} textAnchor="middle" fill={t(tone, 'on')} fontSize="15.5" fontWeight="700">{t0}</text>
            <text x={x + 123} y={y + 56} textAnchor="middle" fill={t(tone, 'on')} fontSize="13.5" fontWeight="600" fontFamily="var(--mono)">{s}</text>
          </g>
        );
      })}
    </Box>
  );
}

