export const meta = { act: 'LAB 2B · วันที่ 1 บ่าย · Uno จริง', codeFile: 'Lab02_Smart_Mood_Lamp.ino' };
export default function Lab2({ mission, lesson }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          {lesson?.smart ? 'LAB 3' : 'LAB 2B'} · วันที่ 1 บ่าย · Uno จริง
        </span>
        {mission}
        <span className="time-tag">40 นาที</span>
      </div>
      <h1 id="heading-lab2">{lesson?.smart ? 'LAB 3' : 'LAB 2B'} · ใช้หนังสือบังแสง ผลตรงกับบนจอไหม?</h1>
      <div className="body">
        <div className="wire-layout" data-wire-slide="">
          <figure className="wire-frame">
            <svg
              className="wiring-art"
              viewBox="0 0 680 390"
              role="img"
              aria-label="วงจรบน Arduino Uno R3: LDR คู่ R 10k บน Breadboard เข้า A0 และโมดูล RGB เข้าขา ~9 ~10 ~11"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="rgbGradLab2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#22c55e" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              {/*  Arduino Uno R3  */}
              <g>
                <rect x="20" y="24" width="166" height="342" rx="16" className="d-uno" />
                <rect x="10" y="156" width="32" height="48" rx="6" className="d-usb" />
                <text x="42" y="54" className="d-onboard">
                  Arduino
                </text>
                <text x="42" y="76" className="d-onmini">
                  Uno R3
                </text>
                <rect x="134" y="64" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="81" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  5V
                </text>
                <circle cx="186" cy="76" r="5" className="d-contact" />
                <rect x="134" y="114" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="131" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  A0
                </text>
                <circle cx="186" cy="126" r="5" className="d-contact" />
                <rect x="134" y="198" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="215" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  ~9
                </text>
                <circle cx="186" cy="210" r="5" className="d-contact" />
                <rect x="134" y="234" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="251" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  ~10
                </text>
                <circle cx="186" cy="246" r="5" className="d-contact" />
                <rect x="134" y="270" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="287" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  ~11
                </text>
                <circle cx="186" cy="282" r="5" className="d-contact" />
                <rect x="134" y="324" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="341" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  GND
                </text>
                <circle cx="186" cy="336" r="5" className="d-contact" />
              </g>
              {/*  Breadboard panel for LDR + 10k (top-right, shows rows clearly!)  */}
              <g>
                <rect x="330" y="20" width="330" height="154" rx="12" className="d-bread" />
                <text x="348" y="42" className="d-small" style={{ fontWeight: '700', fill: '#0f172a' }}>
                  Breadboard (จุดแบ่งแรงดัน LDR + 10 kΩ)
                </text>
                {/*  3 Horizontal Breadboard Strips: Row 12 (5V), Row 16 (A0 junction), Row 20 (GND)  */}
                <rect x="348" y="64" width="234" height="20" rx="5" fill="#fee2e2" />
                <text x="616" y="78" className="d-row">
                  แถว 12
                </text>
                <rect x="348" y="112" width="234" height="20" rx="5" fill="#ccfbf1" />
                <text x="616" y="126" className="d-row">
                  แถว 16
                </text>
                <rect x="348" y="146" width="234" height="20" rx="5" fill="#e2e8f0" />
                <text x="588" y="160" className="d-row">
                  แถว 20
                </text>
              </g>
              {/*  Step 1: 5V -> Row 12 (Red Power)  */}
              <g className="diagram-net" data-step="1">
                <path className="d-wire d-power" d="M186 76 H370" />
                <g className="d-power">
                  <circle cx="264" cy="76" r="13" className="d-badge" />
                  <text x="264" y="81" className="d-num" textAnchor="middle">
                    1
                  </text>
                </g>
              </g>
              {/*  Step 2: A0 -> Row 16 (Teal Data)  */}
              <g className="diagram-net" data-step="2">
                <path className="d-wire d-data" d="M186 122 H370" />
                <g className="d-data">
                  <circle cx="264" cy="122" r="13" className="d-badge" />
                  <text x="264" y="127" className="d-num" textAnchor="middle">
                    2
                  </text>
                </g>
              </g>
              {/*  Step 3: ~9, ~10, ~11 -> RGB Module  */}
              <g className="diagram-net" data-step="3">
                <path className="d-wire" style={{ color: '#ea580c' }} d="M186 218 H434" />
                <path className="d-wire" style={{ color: '#059669' }} d="M186 250 H434" />
                <path className="d-wire" style={{ color: '#2563eb' }} d="M186 282 H434" />
                <g className="d-data">
                  <circle cx="290" cy="250" r="13" className="d-badge" />
                  <text x="290" y="255" className="d-num" textAnchor="middle">
                    3
                  </text>
                </g>
              </g>
              {/*  Step 4: GND -> Row 20 & RGB (-) via right rail (ZERO crossings, clear of labels!)  */}
              <g className="diagram-net" data-step="4">
                <path className="d-wire d-ground" d="M186 336 H648 V184 H574 V156 H516 M594 300 H648" />
                <circle cx="648" cy="184" r="4.5" className="d-joint" />
                <circle cx="648" cy="300" r="4.5" className="d-joint" />
                <g className="d-ground">
                  <circle cx="348" cy="336" r="13" className="d-badge" />
                  <text x="348" y="341" className="d-num" textAnchor="middle">
                    4
                  </text>
                </g>
              </g>
              {/*  LDR spanning Row 12 -> Row 16  */}
              <line x1="426" y1="74" x2="426" y2="122" stroke="#475569" strokeWidth="3" />
              <circle cx="426" cy="74" r="4.5" className="d-joint" />
              <circle cx="426" cy="122" r="4.5" className="d-joint" />
              <circle cx="426" cy="98" r="17" className="d-ldr" />
              <path d="M417 91 l18 3.5 -14 4 14 4 -14 4" className="d-ldr-track" />
              <text x="450" y="103" className="d-part" style={{ fontSize: '14px' }}>
                LDR
              </text>
              {/*  10k Resistor spanning Row 16 -> Row 20  */}
              <line x1="516" y1="122" x2="516" y2="156" stroke="#475569" strokeWidth="3" />
              <circle cx="516" cy="122" r="4.5" className="d-joint" />
              <circle cx="516" cy="156" r="4.5" className="d-joint" />
              <rect x="502" y="126" width="28" height="25" rx="5" className="d-resistor" />
              <text x="536" y="143" className="d-small" style={{ fontWeight: '700', fill: '#334155' }}>
                10 kΩ
              </text>
              {/*  RGB Module Box (plenty of header space!)  */}
              <rect x="434" y="188" width="162" height="128" rx="12" className="d-module" />
              <text x="515" y="207" className="d-part" textAnchor="middle" style={{ fontSize: '14.5px' }}>
                โมดูลหลอด RGB
              </text>
              <circle cx="546" cy="254" r="24" fill="url(#rgbGradLab2)" stroke="#64748b" strokeWidth="2" />
              <text x="448" y="224" className="d-row" style={{ fill: '#ea580c' }}>
                R (~9)
              </text>
              <text x="448" y="256" className="d-row" style={{ fill: '#059669' }}>
                G (~10)
              </text>
              <text x="448" y="288" className="d-row" style={{ fill: '#2563eb' }}>
                B (~11)
              </text>
              <text x="515" y="309" className="d-row" textAnchor="middle">
                ขาลบ (−) → GND
              </text>
            </svg>
            <figcaption>เสียบ LDR กับ 10 kΩ ให้ขาทั้งคู่มาเจอกันที่แถว 16 บน Breadboard แล้วดึงเข้า A0</figcaption>
          </figure>
          <div style={{ display: 'grid', gap: '0.58cqw' }}>
            <ul className="wire-list">
              <li className="wire-item wire-power" data-step="1" tabIndex="0">
                <span className="wire-badge">1</span>
                <div className="wire-text">
                  <strong>5V → แถว 12 (ขาหนึ่งของ LDR)</strong>
                  <small>สายสีแดงจ่ายไฟ 5V เข้าฝั่งบนของตัวรับแสง</small>
                </div>
              </li>
              <li className="wire-item wire-data" data-step="2" tabIndex="0">
                <span className="wire-badge">2</span>
                <div className="wire-text">
                  <strong>A0 → แถว 16 (จุดร่วม LDR + 10 kΩ)</strong>
                  <small>ขาอีกฝั่งของ LDR กับขาหนึ่งของ R 10 kΩ เสียบแถวเดียวกัน</small>
                </div>
              </li>
              <li className="wire-item wire-data" data-step="3" tabIndex="0">
                <span className="wire-badge">3</span>
                <div className="wire-text">
                  <strong>ขา ~9, ~10, ~11 → R, G, B ของโมดูล RGB</strong>
                  <small>ต้องเสียบขาที่มีเครื่องหมาย ~ เท่านั้นถึงจะผสมสีได้</small>
                </div>
              </li>
              <li className="wire-item wire-ground" data-step="4" tabIndex="0">
                <span className="wire-badge">4</span>
                <div className="wire-text">
                  <strong>แถว 20 (ปลาย 10 kΩ) และขาลบ RGB (−) → GND</strong>
                  <small>ใช้โมดูลขาลบร่วมที่พี่ตรวจ R จำกัดกระแสครบทั้ง 3 สี</small>
                </div>
              </li>
            </ul>
            <div className="callout pass">
              <div>
                <strong>เทียบกับตอนเช้า</strong> จด A0 ตอนโต๊ะโล่งและตอนบังจริง ค่าลดเหมือนบนจอไหม? ปรับเกณฑ์ให้ได้ส้ม ฟ้า
                และดับ
              </div>
            </div>
            <div className="wire-actions">
              <button type="button" className="code-trigger" data-open-code="Lab02_Smart_Mood_Lamp.ino">
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>เปิดดูโค้ดเต็ม Lab02_Smart_Mood_Lamp.ino</span>
                <kbd>C</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
