export const meta = { act: 'LAB 3 · วันที่ 1 บ่าย · Arduino Uno', codeFile: 'Lab03_Smart_Room_Alert.ino' };
export default function Lab3({ mission }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          LAB 3 · วันที่ 1 บ่าย · Arduino Uno
        </span>
        {mission}
        <span className="time-tag">40 นาที</span>
      </div>
      <h1 id="heading-lab3">LAB 3 · สร้างเครื่องเตือน แล้วให้เพื่อนสืบหาเกณฑ์ลับ</h1>
      <div className="body">
        <div className="wire-layout" data-wire-slide="">
          <figure className="wire-frame">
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
            <figcaption>อ่านป้ายชื่อขา VCC / DATA / GND บนแผ่นสีเล็กของ DHT11 ก่อนเสียบทุกครั้ง!</figcaption>
          </figure>
          <div style={{ display: 'grid', gap: '0.58cqw' }}>
            <ul className="wire-list">
              <li className="wire-item wire-data" data-step="1" tabIndex="0">
                <span className="wire-badge">1</span>
                <div className="wire-text">
                  <strong>DHT11 → 5V (แดง), D4 (เขียวอมฟ้า), GND</strong>
                  <small>เช็กตัวหนังสือเล็ก ๆ บนแผ่น DHT11 ห้ามเสียบสลับขั้ว +/− เด็ดขาด</small>
                </div>
              </li>
              <li className="wire-item" data-step="2" tabIndex="0">
                <span className="wire-badge" style={{ background: '#059669' }}>
                  2
                </span>
                <div className="wire-text">
                  <strong>D8 → LED เขียว (ปกติ) · D9 → LED แดง (ร้อน!)</strong>
                  <small>คั่น R 220 Ω (แดง-แดง-น้ำตาล) หน้าขายาวของทั้ง 2 หลอด</small>
                </div>
              </li>
              <li className="wire-item" data-step="3" tabIndex="0">
                <span className="wire-badge" style={{ background: '#7c3aed' }}>
                  3
                </span>
                <div className="wire-text">
                  <strong>D11 → ลำโพง Buzzer (+)</strong>
                  <small>ส่งเสียงปี๊บเตือนตอนอุณหภูมิเกินเกณฑ์</small>
                </div>
              </li>
              <li className="wire-item wire-ground" data-step="4" tabIndex="0">
                <span className="wire-badge">4</span>
                <div className="wire-text">
                  <strong>ขาลบ (−) ทุกชิ้น → รางลบ (−) → GND</strong>
                  <small>รวมขา GND ของ DHT11, LED 2 ดวง และ Buzzer ลงรางสีน้ำเงิน</small>
                </div>
              </li>
            </ul>
            <div className="callout pass">
              <div>
                <strong>เตรียมคดี</strong> เปิด Serial <code>9600</code> อ่านอุณหภูมิจริง คนคุมโค้ดเก็บค่าเกณฑ์ไว้เป็นความลับ
              </div>
            </div>
            <div className="wire-actions">
              <button type="button" className="code-trigger" data-open-code="Lab03_Smart_Room_Alert.ino">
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
                <span>เปิดดูโค้ดเต็ม Lab03_Smart_Room_Alert.ino</span>
                <kbd>C</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
