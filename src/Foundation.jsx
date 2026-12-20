import './styles/foundation.css';
import { KeepTerms, Visual } from './SlideText.jsx';
import { thaiKeep, thaiTree } from './thaiWrap.js';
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

function Strip() {
  return (
    <svg viewBox="0 0 540 385" role="img" aria-label="แถว 12 รู a ถึง e เชื่อมกัน ร่องกลางแยกจาก f ถึง j และแถว 13 ไม่เชื่อมกับแถว 12">
      <rect x="10" y="46" width="520" height="266" rx="20" fill="#e1e8eb" />
      <rect x="258" y="46" width="24" height="266" fill="#a8b7c4" />
      <rect x="51" y="154" width="202" height="46" rx="23" fill="#007166" />
      {Array.from('abcdefghij', (s, i) => {
        const x = 72 + i * 40 + (i >= 5 ? 36 : 0);
        return (
          <g key={i}>
            <text x={x} y="31" textAnchor="middle" fontSize="25" fontWeight="700" fill="#132a43">
              {s}
            </text>
            {[0, 1, 2, 3, 4].map((j) => (
              <circle
                key={j}
                cx={x}
                cy={77 + j * 50}
                r="10"
                fill={
                  j === 2 && i < 5
                    ? 'white'
                    : (j === 2 && i === 5) || (j === 3 && i === 0)
                      ? '#c83900'
                      : '#44566b'
                }
              />
            ))}
          </g>
        );
      })}
      {[10, 11, 12, 13, 14].map((n, i) => (
        <text key={n} y={86 + i * 50} x="16" fontSize="22" fontWeight="700" fill="#132a43">
          {n}
        </text>
      ))}
      {/* Clear direct visual callouts */}
      <rect x="34" y="330" width="174" height="42" rx="10" fill="#007166" />
      <text x="121" y="357" textAnchor="middle" fill="white" fontSize="21" fontWeight="700">
        a12–e12 ต่อถึง ✓
      </text>
      <rect x="224" y="330" width="144" height="42" rx="10" fill="#b91c1c" />
      <text x="296" y="357" textAnchor="middle" fill="white" fontSize="20" fontWeight="700">
        ข้ามร่อง ✕
      </text>
      <rect x="382" y="330" width="144" height="42" rx="10" fill="#475569" />
      <text x="454" y="357" textAnchor="middle" fill="white" fontSize="20" fontWeight="700">
        คนละแถว ✕
      </text>
    </svg>
  );
}

const navy = '#132a43',
  red = '#af350c',
  green = '#00685e';
function Picture({ label, children }) {
  return (
    <svg
      viewBox="0 0 540 390"
      role="img"
      aria-label={label}
      fill={navy}
      fontSize="26"
      fontWeight="600"
      textAnchor="middle"
    >
      {children}
    </svg>
  );
}
function Tag({ x, y, text, color = red }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-68} y={-24} rx={9} width={136} height={48} fill={color} />
      <text y={10} fill="white">
        {text}
      </text>
    </g>
  );
}
function Power() {
  return (
    <Picture label="ขยายกลุ่ม POWER บนบอร์ด Uno ขา 5V อยู่ถัดจาก 3.3V และมี GND สองรูติดกัน">
      <svg y="22" width="540" height="265" viewBox="412 454 264 136">
        <image href="./images/uno.webp" width="980" height="645" />
      </svg>
      {[
        [559, 142, '5V', red],
        [585, 325, 'GND', navy],
        [611, 465, 'GND', navy],
      ].map(([pin, x, name, c]) => {
        const cx = ((pin - 412) * 265) / 136 + 13.5;
        return (
          <g key={pin}>
            <path d={`M${cx} 234L${x} 329`} stroke="white" strokeWidth={12} />
            <path d={`M${cx} 234L${x} 329`} stroke={c} strokeWidth={6} />
            <circle cx={cx} cy={234} r={10} fill={c} stroke="white" strokeWidth={3} />
            <Tag x={x} y={343} text={name} color={c} />
          </g>
        );
      })}
    </Picture>
  );
}
function Resistor() {
  return (
    <g strokeLinecap="round">
      <path stroke="#6b7786" strokeWidth="7" d="M-90 0H90" />
      <rect x="-60" y="-18" width="120" height="36" rx="12" fill="#edc788" stroke="#ab8547" strokeWidth="2" />
      {['#df6515', '#df6515', '#733820', '#c99723'].map((c, i) => (
        <rect key={i} x={[-42, -24, -6, 32][i]} y="-18" height="36" width="10" fill={c} />
      ))}
    </g>
  );
}
function Lamp({ lit = false }) {
  return (
    <g>
      {lit && (
        <g stroke="#c74c13" strokeWidth="5" strokeLinecap="round">
          {[0, 40, -40, 80, -80].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M0 -48V-65" />
          ))}
        </g>
      )}
      <path d="M-13 85V0H13V60" stroke="#697687" strokeWidth="7" fill="none" />
      <path
        d="M-30 19V-6a30 30 0 0 1 60 0V19Z"
        fill={lit ? '#ff4d0b' : '#b53325'}
        stroke="#8a261e"
        strokeWidth="3"
      />
      <rect x="-35" y="15" width="70" height="10" rx="3" fill="#872a1e" />
      <path
        d="M-18 6V-6q0 -11 10 -16"
        stroke="white"
        opacity=".74"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}
