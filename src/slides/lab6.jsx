export const meta = {
  act: 'LAB 6 · วันที่ 2 สาย · NodeMCU ESP8266',
  codeFile: 'Lab06_ESP8266_Digital_Twin.ino',
};
export default function Lab6({ mission }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          LAB 6 · วันที่ 2 สาย · NodeMCU ESP8266
        </span>
        {mission}
        <span className="time-tag">10.00–10.55</span>
      </div>
      <h1 id="heading-lab6">LAB 6 · คุมเวทีสองคน ไฟกับเสียงต้องตรงคิว</h1>
      <div className="body">
        <div className="wire-layout" data-wire-slide="">
          <figure className="wire-frame">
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
            <figcaption>เพิ่มขั้น 4–5 · ตั้ง AP_SSID ตามทีม แล้ว Upload v1 ผ่าน USB เก็บไฟล์ไว้ทำ OTA</figcaption>
          </figure>
          <div style={{ display: 'grid', gap: '0.55cqw' }}>
            <ul className="wire-list">
              <li className="wire-item wire-power" data-step="1" tabIndex="0">
                <span className="wire-badge">1</span>
                <div className="wire-text">
                  <strong>DHT11 → 3V3, D5, GND</strong>
                  <small>คงสายเดิมจาก LAB 5</small>
                </div>
              </li>
              <li className="wire-item wire-data" data-step="2" tabIndex="0">
                <span className="wire-badge">2</span>
                <div className="wire-text">
                  <strong>LDR + R 10 kΩ → 3V3, A0, GND</strong>
                  <small>คงสายเดิมจาก LAB 5</small>
                </div>
              </li>
              <li className="wire-item wire-data" data-step="3" tabIndex="0">
                <span className="wire-badge">3</span>
                <div className="wire-text">
                  <strong>D7 → R 220 Ω → LED → รางลบ</strong>
                  <small>คงสายเดิม · รองรับหรี่ไฟจากมือถือ</small>
                </div>
              </li>
              <li className="wire-item" data-step="4" tabIndex="0">
                <span className="wire-badge" style={{ background: '#2563eb' }}>
                  4
                </span>
                <div className="wire-text">
                  <strong>[เพิ่มใหม่] D6 → ปุ่มกดจริง → รางลบ</strong>
                  <small>กดปุ่มบนบอร์ดแล้วสถานะซิงก์ขึ้นมือถือทันที</small>
                </div>
              </li>
              <li className="wire-item" data-step="5" tabIndex="0">
                <span className="wire-badge" style={{ background: '#7c3aed' }}>
                  5
                </span>
                <div className="wire-text">
                  <strong>[เพิ่มใหม่] D2 → Buzzer (+) · (−) → รางลบ</strong>
                  <small>กดเรียกลำโพงจากมือถือได้</small>
                </div>
              </li>
            </ul>
            <div className="callout pass">
              <div>
                <strong>คิวเวที</strong> คนคุมบอร์ดใช้ D6 ให้ไฟติด → คนถือมือถือหรี่เหลือ 30% แล้วส่งเสียงหนึ่งครั้ง →
                คนคุมบอร์ดกดดับ
              </div>
            </div>
            <div className="wire-actions">
              <button type="button" className="code-trigger" data-open-code="Lab06_ESP8266_Digital_Twin.ino">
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
                <span>เปิดดูโค้ดเต็ม Lab06_ESP8266_Digital_Twin.ino</span>
                <kbd>C</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
