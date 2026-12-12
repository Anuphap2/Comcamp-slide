export const meta = { act: 'งานกลุ่ม · ผังอ้างอิงสายไฟ (1 / 2)' };
export default function ProjectUno() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          งานกลุ่ม · ผังอ้างอิงสายไฟ (1 / 2)
        </span>
        <span className="time-tag">เปิดดูเทียบสาย</span>
      </div>
      <h1 id="heading-project-uno">ผังอ้างอิง Uno: โคมไฟ RGB และ เครื่องเตือนห้องร้อน</h1>
      <div className="body">
        <div className="grid-2">
          <div className="bp-card">
            <div className="bp-head">
              <h2>A · โคมไฟเปลี่ยนสีตามแสง (LDR + RGB)</h2>
              <span className="time-tag">Uno · A0 + ~9~10~11</span>
            </div>
            <svg
              className="wiring-art"
              viewBox="0 0 680 390"
              role="img"
              aria-label="วงจร LAB 2 บน Arduino Uno R3: LDR คู่ R 10k บน Breadboard เข้า A0 และโมดูล RGB เข้าขา ~9 ~10 ~11"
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
            <div className="bp-wires">
              5V → LDR → A0 → 10 kΩ → GND · โมดูล RGB ขา <code>~9, ~10, ~11</code>
            </div>
            <div className="bp-rule">วัดแสง A0 → เปลี่ยนสีหลอด RGB 3 ช่วง</div>
          </div>
          <div className="bp-card">
            <div className="bp-head">
              <h2>B · เครื่องเตือนห้องร้อน (DHT11 + เสียง)</h2>
              <span className="time-tag">Uno · D4 + Buzzer</span>
            </div>
            <svg
              className="wiring-art"
              viewBox="0 0 680 390"
              role="img"
              aria-label="วงจร LAB 3 บน Arduino Uno R3: DHT11 ขา D4, LED เขียว D8, LED แดง D9, Buzzer D11 และรางลบ GND ร่วมกัน"
              xmlns="http://www.w3.org/2000/svg"
            >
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
                <rect x="134" y="58" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="75" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  5V
                </text>
                <circle cx="186" cy="70" r="5" className="d-contact" />
                <rect x="134" y="100" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="117" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D4
                </text>
                <circle cx="186" cy="112" r="5" className="d-contact" />
                <rect x="134" y="176" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="193" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D8
                </text>
                <circle cx="186" cy="188" r="5" className="d-contact" />
                <rect x="134" y="224" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="241" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D9
                </text>
                <circle cx="186" cy="236" r="5" className="d-contact" />
                <rect x="134" y="274" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="291" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D11
                </text>
                <circle cx="186" cy="286" r="5" className="d-contact" />
                <rect x="134" y="324" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="341" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  GND
                </text>
                <circle cx="186" cy="336" r="5" className="d-contact" />
              </g>
              {/*  Breadboard GND Rail on Right  */}
              <rect
                x="606"
                y="42"
                width="44"
                height="312"
                rx="8"
                fill="#e0f2fe"
                stroke="#0284c7"
                strokeWidth="1.8"
              />
              <line
                x1="628"
                y1="56"
                x2="628"
                y2="342"
                stroke="#0284c7"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              <text x="628" y="34" fill="#0369a1" fontSize="11.5" fontWeight="700" textAnchor="middle">
                รางลบ (−)
              </text>
              {/*  Step 1: DHT11 (5V Red Power + D4 Teal Data)  */}
              <g className="diagram-net" data-step="1">
                <path className="d-wire d-power" d="M186 70 H448" />
                <path className="d-wire d-data" d="M186 112 H448" />
                <g className="d-data">
                  <circle cx="310" cy="112" r="13" className="d-badge" />
                  <text x="310" y="117" className="d-num" textAnchor="middle">
                    1
                  </text>
                </g>
              </g>
              {/*  Step 2: Green LED (D8) & Red LED (D9 via Amber signal wire)  */}
              <g className="diagram-net" data-step="2">
                <path className="d-wire" style={{ color: '#059669' }} d="M186 188 H292 M370 188 H472" />
                <path className="d-wire" style={{ color: '#ea580c' }} d="M186 236 H292 M370 236 H472" />
                <g style={{ color: '#059669' }}>
                  <circle cx="240" cy="212" r="13" className="d-badge" />
                  <text x="240" y="217" className="d-num" textAnchor="middle">
                    2
                  </text>
                </g>
              </g>
              {/*  Step 3: Buzzer D11 (Purple Signal - NOT Red!)  */}
              <g className="diagram-net" data-step="3">
                <path className="d-wire" style={{ color: '#7c3aed' }} d="M186 286 H470" />
                <g style={{ color: '#7c3aed' }}>
                  <circle cx="310" cy="286" r="13" className="d-badge" />
                  <text x="310" y="291" className="d-num" textAnchor="middle">
                    3
                  </text>
                </g>
              </g>
              {/*  Step 4: Common GND rail  */}
              <g className="diagram-net" data-step="4">
                <path
                  className="d-wire d-ground"
                  d="M186 336 H628 V136 H574 M516 188 H628 M516 236 H628 M520 286 H628"
                />
                <circle cx="628" cy="136" r="4.5" className="d-joint" />
                <circle cx="628" cy="188" r="4.5" className="d-joint" />
                <circle cx="628" cy="236" r="4.5" className="d-joint" />
                <circle cx="628" cy="286" r="4.5" className="d-joint" />
                <g className="d-ground">
                  <circle cx="390" cy="336" r="13" className="d-badge" />
                  <text x="390" y="341" className="d-num" textAnchor="middle">
                    4
                  </text>
                </g>
              </g>
              {/*  DHT11 Module  */}
              <rect x="440" y="48" width="138" height="102" rx="10" className="d-module" />
              <rect x="514" y="60" width="54" height="72" rx="6" className="d-dht" />
              <text x="450" y="75" className="d-row" style={{ fill: '#dc2626' }}>
                VCC (+)
              </text>
              <text x="450" y="116" className="d-row" style={{ fill: '#005f66' }}>
                DATA
              </text>
              <text x="450" y="140" className="d-row">
                GND (−)
              </text>
              <text
                x="541"
                y="100"
                className="d-onmicro"
                textAnchor="middle"
                style={{ fontWeight: '700', fill: '#fff' }}
              >
                DHT11
              </text>
              {/*  Resistors + LEDs  */}
              <rect x="292" y="176" width="78" height="24" rx="5" className="d-resistor" />
              <text x="331" y="193" className="d-row" textAnchor="middle">
                220 Ω
              </text>
              <rect x="292" y="224" width="78" height="24" rx="5" className="d-resistor" />
              <text x="331" y="241" className="d-row" textAnchor="middle">
                220 Ω
              </text>
              <circle cx="494" cy="188" r="19" fill="#10b981" stroke="#047857" strokeWidth="2" />
              <text x="494" y="193" className="d-num" textAnchor="middle" style={{ fontSize: '12px' }}>
                OK
              </text>
              <circle cx="494" cy="236" r="19" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
              <text x="494" y="241" className="d-num" textAnchor="middle" style={{ fontSize: '11px' }}>
                ร้อน!
              </text>
              {/*  Buzzer  */}
              <circle cx="494" cy="286" r="21" fill="#1e293b" stroke="#475569" strokeWidth="2" />
              <circle cx="494" cy="286" r="7" fill="#94a3b8" />
              <text x="494" y="322" className="d-small" textAnchor="middle" style={{ fontWeight: '700' }}>
                Buzzer (+ / −)
              </text>
            </svg>
            <div className="bp-wires">DHT11 (5V, D4, GND) · LED เขียว/แดง (D8/D9 + 220Ω) · Buzzer (D11)</div>
            <div className="bp-rule">อุณหภูมิเกินเกณฑ์ → ไฟแดงติด + ลำโพงร้องเตือน</div>
          </div>
        </div>
      </div>
    </>
  );
}
