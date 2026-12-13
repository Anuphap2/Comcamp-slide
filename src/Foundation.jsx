import './styles/foundation.css';
import firstBoot from '../sketches/FirstBoot/FirstBoot.ino';
function Board() {
  const points = [
    [195, 204, 103, 80, 'USB'],
    [767, 76, 875, 217, 'D2'],
    [444, 77, 435, 252, 'GND'],
  ];
  return (
    <svg viewBox="0 0 980 653" role="img" aria-label="Arduino Uno R3">
      <image href="./images/uno.webp" width="980" height="645" />
      {points.map(([x, y, a, b, label]) => (
        <g key={label}>
          <path d={`M${x} ${y}L${a} ${b}`} stroke="white" strokeWidth="22" />
          <path d={`M${x} ${y}L${a} ${b}`} stroke="#bb3a09" strokeWidth="12" />
          <circle cx={x} cy={y} r="16" stroke="white" strokeWidth="6" fill="#bb3a09" />
          <rect
            x={a - 90}
            y={b - 50}
            width="180"
            height="100"
            rx="16"
            fill="#9a3412"
            stroke="white"
            strokeWidth="6"
          />
          <text x={a} y={b + 23} fill="white" fontSize="68" textAnchor="middle" fontWeight="700">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Strip() {
  return (
    <svg viewBox="0 0 520 340" role="img" aria-label="แถว 12 รู a ถึง e เชื่อมกัน ร่องกลางแยกจาก f ถึง j">
      <rect x="0" y="48" width="520" height="266" rx="20" fill="#e1e8eb" />
      <rect x="248" y="48" width="24" height="266" fill="#a8b7c4" />
      <rect x="41" y="156" width="202" height="46" rx="23" fill="#007166" />
      {Array.from('abcdefghij', (s, i) => {
        const x = 62 + i * 40 + (i >= 5 ? 36 : 0);
        return (
          <g key={i}>
            <text x={x} y="31" textAnchor="middle" fontSize="27" fontWeight="600">
              {s}
            </text>
            {[0, 1, 2, 3, 4].map((j) => (
              <circle
                key={j}
                cx={x}
                cy={79 + j * 50}
                r="10"
                fill={j === 2 && i < 5 ? 'white' : j === 2 && i === 5 ? '#c83900' : '#44566b'}
              />
            ))}
          </g>
        );
      })}
      {[10, 11, 12, 13, 14].map((n, i) => (
        <text key={n} y={88 + i * 50} x="3" fontSize="25" fontWeight="700">
          {n}
        </text>
      ))}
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
      <text x="137" y="339">
        หลอดไฟ
      </text>
      <text x="393" y="295" fontSize="34">
        330 Ω
      </text>
      <text x="393" y="339">
        ตัวต้านทาน
      </text>
    </Picture>
  ) : (
    <Picture label="สายจัมเปอร์ ปุ่มกดสี่ขา ตัวส่งเสียง และเบรดบอร์ด">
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
      <text x="115" y="181">
        สายจัมเปอร์
      </text>
      <g transform="translate(406 80)">
        <path d="M-72 -25H72M-72 30H72" stroke="#6b7786" strokeWidth="12" />
        <rect x={-52} y={-48} width="104" height="104" rx="11" fill="#24374b" />
        <rect x={-47} y={-43} width="94" height="94" rx="10" fill="#abb8bf" />
        <circle r="38" cy={5} fill="#af7300" />
        <circle r="38" fill="#ffcb36" />
      </g>
      <text x="406" y="181">
        ปุ่มกด
      </text>
      <g transform="translate(115 268)">
        <path d="M-23 0V65 M23 0V65" stroke="#657482" strokeWidth="7" />
        <rect x="-63" y="-17" width="126" height="62" fill="#111a26" rx="16" />
        <ellipse cy="-20" rx="63" ry="34" fill="#33465a" />
        <ellipse cy="-20" rx="14" ry="9" fill="#060f1c" />
        <text fill="white" x="-33" y="-10">
          +
        </text>
      </g>
      <text x="115" y="371">
        ตัวส่งเสียง
      </text>
      <image href="./images/breadboard.webp" x="290" y="200" height="140" width="224" />
      <text x="403" y="371">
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
      <text x="370" y="180" fontSize="34" fill={red}>
        +
      </text>
      <text x="370" y="220" fontSize="34">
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
    <Picture label="รางบวกและลบแยกกัน แถวกลางเชื่อมด้านละห้ารู">
      <rect x="70" y="32" width="452" height="320" rx="14" fill="#e1e8eb" />
      <rect x="329" y="32" width="22" height="320" fill="#9eaab7" />
      <path stroke={red} strokeWidth={6} d="M82 55V331" />
      <path stroke="#174878" strokeWidth={6} d="M152 55V331" />
      <text x="37" y="94" fill={red} fontSize="44">
        +
      </text>
      <text x="37" y="149" fill="#174878" fontSize="44">
        −
      </text>
      {[103, 131].map((x, i) => (
        <rect key={x} x={x - 11} y={53} width={22} height={276} rx={11} fill={i ? '#174878' : red} />
      ))}
      {Array.from({ length: 9 }, (_, j) => (
        <g key={j}>
          {[103, 131, 188, 219, 250, 281, 312, 368, 399, 430, 461, 492].map((x, i) => (
            <circle key={x} cx={x} cy={63 + j * 32} r={7} fill={i < 2 ? 'white' : navy} />
          ))}
        </g>
      ))}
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
    <Picture label="ตัวรับแสง LDR ตัวหมุนปรับค่า และตัววัดอุณหภูมิความชื้น">
      <g transform="translate(86 123)">
        <path d="M-24 14V110 M24 14V110" stroke="#748499" strokeWidth="7" />
        <circle r="62" fill="#efe0bf" stroke="#8b5338" strokeWidth="6" />
        <path
          d="M-53 0H-38V27Q-28 43 -20 27V-30Q-10 -46 0 -30V30Q9 46 18 30V-30Q27 -42 36 -28V0H52"
          stroke="#922c17"
          fill="none"
          strokeWidth="7"
        />
      </g>
      <g transform="translate(265 136)">
        <path d="M-32 0V98 M0 0V98 M32 0V98" stroke="#7b8792" strokeWidth="10" />
        <circle r="62" fill="#a8b4bb" stroke="#38444e" strokeWidth="6" />
        <circle r="42" fill={navy} />
        <path d="M0 0L-21 -29" stroke="white" strokeWidth="6" />
      </g>
      <g transform="translate(389 53)">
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
      {['LDR', '10 kΩ', 'DHT11'].map((t, i) => (
        <g key={t}>
          <text x={85 + i * 180} y={290} fontSize="31">
            {t}
          </text>
          <text x={85 + i * 180} y={336} fill={green}>
            {['วัดแสง', 'หมุนปรับค่า', 'วัดอากาศ'][i]}
          </text>
        </g>
      ))}
    </Picture>
  );
}
function Toolbar() {
  return (
    <Picture label="ปุ่ม Code และ Start Simulation ใน Tinkercad">
      <svg x="0" y="100" width="540" height="84" viewBox="400 0 187 29">
        <image href="./images/toolbar.webp" width="700" height="394" />
      </svg>
      <svg x="0" y="216" width="540" height="86" viewBox="225 35 184 29">
        <image href="./images/toolbar.webp" width="700" height="394" />
      </svg>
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
    'Uno คือคอมพิวเตอร์ขนาดเล็ก\nเราสั่งให้มันอ่านปุ่มแล้วส่งเสียงได้\n\nจับขอบบอร์ด หันช่อง USB ไปซ้าย\nตอนนี้ยังไม่ต้องเสียบสาย',
    <Board />,
    '**09.15–09.18** ให้หยิบ Uno R3 วางบนโต๊ะแห้ง เทียบด้านที่มีช่อง USB กับรูป ชี้ว่ารูสีดำเรียกว่าขา ใช้รับหรือส่งสัญญาณและจ่ายไฟได้ตามหน้าที่ของแต่ละขา ชวนเด็กชี้เลข 2 ฝั่ง DIGITAL และ GND ให้เพื่อนดู',
  ),
  'kit-basics': step(
    'เปิดกล่อง',
    'กดปุ่มแล้วได้ยินเสียง\nต้องใช้อะไรบ้าง?',
    'ปุ่มส่งสัญญาณให้บอร์ดรับรู้\nบอร์ดสั่งตัวส่งเสียงให้ดัง\n\nใช้สายจัมเปอร์เชื่อมแต่ละจุด\nบนแผงเสียบที่เรียกว่าเบรดบอร์ด',
    <Parts />,
    '**09.18–09.21** หยิบปุ่มที่มีสี่ขา สายที่มีหัวเข็ม และแผงสีขาว คนหนึ่งชี้ของจริง อีกคนเล่าว่าชิ้นไหนรับคำสั่ง ชิ้นไหนแสดงผล เสียงใน LAB 1 ใช้ Piezo จำลอง หน้าตาของจริงอาจต่างกัน อย่าเพิ่งต่อไฟ',
  ),
  'kit-sensors': step(
    'อุปกรณ์รับข้อมูล',
    'บอร์ดรู้ได้อย่างไร\nว่าห้องเริ่มมืด?',
    'LDR เปลี่ยนความต้านทานตามแสง\nตัวหมุนให้เราเลือกค่าเอง\n\nDHT11 วัดอุณหภูมิและความชื้น\nลองหาทั้งสามชิ้นในกล่อง',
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
    'ขาสัญญาณ D2',
    'แล้วบอร์ดรู้ได้อย่างไร\nว่าเรากดปุ่ม?',
    'เราต่อปุ่มระหว่าง D2 กับ GND\nแล้วตั้ง D2 เป็น INPUT_PULLUP\n\nปล่อยปุ่ม → บอร์ดอ่านได้ 1 (HIGH)\nกดปุ่ม → D2 ต่อถึง GND อ่านได้ 0 (LOW)',
    <ReadButton />,
    '**09.37–09.40** แยกวงจรสาธิต LED ออกจากวงจรอ่านปุ่ม D2 เป็นขารับสัญญาณ เมื่อตั้ง INPUT_PULLUP ตัวต้านทานภายในช่วยดึงขาไป HIGH ตอนปล่อยปุ่ม กดแล้วอ่าน LOW ไม่ต้องต่อ 5V ที่ปุ่ม ให้คู่หนึ่งชูนิ้ว 1 และกำมือเป็น 0 ตามจังหวะกด',
  ),
  'first-path': step(
    'อ่านโปรแกรมแรก',
    'ชื่อทีมขึ้นครั้งเดียว\nทำไม READY ขึ้นซ้ำ?',
    'setup พิมพ์ชื่อทีมตอนเปิดบอร์ด\nloop พิมพ์ READY แล้ววนกลับมาทำซ้ำ\n\ndelay(1000) ให้รอ 1 วินาที\nถ้าเปลี่ยนเป็น 500 จะเร็วขึ้นไหม?',
    <pre>{firstBoot.slice(firstBoot.indexOf('void setup')).trim()}</pre>,
    '**09.40–09.45** ให้คนหนึ่งเป็น setup พูดชื่อทีมครั้งเดียว อีกคนเป็น loop พูด READY ทุกวินาที ลองสั่งรีเซ็ตให้เริ่มใหม่ ชี้ปีกกาที่ครอบแต่ละส่วนและ ; ที่ท้ายคำสั่ง Serial.begin(9600) เปิดช่องคุยกับคอม println พิมพ์แล้วขึ้นบรรทัดใหม่ 500 มิลลิวินาทีเท่ากับครึ่งวินาที',
    'FirstBoot.ino',
  ),
  'tinkercad-demo': step(
    'Tinkercad Circuits',
    'ลองบนจอก่อน\nยังไม่ต้องเสียบ USB',
    <>
      เปิด{' '}
      <a href="https://www.tinkercad.com/" target="_blank" rel="noopener">
        Tinkercad
      </a>{' '}
      เลือก Circuits
      <br />
      สร้างวงจร วาง Uno และแผงเสียบ
      <br />
      <br />
      กด C บนสไลด์ คัดลอก FirstBoot
      <br />
      เลือก Code → Text แล้ววางโค้ด
    </>,
    <Toolbar />,
    '**09.45–09.53** เปิดบัญชีที่เตรียมไว้ ใน Circuits สร้างวงจรใหม่ ให้คนหนึ่งหา Uno R3 อีกคนหา Breadboard เปลี่ยนเป็น Text แล้วยืนยัน วางโค้ดแทนตัวอย่างเดิมทั้งหมด ตรวจวงเล็บและเครื่องหมายคำพูดก่อนเริ่ม',
    'FirstBoot.ino',
  ),
  'first-run': step(
    'ทดสอบโปรแกรม',
    'ลองให้บอร์ด\nทักทายทีมของเรา',
    'กด Start Simulation\nเปิด Serial Monitor เพื่ออ่านคำตอบ\n\nกด Stop แล้วเปลี่ยน 07 เป็นเลขทีม\nเริ่มใหม่ ชื่อทีมเปลี่ยนตามไหม?',
    <pre>{'TEAM 07\nREADY\nREADY\nREADY'}</pre>,
    '**09.53–10.00** ให้อีกคนแก้ 1000 เป็น 500 แล้วสังเกตความถี่ ตรวจข้อความแสดงข้อผิดพลาดบรรทัดแรกหากไม่เห็น READY สรุปว่าบอร์ดทำตามโค้ด แล้วชวนต่อปุ่มเพื่อให้โปรแกรมตอบสนองต่อคน หยุด Simulation ก่อนต่อสาย',
    'FirstBoot.ino',
  ),
};
export function Foundation({ id, lesson }) {
  return (
    <>
      <div className="intro-label">
        พื้นฐาน {Object.keys(foundation).indexOf(id) + 1} / {lesson.act}
      </div>
      <div className="intro-stage">
        <h1 id={'heading-' + id}>{lesson.title}</h1>
        <div className="intro-explain">{lesson.body}</div>
        <figure>{lesson.visual}</figure>
      </div>
    </>
  );
}
