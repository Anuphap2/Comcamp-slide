export const meta = { act: 'LAB 1 · วันที่ 1 เช้า · Tinkercad', codeFile: 'Lab01_Desk_Light.ino' };
export default function Lab1({ mission, lesson }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          LAB 1 · วันที่ 1 เช้า · Tinkercad
        </span>
        {mission}
        <span className="time-tag">{lesson?.smart ? '10.10–10.55' : '45 นาที'}</span>
      </div>
      <h1 id="heading-lab1">
        {lesson?.smart ? 'LAB 1 · กดปุ่มให้ไฟโต๊ะติดพร้อมเสียงตอบรับ' : 'LAB 1 · ต่อปุ่มให้พร้อม ก่อนเปลี่ยนเป็นเกมจับเวลา'}
      </h1>
      <div className="body">
        <div className="wire-layout" data-wire-slide="">
          <figure className="wire-frame">
            <svg
              className="wiring-art"
              viewBox="0 0 680 390"
              role="img"
              aria-label="วงจร LAB 1 บน Arduino Uno R3 ต่อผ่าน Breadboard และรางลบ GND ร่วมกัน"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/*  Arduino Uno R3  */}
              <g>
                <rect x="20" y="28" width="166" height="334" rx="16" className="d-uno" />
                <rect x="10" y="156" width="32" height="48" rx="6" className="d-usb" />
                <text x="42" y="58" className="d-onboard">
                  Arduino
                </text>
                <text x="42" y="80" className="d-onmini">
                  Uno R3
                </text>
                <rect x="46" y="114" width="66" height="46" rx="6" className="d-chip" />
                <text x="40" y="346" className="d-onmicro">
                  Uno ใน Tinkercad
                </text>
                {/*  Pins  */}
                <rect x="134" y="76" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="93" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D8
                </text>
                <circle cx="186" cy="88" r="5" className="d-contact" />
                <rect x="134" y="160" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="177" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D2
                </text>
                <circle cx="186" cy="172" r="5" className="d-contact" />
                <rect x="134" y="242" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="259" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  D11
                </text>
                <circle cx="186" cy="254" r="5" className="d-contact" />
                <rect x="134" y="312" width="52" height="24" rx="4" className="d-header" />
                <text x="160" y="329" className="d-header" textAnchor="middle" style={{ fontSize: '14px' }}>
                  GND
                </text>
                <circle cx="186" cy="324" r="5" className="d-contact" />
              </g>
              {/*  Breadboard Card Backdrop with explicit GND (-) rail on right  */}
              <g>
                <rect x="276" y="24" width="382" height="342" rx="14" className="d-bread" />
                <text x="294" y="48" className="d-small" style={{ fontWeight: '700', fill: '#0f172a' }}>
                  Breadboard (แผงเสียบสาย)
                </text>
                {/*  Row highlight strips for the 3 components  */}
                <rect x="292" y="76" width="276" height="24" rx="5" fill="#e2e8f0" opacity=".65" />
                <rect x="292" y="160" width="276" height="24" rx="5" fill="#e2e8f0" opacity=".65" />
                <rect x="292" y="242" width="276" height="24" rx="5" fill="#e2e8f0" opacity=".65" />
                {/*  Vertical GND (-) Blue Rail on Right  */}
                <rect
                  x="596"
                  y="54"
                  width="42"
                  height="292"
                  rx="8"
                  fill="#e0f2fe"
                  stroke="#0284c7"
                  strokeWidth="1.8"
                />
                <line
                  x1="617"
                  y1="68"
                  x2="617"
                  y2="334"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <text x="617" y="46" fill="#0369a1" fontSize="12" fontWeight="700" textAnchor="middle">
                  รางลบ (−)
                </text>
                <text x="617" y="360" fill="#0369a1" fontSize="11" fontWeight="700" textAnchor="middle">
                  ถึงกันทั้งแถว
                </text>
              </g>
              {/*  Step 1: D8 -> 220R -> LED (+) (Teal Signal)  */}
              <g className="diagram-net" data-step="1">
                <path className="d-wire d-data" d="M186 88 H312 M398 88 H478" />
                <g className="d-data">
                  <circle cx="244" cy="88" r="13" className="d-badge" />
                  <text x="244" y="93" className="d-num" textAnchor="middle">
                    1
                  </text>
                </g>
              </g>
              {/*  Step 2: D2 -> Push Button (Blue Signal)  */}
              <g className="diagram-net" data-step="2">
                <path className="d-wire" style={{ color: '#2563eb' }} d="M186 172 H468" />
                <g style={{ color: '#2563eb' }}>
                  <circle cx="244" cy="172" r="13" className="d-badge" />
                  <text x="244" y="177" className="d-num" textAnchor="middle">
                    2
                  </text>
                </g>
              </g>
              {/*  Step 3: D11 -> Piezo (+) (Purple Signal - NOT Red!)  */}
              <g className="diagram-net" data-step="3">
                <path className="d-wire" style={{ color: '#7c3aed' }} d="M186 254 H470" />
                <g style={{ color: '#7c3aed' }}>
                  <circle cx="244" cy="254" r="13" className="d-badge" />
                  <text x="244" y="259" className="d-num" textAnchor="middle">
                    3
                  </text>
                </g>
              </g>
              {/*  Step 4: All (-) legs -> Blue GND rail -> Uno GND  */}
              <g className="diagram-net" data-step="4">
                <path
                  className="d-wire d-ground"
                  d="M528 88 H617 M536 172 H617 M534 254 H617 M617 88 V324 H186"
                />
                <circle cx="617" cy="88" r="5" className="d-joint" />
                <circle cx="617" cy="172" r="5" className="d-joint" />
                <circle cx="617" cy="254" r="5" className="d-joint" />
                <g className="d-ground">
                  <circle cx="386" cy="324" r="13" className="d-badge" />
                  <text x="386" y="329" className="d-num" textAnchor="middle">
                    4
                  </text>
                </g>
              </g>
              {/*  Component 1: Resistor 220 Ohm (with color bands) + Realistic LED  */}
              <rect x="312" y="74" width="86" height="28" rx="7" className="d-resistor" />
              <rect x="325" y="75" width="6" height="26" fill="#dc2626" />
              <rect x="337" y="75" width="6" height="26" fill="#dc2626" />
              <rect x="349" y="75" width="6" height="26" fill="#78350f" />
              <rect x="376" y="75" width="5" height="26" fill="#ca8a04" />
              <text
                x="355"
                y="120"
                className="d-small"
                textAnchor="middle"
                style={{ fontWeight: '700', fill: '#92400e' }}
              >
                R 220 Ω
              </text>
              {/*  LED dome  */}
              <circle cx="504" cy="88" r="23" className="d-led" />
              <text x="504" y="93" className="d-num" textAnchor="middle" style={{ fontSize: '13px' }}>
                LED
              </text>
              <text x="468" y="66" fill="#dc2626" fontSize="12" fontWeight="700" textAnchor="middle">
                ขายาว (+)
              </text>
              <text x="546" y="66" fill="#334155" fontSize="12" fontWeight="700" textAnchor="middle">
                ขาสั้น (−)
              </text>
              {/*  Component 2: Tactile Button  */}
              <rect x="468" y="148" width="68" height="48" rx="9" className="d-switch" />
              <circle cx="502" cy="172" r="15" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
              <text x="502" y="212" className="d-small" textAnchor="middle" style={{ fontWeight: '700' }}>
                ปุ่มกด (เสียบคร่อมร่องกลาง)
              </text>
              {/*  Component 3: Piezo with explicit + / -  */}
              <circle cx="502" cy="254" r="26" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
              <circle cx="502" cy="254" r="8" fill="#94a3b8" />
              <text x="470" y="232" fill="#7c3aed" fontSize="13" fontWeight="700" textAnchor="middle">
                (+)
              </text>
              <text x="536" y="232" fill="#334155" fontSize="13" fontWeight="700" textAnchor="middle">
                (−)
              </text>
              <text x="502" y="296" className="d-small" textAnchor="middle" style={{ fontWeight: '700' }}>
                ลำโพง Piezo
              </text>
            </svg>
            <figcaption>ลากสายใน Tinkercad ตามเลข 1 → 4 · เอาเมาส์ชี้หรือคลิกข้อด้านขวาเพื่อเน้นทีละเส้น</figcaption>
          </figure>
          <div style={{ display: 'grid', gap: '0.6cqw' }}>
            <h2 style={{ margin: '0', color: 'var(--teal-dark)' }}>กด Stop Simulation ก่อนแก้สาย</h2>
            <ul className="wire-list">
              <li className="wire-item wire-data" data-step="1" tabIndex="0">
                <span className="wire-badge">1</span>
                <div className="wire-text">
                  <strong>D8 → R 220 Ω → ขายาว LED (+)</strong>
                  <small>เลือก Resistor ตั้งค่า 220 Ω แล้วต่อเข้าขา + ของ LED</small>
                </div>
              </li>
              <li className="wire-item" data-step="2" tabIndex="0">
                <span className="wire-badge" style={{ background: '#2563eb' }}>
                  2
                </span>
                <div className="wire-text">
                  <strong>D2 → ปุ่มกด 4 ขา</strong>
                  <small>เสียบปุ่มคร่อมร่องกลาง Breadboard อีกฝั่งต่อลงรางลบ</small>
                </div>
              </li>
              <li className="wire-item" data-step="3" tabIndex="0">
                <span className="wire-badge" style={{ background: '#7c3aed' }}>
                  3
                </span>
                <div className="wire-text">
                  <strong>D11 → ลำโพง Piezo (+)</strong>
                  <small>ดูเครื่องหมาย (+) บนฝาลำโพงให้ตรงสายจาก D11</small>
                </div>
              </li>
              <li className="wire-item wire-ground" data-step="4" tabIndex="0">
                <span className="wire-badge">4</span>
                <div className="wire-text">
                  <strong>ขาลบ (−) ทุกชิ้น → รางลบ (−) → GND</strong>
                  <small>รวมขาสั้น LED, ขาปุ่ม, ขาลบ Piezo ลงรางสีน้ำเงินแล้วลากเข้า GND</small>
                </div>
              </li>
            </ul>
            <div className="callout pass">
              <div>
                <strong>Code → Text</strong> วางโค้ด กด Start Simulation ลองกดปุ่มค้างแล้วปล่อย เทียบไฟกับ D2 ใน
                Serial Monitor
              </div>
            </div>
            <div className="wire-actions">
              <button type="button" className="code-trigger" data-open-code="Lab01_Desk_Light.ino">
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
                <span>เปิดดูโค้ดเต็ม Lab01_Desk_Light.ino</span>
                <kbd>C</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
