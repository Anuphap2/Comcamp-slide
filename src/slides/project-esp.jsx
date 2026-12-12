export const meta = { act: 'งานกลุ่ม · ผังอ้างอิงสายไฟ (2 / 2)' };
export default function ProjectEsp() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          งานกลุ่ม · ผังอ้างอิงสายไฟ (2 / 2)
        </span>
        <span className="time-tag">เปิดดูเทียบสาย</span>
      </div>
      <h1 id="heading-project-esp">ผังอ้างอิง ESP8266 (3.3V) และ ปุ่มกดบน Uno</h1>
      <div className="body">
        <div className="grid-2">
          <div className="bp-card">
            <div className="bp-head">
              <h2>C · ชุด 5 ขา ESP8266 ครบชุด</h2>
              <span className="time-tag">3V3 USB เดียว</span>
            </div>
            <svg
              className="wiring-art"
              viewBox="0 0 680 390"
              role="img"
              aria-label="วงจร NodeMCU ESP8266 ใช้ไฟ 3.3V จาก USB เส้นเดียว สายไฟเป็นระเบียบไม่ตัดกัน"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/*  NodeMCU ESP8266  */}
              <g>
                <rect x="20" y="20" width="166" height="352" rx="16" className="d-esp" />
                <rect x="10" y="168" width="30" height="44" rx="6" className="d-usb" />
                <text x="32" y="48" className="d-onboard" style={{ fontSize: '18px' }}>
                  NodeMCU
                </text>
                <text x="32" y="68" className="d-onmini" style={{ fontSize: '14.5px' }}>
                  ESP8266
                </text>
                <text
                  x="32"
                  y="88"
                  className="d-onmicro"
                  style={{ fill: '#fca5a5', fontWeight: '700', fontSize: '11.5px' }}
                >
                  ใช้ไฟ 3V3 เท่านั้น!
                </text>
                <rect x="134" y="43" width="52" height="22" rx="4" className="d-header" />
                <text x="160" y="59" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D5
                </text>
                <circle cx="186" cy="54" r="5" className="d-contact" />
                <rect x="134" y="74" width="52" height="22" rx="4" className="d-header" />
                <text
                  x="160"
                  y="90"
                  className="d-header"
                  textAnchor="middle"
                  style={{ fontSize: '14px', fill: '#fca5a5' }}
                >
                  3V3
                </text>
                <circle cx="186" cy="85" r="5" className="d-contact" />
                <rect x="134" y="148" width="52" height="22" rx="4" className="d-header" />
                <text x="160" y="164" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  A0
                </text>
                <circle cx="186" cy="159" r="5" className="d-contact" />
                <rect x="134" y="200" width="52" height="22" rx="4" className="d-header" />
                <text x="160" y="216" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D7
                </text>
                <circle cx="186" cy="211" r="5" className="d-contact" />
                <rect x="134" y="250" width="52" height="22" rx="4" className="d-header" />
                <text x="160" y="266" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D6
                </text>
                <circle cx="186" cy="261" r="5" className="d-contact" />
                <rect x="134" y="298" width="52" height="22" rx="4" className="d-header" />
                <text x="160" y="314" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D2
                </text>
                <circle cx="186" cy="309" r="5" className="d-contact" />
                <rect x="134" y="340" width="52" height="22" rx="4" className="d-header" />
                <text x="160" y="356" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  GND
                </text>
                <circle cx="186" cy="351" r="5" className="d-contact" />
              </g>
              {/*  Breadboard Blue GND (-) Rail on Right  */}
              <rect
                x="606"
                y="36"
                width="42"
                height="330"
                rx="8"
                fill="#e0f2fe"
                stroke="#0284c7"
                strokeWidth="1.8"
              />
              <line
                x1="626"
                y1="50"
                x2="626"
                y2="356"
                stroke="#0284c7"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              <text x="626" y="28" fill="#0369a1" fontSize="11.5" fontWeight="700" textAnchor="middle">
                รางลบ (−)
              </text>
              {/*  Step 1: D5 (Teal Data) + 3V3 (Red Power) -> DHT11 & top of LDR (0 crossings!)  */}
              <g className="diagram-net" data-step="1">
                <path className="d-wire d-data" d="M186 54 H452" />
                <path className="d-wire d-power" d="M186 85 H452 M352 85 V106" />
                <circle cx="352" cy="85" r="5" className="d-joint" />
                <g className="d-power">
                  <circle cx="272" cy="85" r="13" className="d-badge" />
                  <text x="272" y="90" className="d-num" textAnchor="middle">
                    1
                  </text>
                </g>
              </g>
              {/*  Step 2: A0 -> junction between LDR (above) & 10k (right) -> GND rail (0 crossings!)  */}
              <g className="diagram-net" data-step="2">
                <path className="d-wire d-data" d="M186 159 H422 M352 142 V159" />
                <circle cx="352" cy="159" r="5.5" className="d-joint" />
                <g className="d-data">
                  <circle cx="272" cy="159" r="13" className="d-badge" />
                  <text x="272" y="164" className="d-num" textAnchor="middle">
                    2
                  </text>
                </g>
              </g>
              {/*  Step 3: D7 -> 220R -> LED (PWM)  */}
              <g className="diagram-net" data-step="3">
                <path className="d-wire d-data" d="M186 211 H292 M368 211 H438" />
                <g className="d-data">
                  <circle cx="242" cy="211" r="13" className="d-badge" />
                  <text x="242" y="216" className="d-num" textAnchor="middle">
                    3
                  </text>
                </g>
              </g>
              {/*  Step 4: D6 -> Push Button (Blue Signal)  */}
              <g className="diagram-net" data-step="4">
                <path className="d-wire" style={{ color: '#2563eb' }} d="M186 261 H428" />
                <g style={{ color: '#2563eb' }}>
                  <circle cx="288" cy="261" r="13" className="d-badge" />
                  <text x="288" y="266" className="d-num" textAnchor="middle">
                    4
                  </text>
                </g>
              </g>
              {/*  Step 5: D2 -> Buzzer (+) (Purple Signal - NOT Red!)  */}
              <g className="diagram-net" data-step="5">
                <path className="d-wire" style={{ color: '#7c3aed' }} d="M186 309 H436" />
                <g style={{ color: '#7c3aed' }}>
                  <circle cx="288" cy="309" r="13" className="d-badge" />
                  <text x="288" y="314" className="d-num" textAnchor="middle">
                    5
                  </text>
                </g>
              </g>
              {/*  Button D6 component  */}
              <rect x="428" y="245" width="56" height="32" rx="7" className="d-switch" />
              <circle cx="456" cy="261" r="10" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1.8" />
              <text x="542" y="257" className="d-small" textAnchor="middle" style={{ fontWeight: '700' }}>
                ปุ่มกดจริง (D6)
              </text>
              {/*  Buzzer D2 component  */}
              <circle cx="456" cy="309" r="19" fill="#1e293b" stroke="#475569" strokeWidth="2" />
              <circle cx="456" cy="309" r="6" fill="#94a3b8" />
              <text x="542" y="305" className="d-small" textAnchor="middle" style={{ fontWeight: '700' }}>
                Buzzer (D2)
              </text>
              {/*  Common GND Rail (Right side only -> 100% planar!)  */}
              <g className="diagram-net" data-step="6">
                <path
                  className="d-wire d-ground"
                  d="M186 351 H626 V109 H572 M496 159 H626 M476 211 H626 M484 261 H626 M476 309 H626"
                />
                <circle cx="626" cy="109" r="4.5" className="d-joint" />
                <circle cx="626" cy="159" r="4.5" className="d-joint" />
                <circle cx="626" cy="211" r="4.5" className="d-joint" />
                <circle cx="626" cy="261" r="4.5" className="d-joint" />
                <circle cx="626" cy="309" r="4.5" className="d-joint" />
              </g>
              {/*  DHT11 Module (Top Right)  */}
              <rect x="452" y="36" width="120" height="86" rx="10" className="d-module" />
              <rect x="508" y="46" width="54" height="60" rx="6" className="d-dht" />
              <text x="462" y="59" className="d-row" style={{ fill: '#005f66' }}>
                DATA
              </text>
              <text x="462" y="89" className="d-row" style={{ fill: '#dc2626' }}>
                VCC
              </text>
              <text x="462" y="114" className="d-row">
                GND
              </text>
              <text
                x="535"
                y="80"
                className="d-onmicro"
                textAnchor="middle"
                style={{ fontWeight: '700', fill: '#fff' }}
              >
                DHT11
              </text>
              {/*  LDR (vertical from 3V3 to A0) + 10k Resistor (horizontal from A0 to GND rail)  */}
              <circle cx="352" cy="124" r="18" className="d-ldr" />
              <path d="M343 118 l18 3.5 -14 3.5 14 3.5 -14 3.5" className="d-ldr-track" />
              <text x="378" y="129" className="d-row" style={{ fill: '#92400e' }}>
                LDR
              </text>
              <rect x="422" y="146" width="74" height="26" rx="6" className="d-resistor" />
              <text x="459" y="164" className="d-row" textAnchor="middle" style={{ fill: '#334155' }}>
                10 kΩ
              </text>
              {/*  LED + 220R (Row 3)  */}
              <rect x="292" y="199" width="76" height="24" rx="5" className="d-resistor" />
              <text x="330" y="216" className="d-row" textAnchor="middle">
                220 Ω
              </text>
              <circle cx="456" cy="211" r="19" className="d-led" />
              <text x="456" y="216" className="d-num" textAnchor="middle" style={{ fontSize: '12px' }}>
                LED
              </text>
              <text x="542" y="207" className="d-small" textAnchor="middle" style={{ fontWeight: '700' }}>
                LED หรี่ไฟ (PWM)
              </text>
            </svg>
            <div className="bp-wires">DHT11 (D5) · LDR (A0 รุ่นรับ 3.3V) · LED (D7) · ปุ่ม (D6) · Buzzer (D2)</div>
            <div className="bp-rule">ใช้ชุดเดิมสั่งไฟ (LAB 6) และอัปเดตผ่าน Wi-Fi (LAB 7)</div>
          </div>
          <div className="bp-card">
            <div className="bp-head">
              <h2>D · ปุ่มกดปิดไฟชั่วคราว (LAB 4B)</h2>
              <span className="time-tag">D2 / D6 INPUT_PULLUP</span>
            </div>
            <svg
              aria-label="ปุ่มกดบน Uno ต่อ D2 ผ่านปุ่มไป GND"
              className="wiring-art"
              role="img"
              viewBox="0 0 680 382"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>ปุ่มกดบน Uno</title>
              <desc>ใช้ขาคนละฝั่งหน้าสัมผัส ต่อ D2 และ GND</desc>
              <g>
                <rect className="d-uno" height="309" rx="16" width="176" x="24" y="44" />
                <rect className="d-usb" height="47" rx="6" width="34" x="14" y="166" />
                <text className="d-onboard" textAnchor="start" x="48" y="72">
                  Arduino
                </text>
                <text className="d-onmini" textAnchor="start" x="48" y="96">
                  Uno R3
                </text>
                <rect className="d-chip" height="54" rx="6" width="76" x="60" y="130" />
                <text className="d-onmicro" textAnchor="start" x="48" y="331">
                  มองหาชื่อตามสกรีน
                </text>
                <rect className="d-header" height="26" rx="4" width="50" x="149" y="143" />
                <text className="d-header" textAnchor="middle" x="173" y="162">
                  D2
                </text>
                <circle className="d-contact" cx="200" cy="156" r="5" />
                <rect className="d-header" height="26" rx="4" width="50" x="149" y="262" />
                <text className="d-header" textAnchor="middle" x="173" y="281">
                  GND
                </text>
                <circle className="d-contact" cx="200" cy="275" r="5" />
              </g>
              <g className="diagram-net" data-step="1">
                <path className="d-wire d-data" d="M200 156H439" />
                <g className="d-data">
                  <circle className="d-badge" cx="317" cy="156" r="12" />
                  <text className="d-num" textAnchor="middle" x="317" y="161">
                    1
                  </text>
                </g>
              </g>
              <g>
                <rect className="d-switch" height="34" rx="12" width="99" x="439" y="139" />
                <path className="d-contact-line" d="M449 156h18m44 0h17m-61 0 28 -10" />
                <circle cx="488" cy="156" r="15" fill="#ffb020" />
                <text className="d-part" textAnchor="middle" x="488" y="131">
                  Pushbutton
                </text>
              </g>
              <g className="diagram-net" data-step="2">
                <path className="d-wire d-ground" d="M538 156H588V275H200" />
                <g className="d-ground">
                  <circle className="d-badge" cx="317" cy="275" r="12" />
                  <text className="d-num" textAnchor="middle" x="317" y="280">
                    2
                  </text>
                </g>
              </g>
            </svg>
            <div className="bp-wires">
              ต่อ 2 เส้นเข้าขาสัญญาณ + GND (ย้ายไปขา <code>D6</code> บน ESP8266 ได้เลย)
            </div>
            <div className="bp-rule">Uno · กด D2 ค้างเพื่อดับไฟ ปล่อยเพื่อให้แสงควบคุมอีกครั้ง</div>
          </div>
        </div>
      </div>
    </>
  );
}