function Parts({ electric = false }) {
  return electric ? (
    <Picture label="หลอด LED ขายาวเป็นขาบวก ขาสั้นเป็นขาลบ และตัวต้านทาน 330 โอห์ม">
      <g transform="translate(137 89) scale(1.65)">
        <Lamp />
      </g>
      <text x="80" y="232" fill={red} fontSize="39">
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
        <path d="M39 102Q108 -29 199 93" stroke={green} strokeWidth="12" fill="none" />
        {[
          [37, 104, 29],
          [199, 94, -34],
        ].map(([x, y, a]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
            <rect x="-11" y="-15" width="22" height="35" fill={navy} />
            <path d="M0 20V44" stroke="#667788" strokeWidth="6" />
          </g>
        ))}
      </g>
      <text x="133" y="172">
        สายจัมเปอร์
      </text>
      <g transform="translate(406 78) scale(0.85)">
        <path d="M-72 -25H72M-72 30H72" stroke="#6b7786" strokeWidth="12" />
        <rect x={-52} y={-48} width="104" height="104" rx="11" fill="#24374b" />
        <rect x={-47} y={-43} width="94" height="94" rx="10" fill="#abb8bf" />
        <circle r="38" cy={5} fill="#af7300" />
        <circle r="38" fill="#ffcb36" />
      </g>
      <text x="406" y="172">
        ปุ่มกด
      </text>
      <g transform="translate(133 270) scale(0.8)">
        <path d="M-23 0V65 M23 0V65" stroke="#657482" strokeWidth="7" />
        <rect x="-63" y="-17" width="126" height="62" fill="#111a26" rx="16" />
        <ellipse cy="-20" rx="63" ry="34" fill="#33465a" />
        <ellipse cy="-20" rx="14" ry="9" fill="#060f1c" />
        <text fill="white" x="-33" y="-10">
          +
        </text>
      </g>
      <text x="133" y="368">
        ตัวส่งเสียง
      </text>
      <image href="./images/breadboard.webp" x="314" y="214" height="118" width="186" />
      <text x="407" y="368">
        เบรดบอร์ด
      </text>
    </Picture>
  );
}
function Circuit({ closed }) {
  return (
    <Picture label={closed ? 'วงจรปิด มีกระแสผ่านตัวต้านทานและ LED กลับถึง GND' : 'วงจรเปิด ขาดทางกลับไป GND'}>
      <Tag x={75} y={104} text="5V" />
      <Tag x={75} y={297} text="GND" color={navy} />
      <path d="M143 104H417V175" stroke={red} strokeWidth="7" fill="none" />
      <g transform="translate(263 104)">
        <Resistor />
      </g>
      <text x={264} y={60}>
        330 Ω
      </text>
      <g transform="translate(477 188) rotate(90)">
        <Lamp lit={closed} />
      </g>
      <path d="M417 201V297H336 M208 297H143" stroke={navy} strokeWidth="7" fill="none" />
      <path
        d={closed ? 'M336 297H208' : 'M336 297L224 242'}
        stroke={closed ? green : navy}
        strokeWidth="8"
        strokeLinecap="round"
      />
      {[208, 336].map((x) => (
        <circle key={x} cx={x} cy="297" r="10" />
      ))}
      {closed && <path d="M164 91l19 13-19 13Z" fill={red} />}
      <text x="370" y="172" fontSize="32" fill={red}>
        +
      </text>
      <text x="370" y="226" fontSize="32">
        −
      </text>
      <text x="270" y="360" fill={closed ? green : red} fontSize="30">
        {closed ? 'กดสวิตช์ · ไฟติด' : 'ปล่อยสวิตช์ · ไฟดับ'}
      </text>
    </Picture>
  );
}
function Rails() {
  return (
    <Picture label="รางบวกและลบต่อยาวตามแนวตั้ง แถวกลางเชื่อมแนวนอนด้านละห้ารู">
      <rect x="70" y="20" width="452" height="296" rx="14" fill="#e1e8eb" />
      <rect x="329" y="20" width="22" height="296" fill="#9eaab7" />
      <path stroke={red} strokeWidth={6} d="M82 40V296" />
      <path stroke="#174878" strokeWidth={6} d="M152 40V296" />
      <text x="37" y="76" fill={red} fontSize="40">
        +
      </text>
      <text x="37" y="145" fill="#174878" fontSize="40">
        −
      </text>
      {[103, 131].map((x, i) => (
        <rect key={x} x={x - 11} y={38} width={22} height={258} rx={11} fill={i ? '#174878' : red} />
      ))}
      {Array.from({ length: 8 }, (_, j) => (
        <g key={j}>
          {[103, 131, 188, 219, 250, 281, 312, 368, 399, 430, 461, 492].map((x, i) => (
            <circle key={x} cx={x} cy={52 + j * 32} r={7} fill={i < 2 ? 'white' : navy} />
          ))}
        </g>
      ))}
      <rect x="70" y="330" width="212" height="44" rx="10" fill={red} />
      <text x="176" y="360" fill="white" fontSize="21">
        ราง + / − ต่อแนวตั้ง
      </text>
      <rect x="296" y="330" width="226" height="44" rx="10" fill={green} />
      <text x="409" y="360" fill="white" fontSize="21">
        รูกลางต่อแนวนอน
      </text>
    </Picture>
  );
}
function ReadButton() {
  return (
    <Picture label="สายจากขา D2 ผ่านปุ่มลงกราวด์ ปล่อยอ่าน HIGH กดอ่าน LOW">
      {[0, 1].map((down, i) => (
        <g key={i} transform={`translate(0 ${i * 195})`}>
          <Tag x={71} y={71} text="D2" color={green} />
          <Tag x={469} y={71} text="GND" color={navy} />
          <path d="M139 71H208 M332 71H401" stroke={navy} strokeWidth="7" />
          <path
            d={down ? 'M208 71H332' : 'M208 71L317 19'}
            stroke={down ? green : navy}
            strokeWidth="8"
            strokeLinecap="round"
          />
          {[208, 332].map((x) => (
            <circle key={x} cx={x} cy={71} r={10} />
          ))}
          <text x="270" y={152} fontSize="31" fill={down ? green : navy}>
            {down ? 'กดปุ่ม  →  LOW (0)' : 'ปล่อยปุ่ม  →  HIGH (1)'}
          </text>
        </g>
      ))}
    </Picture>
  );
}
function Signals() {
  return (
    <Picture label="ตัวรับแสง LDR ตัวหมุนปรับค่า 10 กิโลโอห์ม และตัววัดอุณหภูมิความชื้น DHT11">
      {[0, 184, 368].map((x) => (
        <rect key={x} className="parts-tile" x={x} y="14" width="172" height="362" rx="22" />
      ))}
      <g transform="translate(86 133)">
        <path d="M-24 14V110 M24 14V110" stroke="#748499" strokeWidth="7" />
        <circle r="62" fill="#efe0bf" stroke="#8b5338" strokeWidth="6" />
        <path
          d="M-53 0H-38V27Q-28 43 -20 27V-30Q-10 -46 0 -30V30Q9 46 18 30V-30Q27 -42 36 -28V0H52"
          stroke="#922c17"
          fill="none"
          strokeWidth="7"
        />
      </g>
      <g transform="translate(270 146)">
        <path d="M-32 0V98 M0 0V98 M32 0V98" stroke="#7b8792" strokeWidth="10" />
        <circle r="62" fill="#a8b4bb" stroke="#38444e" strokeWidth="6" />
        <circle r="42" fill={navy} />
        <path d="M0 0L-21 -29" stroke="white" strokeWidth="6" />
      </g>
      <g transform="translate(394 63)">
        <path d="M21 100V180 M60 100V180 M99 100V180" stroke="#444f59" strokeWidth="8" />
        <rect width="120" height="153" rx="6" fill="#152a3c" />
        <rect x="7" y="8" width="106" height="123" fill="#379cdc" />
        {Array.from({ length: 24 }, (_, i) => (
          <rect
            key={i}
            x={15 + 24 * (i % 4)}
            y={16 + 19 * Math.floor(i / 4)}
            width="17"
            height="12"
            fill="#174673"
          />
        ))}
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
    <Picture label="จำลองหน้าจอ Tinkercad Circuits สำหรับออกแบบและทดลองวงจรร่วมกันบนจอใหญ่">
      {/* Window frame */}
      <rect x="14" y="14" width="512" height="362" rx="18" fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
      <rect x="14" y="14" width="512" height="54" rx="18" fill="#10263e" />
      <rect x="14" y="50" width="512" height="18" fill="#10263e" />
      <text x="128" y="49" fill="white" fontSize="22" fontWeight="700">
        Tinkercad Circuits
      </text>
      <rect x="330" y="25" width="178" height="32" rx="16" fill="#059669" />
      <text x="419" y="47" fill="white" fontSize="18" fontWeight="700">
        ▶ Start Simulation
      </text>
      {/* Mini Uno + Breadboard demo area */}
      <rect x="44" y="96" width="184" height="130" rx="12" fill="#007d73" />
      <rect x="30" y="128" width="28" height="44" rx="4" fill="#cbd5e1" />
      <text x="138" y="168" fill="white" fontSize="24" fontWeight="700">
        UNO R3
      </text>
      {/* Wire from Uno to LED */}
      <path d="M228 134 H316 V154" fill="none" stroke={red} strokeWidth="7" strokeLinecap="round" />
      <path d="M228 192 H374 V180" fill="none" stroke={navy} strokeWidth="7" strokeLinecap="round" />
      {/* Mini Breadboard + LED */}
      <rect x="282" y="96" width="212" height="130" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
      <g transform="translate(345 150) scale(0.75)">
        <Lamp lit />
      </g>
      <text x="435" y="162" fill={navy} fontSize="21" fontWeight="700">
        ทดลองสด
      </text>
      {/* Question bar */}
      <rect x="44" y="256" width="450" height="94" rx="14" fill="#e3f6f4" stroke={green} strokeWidth="2.5" />
      <text x="269" y="294" fill={green} fontSize="22" fontWeight="700">
        ชวนทายผลร่วมกันทั้งห้องก่อนจับของจริง
      </text>
      <text x="269" y="330" fill={navy} fontSize="20" fontWeight="600">
        ถอด GND · กลับขา LED · ดูไฟติด–ดับ
      </text>
    </Picture>
  );
}
function step(label, title, body, visual, notes, codeFile) {
  return { act: label, title, visual, body, notes, codeFile };
}
export const foundation = {
  'meet-board': step(
    'Arduino Uno R3',
    'เจอชิ้นนี้ในกล่องไหม?',
    <ul className="intro-cues" role="list">
      <li>จับขอบบอร์ด หันช่อง USB ไปซ้าย</li>
      <li className="caution">ห้ามเสียบสายที่ขา 0 กับ 1</li>
    </ul>,
    <Board />,
    '**09.15–09.18** ให้หยิบ Uno R3 วางบนโต๊ะแห้ง ชี้ครบ 3 โซน: แถวบน DIGITAL 2–13 (ย้ำห้ามใช้ขา 0 กับ 1 เพราะชนสาย USB), แถวล่างซ้าย POWER (5V/GND), แถวล่างขวา ANALOG IN (A0–A5) ชวนเด็กชี้ขา 2, GND และ A0 ให้เพื่อนดู',
  ),
  'kit-basics': step(
    'เปิดกล่อง',
    'กดปุ่มแล้วได้ยินเสียง\nต้องใช้อะไรบ้าง?',
    <ul className="intro-cues" role="list">
      <li>หาให้ครบ 4 ชิ้นในกล่อง</li>
      <li className="caution">ยังไม่ต้องเสียบไฟ</li>
    </ul>,
    <Parts />,
    '**09.18–09.21** หยิบปุ่มที่มีสี่ขา สายที่มีหัวเข็ม และแผงสีขาว คนหนึ่งชี้ของจริง อีกคนเล่าว่าชิ้นไหนรับคำสั่ง ชิ้นไหนแสดงผล เสียงใน LAB 1 ใช้ Piezo จำลอง หน้าตาของจริงอาจต่างกัน อย่าเพิ่งต่อไฟ',
  ),
  'kit-sensors': step(
    'อุปกรณ์รับข้อมูล',
    'บอร์ดรู้ได้อย่างไร\nว่าห้องเริ่มมืด?',
    <ul className="intro-cues" role="list">
      <li>หาให้ครบ 3 ชิ้นในกล่อง</li>
      <li>วางแยกไว้ข้างกล่องก่อน</li>
    </ul>,
    <Signals />,
    '**09.21–09.23** ชี้ลายคดเคี้ยวของ LDR เทียบกับแกนหมุนและช่องของ DHT11 ให้เด็กเลือกของสำหรับวัดแสงกับปรับเวลา แยกชิ้นส่วนที่ใช้วันนี้ไว้ก่อน ยังไม่ต้องจำขา ภาพใช้ดูรูปร่าง ไม่ใช้เดาลำดับขา',
  ),
  'uno-power': step(
    'แรงดันไฟฟ้า',
    '5V กับ GND\nต่างกันอย่างไร?',
    'ขา 5V จ่ายไฟให้อุปกรณ์ที่รับ 5V ได้\nขา GND เป็นทางให้กระแสไหลกลับ\n\nถ้านับ GND เป็น 0 โวลต์\nขา 5V จะสูงกว่าอยู่ 5 โวลต์',
    <Power />,
    '**09.23–09.26** ชี้กลุ่ม POWER ด้านล่างของ Uno ให้เด็กหาขา 5V ถัดจาก 3.3V และสองรู GND ซึ่งต่อถึงกัน รวมถึง GND แถวบน USB นำไฟจากคอมมาที่บอร์ดและส่งโปรแกรม ขา 5V ใช้จ่ายให้วงจรที่รองรับ 5V เท่านั้น ห้ามต่อ 5V เข้ากับ GND ตรง ๆ และถอด USB ก่อนเปลี่ยนสาย',
  ),
  'led-parts': step(
    'หลอดไฟและตัวต้านทาน',
    'ทำไมหลอดไฟเล็ก ๆ\nต้องมีตัวต้านทาน?',
    'LED สว่างเมื่อกระแสไหลถูกทิศ\nหลอดใหม่ขายาวคือขาบวก\n\nตัวต้านทานช่วยจำกัดกระแส\nตัวอย่างนี้ใช้ 330 โอห์ม',
    <Parts electric />,
    '**09.26–09.28** ให้เทียบขา LED ใหม่ที่ยังไม่ถูกตัด ขาสั้นเป็นขาลบ ตัวต้านทานไม่มีขั้ว อธิบายกระแสว่าเป็นการไหลของประจุไฟฟ้า แรงดันเป็นความต่างระหว่างสองจุด ชี้สัญลักษณ์ Ω คือโอห์ม ทดลองด้วยภาพเท่านั้น',
  ),
  'circuit-path': step(
    'วงจรเปิด',
    'ต่อสายเกือบครบ\nทำไมไฟยังดับ?',
    'ลองใช้นิ้วไล่จาก 5V\nผ่านตัวต้านทานและ LED\n\nตรงสวิตช์ยังมีช่องว่าง\nกระแสจึงไหลกลับไป GND ไม่ได้',
    <Circuit closed={false} />,
    '**09.28–09.30** ให้เพื่อนชี้ช่องว่างที่สวิตช์ก่อนเฉลย ถามว่าต้องทำอย่างไรให้มีทางกลับถึง GND ภาพนี้เป็นวงจรตัวอย่างสำหรับอธิบายเท่านั้น ยังไม่ต้องต่อบนโต๊ะ',
  ),
  'circuit-closed': step(
    'วงจรปิด',
    'กดสวิตช์แล้ว\nอะไรเปลี่ยนไป?',
    'หน้าสัมผัสแตะกัน กระแสไหล\nผ่านตัวต้านทานและ LED\nกลับถึง GND หลอดจึงสว่าง\n\nห้ามต่อสายจาก 5V ตรงไป GND',
    <Circuit closed />,
    '**09.30–09.32** สลับย้อนหน้าหนึ่งครั้งให้เห็นว่ามีแค่สวิตช์กับหลอดที่เปลี่ยน ย้ำว่าต้องผ่านอุปกรณ์และตัวต้านทาน การลัดวงจรด้วยสายเปล่าทำให้กระแสสูงจนเสียหาย ถอด USB ก่อนแก้สาย ให้พี่ตรวจก่อนเสียบ',
  ),
  breadboard: step(
    'เบรดบอร์ด',
    'จาก a12 ไป e12\nต้องใช้สายไหม?',
    'ใต้แผงมีแถบโลหะเชื่อมรูไว้\nแถวเดียวกัน a ถึง e ต่อถึงกัน\n\nร่องกลางแยก e ออกจาก f\nแล้ว a12 ถึง a13 ไหม?',
    <Strip />,
    '**09.32–09.35** ดูตัวอักษรแล้วค่อยหาเลขแถว ให้ทุกคู่ชี้ a12 และ e12 บนแผงจริง ชี้ f12 และ a13 สองรูนี้ไม่ถึง a12 แถวเดียวกันต้องอยู่ด้านเดียวกันด้วย',
  ),
  'power-rails': step(
    'รางไฟบนแผง',
    'รางยาวข้างแผง\nมีไฟเองไหม?',
    'รางเปล่ายังไม่มีไฟ\nรูในรางเดียวกันต่อถึงกันตามยาว\n\nต่อขา 5V ของ Uno เข้าราง +\nต่อ GND เข้าราง − แยกกัน',
    <Rails />,
    '**09.35–09.37** แผงเปล่าไม่มีไฟ ชี้รางทั้งสองโดยยังไม่เสียบ USB บางรุ่นรางขาดช่วงกลาง ใช้ช่วงเดียวกันที่พี่ตรวจแล้ว อย่าต่อรางสองสีเข้าหากัน สีเป็นเพียงเครื่องหมายกำกับ ตำแหน่งจริงให้ดูบนแผง',
  ),
  'sense-button': step(
    'ขาสัญญาณ D2 · รับค่า (Input)',
    'ทำไมปุ่มกดไม่ต้องต่อ 5V\nเหมือนหลอด LED?',
    'วงจร LED ก่อนหน้าคือจ่ายไฟออก (Output)\nแต่ปุ่มกดคือรับสัญญาณเข้า (Input)\n\nตั้ง D2 เป็น INPUT_PULLUP บอร์ดดึงไฟขึ้นไว้ข้างใน\nปล่อยปุ่ม → อ่าน 1 (HIGH) · กดปุ่ม → อ่าน 0 (LOW)',
    <ReadButton />,
    '**09.32–09.36** เคลียร์จุดที่มือใหม่สับสนบ่อยที่สุด: วงจร LED คือ Output ที่ต้องมี 5V + ตัวต้านทาน ส่วนปุ่มกดคือ Input ที่ต่อแค่ D2 → ปุ่ม → GND ไม่ต้องต่อ 5V เพราะข้างใน Uno มีตัวต้านทานดึงขึ้น (INPUT_PULLUP) ให้อยู่แล้ว ปล่อยได้ 1 กดได้ 0 ให้คู่หนึ่งชูนิ้ว 1 และกำมือเป็น 0 ตามจังหวะกด',
  ),
  'first-path': step(
    'อ่านโปรแกรมแรก · Input → Rule → Output',
    'ชื่อเราขึ้นครั้งเดียว\nทำไม READY ขึ้นซ้ำ?',
    'setup ทำงานครั้งเดียวตอนเปิดบอร์ด\nloop วนซ้ำ: รับค่า → ตัดสินใจ → สั่งงาน\n\nลองดูกรอบ Safe Edit Zone ด้านบน\nเปลี่ยนเป็นชื่อเล่นตัวเองหรือ 500 ได้ทันที',
    <pre>
      {'const char* MY_NAME = "COMCAMP";\nconst int WAIT_MS = 1000;\n\nvoid setup() {\n  Serial.begin(9600);\n  Serial.println(MY_NAME);\n}\nvoid loop() {\n  Serial.println("READY");\n  delay(WAIT_MS);\n}'}
    </pre>,
    '**09.36–09.40** ปูโครงหลักของทุกแล็บในค่าย: setup ทำงานครั้งเดียว และ loop วนรับค่า → ตัดสินใจ → สั่งงาน ชี้กรอบด้านบนที่น้องแก้เป็นชื่อเล่นตัวเองได้โดยไม่ทำให้โค้ดพัง ให้คนหนึ่งเป็น setup พูดชื่อตัวเอง อีกคนเป็น loop พูด READY ทุกวินาที',
    'FirstBoot.ino',
  ),
  'code-basics': step(
    '3 คำในโค้ดที่เจอทุกแล็บ',
    'ไม่เคยเขียนโค้ดมาก่อน\nอ่านแค่ 3 บล็อกนี้ก็พอ',
    'int = กล่องเก็บเลข · bool = จริง/เท็จ\nif / else = ถ้าเงื่อนไขจริงทำด้านบน\n\nระวัง 2 เครื่องหมายนี้:\n= คือใส่ค่าลงกล่อง · == คือเทียบเท่ากัน',
    <pre>
      {'int missed = 0;      // ตัวเลข\nbool quiet = false;  // จริง/เท็จ\n\nif (btn == LOW) {    // เทียบค่า\n  missed = missed + 1;\n} else {\n  Serial.println("OK");\n}'}
    </pre>,
    '**09.40–09.43** ปูพื้นฐานโค้ดสั้น ๆ 3 นาทีสำหรับมือใหม่ที่ไม่เคยเขียน C มาก่อน ย้ำความต่างระหว่าง = (ใส่ค่าลงกล่อง) กับ == (ถามว่าเท่ากันไหม) และชี้ว่าทุกแล็บในค่ายใช้แค่ 3 โครงสร้างนี้ซ้ำกันทั้งหมด',
  ),
  'tinkercad-demo': step(
    'ออกแบบร่วมกันบน Tinkercad',
    'ลองต่อบนจอใหญ่ด้วยกัน\nก่อนจับ Uno จริง',
    <>
      วิทยากรเปิด{' '}
      <a href="https://www.tinkercad.com/" target="_blank" rel="noopener">
        Tinkercad
      </a>{' '}
      ต่อให้ดูบนจอ
      <br />
      ช่วยกันทาย: สลับขา LED / ถอด GND เกิดอะไรขึ้น?
      <br />
      <br />
      เข้าใจเส้นทางไฟแล้ว → หน้าถัดไป
      <br />
      ลงมือทำ LAB 1 บน Uno จริงพร้อมกัน!
    </>,
    <Toolbar />,
    '**09.43–09.55** วิทยากรต่อวงจรจำลองบน Tinkercad ฉายจอใหญ่และถามให้น้องช่วยทายทีละขั้น (ไม่ต้องเสียเวลาให้น้อง 20–30 คนล็อกอินเอง) ทดลองตัด GND และกลับขา LED ให้เห็นผลจริงบนจอ แล้วเข้าสู่ LAB 1 ต่อปุ่มบน Uno จริง',
    'FirstBoot.ino',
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
        <div className="intro-explain">
          {typeof lesson.body === 'string'
            ? thaiKeep(lesson.body).split(/(\n\n)/).map((part, i) =>
                i % 2 ? <span key={i} className="paragraph-gap">{part}</span> : (
                  <span key={i} className={id === 'circuit-closed' && i === 2 ? 'caution' : undefined}>
                    <KeepTerms>{part}</KeepTerms>
                  </span>
                ),
              )
            : thaiTree(lesson.body)}
        </div>
        <figure><Visual element={lesson.visual} /></figure>
      </div>
    </>
  );
}
