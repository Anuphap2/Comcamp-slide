// Crisp, projector-readable visual diagrams for every hands-on teaching slide.
// Designed for 16:9 left-column slots in Workshop.jsx (zero text overflow, zero emoji).
import { thaiKeep } from './thaiWrap.js';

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

function Box({ label, children, h = 210 }) {
  return (
    <svg className="lesson-visual" viewBox={`0 0 520 ${h}`} width="100%" role="img" aria-label={label} style={{ display: 'block' }}>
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
  return (
    <Box label="ปิดจอคอมแล้ว บอร์ด Uno ยังทำงานเองได้จากไฟ USB" h={160}>
      <rect x={16} y={20} width={210} height={120} rx={16} fill={PANEL} stroke={OUTLINE} strokeWidth="1" strokeDasharray="6 4" />
      <text x={121} y={72} textAnchor="middle" fill={ON_VARIANT} fontSize="18" fontWeight="700">
        ปิดหน้าจอ Serial
      </text>
      <text x={121} y={102} textAnchor="middle" fill={ON_VARIANT} fontSize="15">
        เสียบ USB จ่ายไฟไว้
      </text>

      <path d="M234 80 H282" stroke={t('ok', 'accent')} strokeWidth="5" markerEnd="url(#arr-teal)" />

      <rect x={294} y={20} width={210} height={120} rx={16} fill={t('ok', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <text x={399} y={66} textAnchor="middle" fill={t('ok', 'on')} fontSize="18" fontWeight="700">
        โต๊ะยังทำงานครบ!
      </text>
      <text x={399} y={98} textAnchor="middle" fill={t('ok', 'on')} fontSize="15" fontWeight="600">
        ปุ่ม · รีโมต · ไฟ 3 สี · เสียง
      </text>
    </Box>
  );
}

// 11. room-power: 3 safety checks before wiring NodeMCU 3.3V
export function EspSafetyVisual() {
  const checks = [
    ['ใช้ 3V3 เท่านั้น', 'ห้าม VIN / 5V', 'danger'],
    ['ตรวจ DHT + RGB', 'รองรับ 3.3V', 'ok'],
    ['เก็บ Uno ออก', 'ห้ามสายข้ามบอร์ด', 'warn'],
  ];
  return (
    <Box label="กฎเหล็ก 3 ข้อก่อนต่อสาย NodeMCU: ใช้ 3V3 เท่านั้น ตรวจเซนเซอร์ 3.3V และเก็บ Uno ออก" h={155}>
      {checks.map(([a, b, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={a}>
            <rect x={x} y={14} width={160} height={126} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 80} y={66} textAnchor="middle" fill={t(tone, 'on')} fontSize="17" fontWeight="700">
              {a}
            </text>
            <text x={x + 80} y={102} textAnchor="middle" fill={t(tone, 'on')} fontSize="15" fontWeight="600">
              {b}
            </text>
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
    <Box label="มือถือเชื่อมต่อ Wi-Fi ของบอร์ดโดยตรงที่ 192.168.4.1 โดยไม่ต้องออกอินเทอร์เน็ต" h={180}>
      <rect x={12} y={32} width={136} height={116} rx={18} fill={CODE_BG} />
      <text x={80} y={82} textAnchor="middle" fill={CODE_TEXT} fontSize="18" fontWeight="700">
        มือถือเรา
      </text>
      <text x={80} y={110} textAnchor="middle" fill={CODE_MINT} fontSize="13.5" fontFamily="var(--mono)">
        192.168.4.1
      </text>

      <path d="M156 76 H244" stroke={t('ok', 'accent')} strokeWidth="5" markerEnd="url(#arr-teal)" />
      <path d="M244 106 H156" stroke={t('warn', 'accent')} strokeWidth="5" markerEnd="url(#arr-amber)" />
      <text x={200} y={62} textAnchor="middle" fill={t('ok', 'accent')} fontSize="14" fontWeight="700">
        Wi-Fi บอร์ด
      </text>

      <rect x={254} y={32} width={144} height={116} rx={16} fill={t('ok', 'container')} stroke={OUTLINE} strokeWidth="1" />
      <text x={326} y={78} textAnchor="middle" fill={t('ok', 'on')} fontSize="18" fontWeight="700">
        NodeMCU
      </text>
      <text x={326} y={108} textAnchor="middle" fill={t('ok', 'on')} fontSize="14.5" fontWeight="600">
        เป็นเว็บเซิร์ฟเวอร์
      </text>

      {/* Crossed internet cloud */}
      <line x1={404} y1={90} x2={428} y2={90} stroke={OUTLINE} strokeWidth="4" strokeDasharray="5 5" />
      <rect x={432} y={48} width={80} height={84} rx={16} fill={PANEL} stroke={OUTLINE} strokeWidth="1" />
      <text x={472} y={84} textAnchor="middle" fill={ON_VARIANT} fontSize="14" fontWeight="700">
        เน็ตนอก
      </text>
      <text x={472} y={110} textAnchor="middle" fill={t('danger', 'accent')} fontSize="15" fontWeight="700">
        ไม่ต้องใช้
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
        // Columns follow the pairs listed beside it: Auto & Focus · Gaming & Custom · Sleep & Morning.
        const col = [0, 0, 1, 2, 2, 1][i];
        const row = [0, 1, 0, 0, 1, 1][i];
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

// 15. timer-offline: Phone drops Wi-Fi, board still counts down!
export function OfflineTimerVisual() {
  return (
    <Box label="มือถือปิด Wi-Fi ระหว่างจับเวลา บอร์ดยังนับต่อเองจนครบ 20 วินาทีและบันทึก Time up" h={175}>
      {[
        ['1 · กดเริ่ม 20s', 'มือถือส่งคำสั่ง', 'info'],
        ['2 · ปิด Wi-Fi', 'บอร์ดนับต่อเอง!', 'warn'],
        ['3 · เชื่อมกลับ', 'เห็น Time up ✓', 'ok'],
      ].map(([t0, s, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={t0}>
            <rect x={x} y={18} width={158} height={136} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 79} y={72} textAnchor="middle" fill={t(tone, 'on')} fontSize="17" fontWeight="700">
              {t0}
            </text>
            <text x={x + 79} y={108} textAnchor="middle" fill={t(tone, 'on')} fontSize="15.5" fontWeight="600">
              {s}
            </text>
            {i < 2 && <path d={`M${x + 160} 86 H${x + 170}`} stroke={ON_VARIANT} strokeWidth="4" />}
          </g>
        );
      })}
    </Box>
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
  return (
    <Box label="ขั้นตอน Smart Door Lock: แตะบัตร RFID อ่าน UID ตรวจ ALLOW_LIST ผ่านหมุน Servo 90 องศา ผิด 3 ครั้ง Lockout 10 วินาที" h={180}>
      {[
        ['แตะบัตร RC522', 'อ่าน UID', 'info'],
        ['ALLOW_LIST', 'ตรง → ปลดล็อก 90°', 'ok'],
        ['ผิดครบ 3 ครั้ง', 'LOCKOUT 10 วิ!', 'danger'],
      ].map(([t0, s, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={t0}>
            <rect x={x} y={18} width={158} height={142} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 79} y={56} textAnchor="middle" fill={t(tone, 'on')} fontSize="15.5" fontWeight="700">{t0}</text>
            <rect x={x + 14} y={76} width={130} height={42} rx={12} fill={CODE_BG} />
            <text x={x + 79} y={103} textAnchor="middle" fill={CODE_MINT} fontSize="14" fontWeight="700">{s}</text>
            <text x={x + 79} y={142} textAnchor="middle" fill={t(tone, 'on')} fontSize="13.5" fontWeight="600">
              {i === 0 ? 'ไฟเลี้ยง 3.3V!' : i === 1 ? 'auto-lock 3.5 วิ' : 'กันเดารหัส/สุ่มบัตร'}
            </text>
            {i < 2 && <path d={`M${x + 160} 89 H${x + 170}`} stroke={ON_VARIANT} strokeWidth="4" />}
          </g>
        );
      })}
    </Box>
  );
}

// 20. IF-THEN Automation Rule Builder Visual
export function IfThenRuleVisual() {
  return (
    <Box label="กฎอัตโนมัติ IF-THEN ที่แก้ไขสดจากมือถือได้ พร้อม Dual-Mode Wi-Fi Fallback" h={180}>
      <rect x={8} y={14} width={504} height={152} rx={16} fill={CODE_BG} />
      <text x={260} y={44} textAnchor="middle" fill={CODE_MINT} fontSize="15.5" fontWeight="700" fontFamily="var(--mono)">
        IF-THEN RULE ENGINE (ทำงานบน ESP8266!)
      </text>
      <rect x={28} y={62} width={128} height={54} rx={12} fill={t('info', 'container')} />
      <text x={92} y={85} textAnchor="middle" fill={t('info', 'on')} fontSize="13.5" fontWeight="700">IF (เซนเซอร์)</text>
      <text x={92} y={106} textAnchor="middle" fill={t('info', 'on')} fontSize="15" fontWeight="700" fontFamily="var(--mono)">Temp &gt; 30°C</text>

      <path d="M160 89 H192" stroke={CODE_MINT} strokeWidth="4" markerEnd="url(#arr-teal)" />

      <rect x={196} y={62} width={128} height={54} rx={12} fill={t('ok', 'container')} />
      <text x={260} y={85} textAnchor="middle" fill={t('ok', 'on')} fontSize="13.5" fontWeight="700">Hysteresis</text>
      <text x={260} y={106} textAnchor="middle" fill={t('ok', 'on')} fontSize="14.5" fontWeight="700" fontFamily="var(--mono)">±0.8°C / ±25</text>

      <path d="M328 89 H360" stroke={CODE_MINT} strokeWidth="4" markerEnd="url(#arr-teal)" />

      <rect x={364} y={62} width={128} height={54} rx={12} fill={t('danger', 'container')} />
      <text x={428} y={85} textAnchor="middle" fill={t('danger', 'on')} fontSize="13.5" fontWeight="700">THEN (สั่งงาน)</text>
      <text x={428} y={106} textAnchor="middle" fill={t('danger', 'on')} fontSize="15" fontWeight="700">เตือนสีแดง!</text>

      <text x={260} y={146} textAnchor="middle" fill={CODE_DIM} fontSize="13.5" fontWeight="600">
        Dual-Mode Wi-Fi: ลอง Hotspot กลางก่อน → ไม่เจอตกเป็น AP Room_XX อัตโนมัติ!
      </text>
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
  return (
    <Box label="ขั้นตอนตรวจจับภัย Smart Security: วัดค่า Plotter, กรองสัญญาณรบกวน REQUIRED_HITS 3 รอบ, ค้างเตือน Alarm Latch กด D3 รับทราบ" h={176}>
      {[
        ['1 · Plotter', 'ตั้ง SENSOR_LIMIT', 'info'],
        ['2 · Noise Filter', 'ติดกัน 3 รอบ', 'warn'],
        ['3 · Alarm Latch', 'กด D3 ปิดเสียง', 'danger'],
      ].map(([t0, s, tone], i) => {
        const x = 6 + i * 174;
        return (
          <g key={t0}>
            <rect x={x} y={16} width={158} height={140} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 79} y={58} textAnchor="middle" fill={t(tone, 'on')} fontSize="15.5" fontWeight="700">{t0}</text>
            <rect x={x + 14} y={78} width={130} height={42} rx={12} fill={CODE_BG} />
            <text x={x + 79} y={105} textAnchor="middle" fill={CODE_MINT} fontSize="13.5" fontWeight="700">{s}</text>
            {i < 2 && <path d={`M${x + 160} 86 H${x + 170}`} stroke={ON_VARIANT} strokeWidth="4" />}
          </g>
        );
      })}
    </Box>
  );
}

// 23. Free Idea + Idea Wall Claim Flow (50 students / 10 teams)
export function IdeaWallVisual() {
  return (
    <Box label="ขั้นตอน Free Idea และ Idea Wall: คิดอิสระในทีม, จองคอนเซปต์บนกระดานกันซ้ำ, ให้พี่ TA เช็กสโคปใน 2 นาที" h={184}>
      {[
        ['1 · คิดอิสระ', '5–10 นาที', 'info', 'ไม่บังคับหัวข้อ'],
        ['2 · Idea Wall', 'มาก่อนจองก่อน!', 'warn', 'กันปัญหา+กลไกซ้ำ'],
        ['3 · Scope Check', 'TA 2 นาที', 'ok', 'ของครบ · ทันเวลา'],
      ].map(([t0, s, tone, sub], i) => {
        const x = 6 + i * 174;
        return (
          <g key={t0}>
            <rect x={x} y={14} width={158} height={154} rx={16} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 79} y={52} textAnchor="middle" fill={t(tone, 'on')} fontSize="15.5" fontWeight="700">{t0}</text>
            <rect x={x + 14} y={70} width={130} height={42} rx={12} fill={CODE_BG} />
            <text x={x + 79} y={96} textAnchor="middle" fill={CODE_MINT} fontSize="13.5" fontWeight="700">{s}</text>
            <text x={x + 79} y={140} textAnchor="middle" fill={t(tone, 'on')} fontSize="13.5" fontWeight="600">{sub}</text>
            {i < 2 && <path d={`M${x + 160} 91 H${x + 170}`} stroke={ON_VARIANT} strokeWidth="4" />}
          </g>
        );
      })}
    </Box>
  );
}

// 24. ComCamp Shark Tank / Sales Pitch Visual (Judges-Only Buyers)
export function SharkTankVisual() {
  return (
    <Box label="กติกา ComCamp Shark Tank: ผ่าน QC 3 ตรา, ขึ้นเสนอขาย 2 นาทีและซักถาม 1.5 นาที, กรรมการถือเงินจำลองคนละ 10,000 บาทปิดดีลสด" h={184}>
      <rect x={8} y={12} width={504} height={160} rx={16} fill={CODE_BG} />
      <text x={260} y={40} textAnchor="middle" fill={CODE_AMBER} fontSize="15.5" fontWeight="700">
        COMCAMP SHARK TANK · กรรมการ = ผู้ซื้อตัวจริง!
      </text>
      {[
        ['QC 3 ตรา', 'ก่อนขึ้นเวที', 'ok'],
        ['Pitch 2 + 1.5', 'โชว์จริง + ตอบคำถาม', 'info'],
        ['งบ 10,000฿', '≤4,000/ทีม · ≥3 ทีม', 'warn'],
      ].map(([t0, s, tone], i) => {
        const x = 24 + i * 164;
        return (
          <g key={t0}>
            <rect x={x} y={58} width={144} height={70} rx={12} fill={t(tone, 'container')} />
            <text x={x + 72} y={88} textAnchor="middle" fill={t(tone, 'on')} fontSize="15" fontWeight="700">{t0}</text>
            <text x={x + 72} y={113} textAnchor="middle" fill={t(tone, 'on')} fontSize="13" fontWeight="600">{s}</text>
            {i < 2 && <path d={`M${x + 146} 93 H${x + 162}`} stroke={CODE_MINT} strokeWidth="3.5" />}
          </g>
        );
      })}
      <text x={260} y={154} textAnchor="middle" fill={CODE_DIM} fontSize="13.5" fontWeight="600">
        ของพังหน้าเวที = ลูกค้าขอชะลอ/คืนเงิน! (เตรียมคลิปสำรอง 30 วิกันพลาด)
      </text>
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
    <Box label="ลำดับของประตูคีย์การ์ด: แตะบัตรที่ RC522 อ่าน UID ตรวจรายชื่อ แล้วสั่ง Servo ที่ D6 หมุนกลอนเฉพาะเมื่อ UID ตรงในรายการ" h={150}>
      {nodes.map(([head, chip, tone, sub], i) => {
        const x = 6 + i * 174;
        return (
          <g key={head}>
            <rect x={x} y={10} width={158} height={130} rx={20} fill={t(tone, 'container')} />
            <text x={x + 79} y={42} textAnchor="middle" fill={t(tone, 'on')} fontSize="19" fontWeight="700">
              {head}
            </text>
            <rect x={x + 16} y={56} width={126} height={44} rx={14} fill={CODE_BG} />
            <text x={x + 79} y={85} textAnchor="middle" fill={CODE_MINT} fontSize="17" fontWeight="700" fontFamily="var(--mono)">
              {chip}
            </text>
            {sub && (
              <text x={x + 79} y={124} textAnchor="middle" fill={t(tone, 'on')} fontSize="13.5" fontWeight="600">
                {sub}
              </text>
            )}
            {i < 2 && <path d={`M${x + 162} 75 h8 m-4 -6 l5 6 l-5 6`} fill="none" stroke={ON_VARIANT} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      })}
    </Box>
  );
}

// 26. Servo angle + detach() engineering trick visual
export function ServoDetachVisual() {
  return (
    <Box label="หลักการทำงานของ 9G Servo: หมุน 0 ถึง 180 องศา ด้วยสัญญาณ PWM ขา D6 และใช้คำสั่ง detach เพื่อตัดสัญญาณหลังหมุนเสร็จกันร้อน" h={184}>
      <rect x={8} y={12} width={504} height={160} rx={16} fill={CODE_BG} />
      <text x={260} y={40} textAnchor="middle" fill={CODE_GREEN} fontSize="15.5" fontWeight="700" fontFamily="var(--mono)">
        9G SERVO · PWM ANGLE CONTROL (ขา D6)
      </text>
      <path d="M138 128 A 76 76 0 0 1 290 128" fill="none" stroke={CODE_TRACK} strokeWidth="10" strokeLinecap="round" />
      <path d="M138 128 A 76 76 0 0 1 214 52" fill="none" stroke={CODE_GREEN} strokeWidth="10" strokeLinecap="round" />
      <line x1={214} y1={128} x2={214} y2={60} stroke={CODE_AMBER} strokeWidth="6" strokeLinecap="round" />
      <circle cx={214} cy={128} r={10} fill={CODE_TEXT} />
      <text x={118} y={148} textAnchor="middle" fill={CODE_DIM} fontSize="13" fontWeight="700" fontFamily="var(--mono)">0° ล็อก</text>
      <text x={214} y={156} textAnchor="middle" fill={CODE_AMBER} fontSize="13" fontWeight="700" fontFamily="var(--mono)">90° เปิด</text>
      <text x={306} y={148} textAnchor="middle" fill={CODE_DIM} fontSize="13" fontWeight="700" fontFamily="var(--mono)">180°</text>

      <rect x={324} y={64} width={172} height={80} rx={12} fill={CODE_HEADER} />
      <text x={410} y={97} textAnchor="middle" fill={CODE_TEXT} fontSize="15" fontWeight="700" fontFamily="var(--mono)">servo.detach();</text>
      <text x={410} y={126} textAnchor="middle" fill={CODE_DIM} fontSize="13">หลังหมุน 0.7 วิ</text>
    </Box>
  );
}

// 27. AI-Assisted Hardware Prompting 4-part formula
export function AiPromptVisual() {
  const parts = [
    ['1 · Hardware & Pins', 'ESP8266 · DHT11=D6 · A0=LDR', 'info'],
    ['2 · Voltage Safety', 'USB เดียว · 3.3V / 5V', 'danger'],
    ['3 · Logic Rule', 'ไม่ใช้ delay() · มี Hysteresis', 'ok'],
    ['4 · Verify 2 Cases', 'เทสปกติ + เคสหลอก/ออฟไลน์', 'warn'],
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

// 28. Portfolio & TCAS Takeaways Visual
export function PortfolioVisual() {
  const items = [
    ['Embedded C++', 'millis() · State · Debounce', 'info'],
    ['Hardware Bus', 'I2C · SPI · PWM · 3.3V/5V', 'ok'],
    ['IoT & Cloud', 'JSON API · IF-THEN · OTA', 'warn'],
    ['Product Pitch', 'QC Test · Demo · Shark Tank', 'neutral'],
  ];
  return (
    <Box label="4 ทักษะจริงที่ใส่พอร์ต TCAS ได้หลังจบ ComCamp #25: Embedded C++, Hardware Bus, IoT และ OTA, และ Product Pitch" h={184}>
      {items.map(([t0, s, tone], i) => {
        const x = i % 2 === 0 ? 8 : 266;
        const y = i < 2 ? 12 : 98;
        return (
          <g key={t0}>
            <rect x={x} y={y} width={246} height={74} rx={12} fill={t(tone, 'container')} stroke={OUTLINE} strokeWidth="1" />
            <text x={x + 123} y={y + 31} textAnchor="middle" fill={t(tone, 'on')} fontSize="17" fontWeight="700">{t0}</text>
            <text x={x + 123} y={y + 56} textAnchor="middle" fill={t(tone, 'on')} fontSize="13.5" fontWeight="600" fontFamily="var(--mono)">{s}</text>
          </g>
        );
      })}
    </Box>
  );
}
