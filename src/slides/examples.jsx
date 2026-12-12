export const meta = { act: 'ตัวอย่างเพิ่มเติม · อุปกรณ์รอบตัว', className: 'dark-slide cover-hero' };
export default function Examples() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          ตัวอย่างเพิ่มเติม · อุปกรณ์รอบตัว
        </span>
        <span className="time-tag">เปิดเมื่ออยากเทียบกับของจริง</span>
      </div>
      <h1 id="heading-examples">
        ของอัจฉริยะรอบตัวที่เราใช้ทุกวัน…
        <br />
        ทำงานได้ยังไง และเราจะทำเองได้ไหม?
      </h1>
      <div className="body">
        <div className="grid-2-wide" style={{ alignItems: 'stretch' }}>
          <div style={{ display: 'grid', gap: '0.58cqw', alignContent: 'center' }}>
            <p className="cover-lead" style={{ fontSize: '0.94em' }}>
              เลือกอุปกรณ์ที่อยากลอง แล้วหาว่ามันใช้หลักการเดียวกับโต๊ะอ่านหนังสือของเราตรงไหน
            </p>
            <div className="myth-list" id="myth-list">
              <button type="button" className="myth-btn active" data-myth="1">
                <span className="boss-qnum">01</span>
                <span className="myth-q">
                  <strong>ไฟถนนเปิดเองตอนเย็น · เครื่องเตือนห้องร้อน</strong>
                  <br />
                  <small style={{ color: '#94a3b8' }}>
                    อุปกรณ์รู้ได้ยังไงว่ามืดแล้วหรืออากาศร้อนเกินไป โดยไม่ต้องมีคนคอยเฝ้า?
                  </small>
                </span>
                <span className="boss-tag">LAB 1–3</span>
              </button>
              <button type="button" className="myth-btn" data-myth="2">
                <span className="boss-qnum">02</span>
                <span className="myth-q">
                  <strong>แอร์ห้องนอนที่ตั้งไว้ 25°C</strong>
                  <br />
                  <small style={{ color: '#94a3b8' }}>
                    ทำไมแอร์ไม่ตัด–ต่อรัว ๆ ทุกวินาทีเวลาอุณหภูมิแกว่งอยู่แถว 25°C?
                  </small>
                </span>
                <span className="boss-tag">LAB 4</span>
              </button>
              <button type="button" className="myth-btn" data-myth="3">
                <span className="boss-qnum">03</span>
                <span className="myth-q">
                  <strong>หลอดไฟ Smart Home ที่สั่งจากมือถือได้</strong>
                  <br />
                  <small style={{ color: '#94a3b8' }}>
                    ทำไมสั่งหรี่ไฟจากมือถือได้ แถมเดินไปกดสวิตช์จริงหน้าจอก็เปลี่ยนตาม?
                  </small>
                </span>
                <span className="boss-tag">LAB 5–6</span>
              </button>
              <button type="button" className="myth-btn" data-myth="4">
                <span className="boss-qnum">04</span>
                <span className="myth-q">
                  <strong>จอเช็กสภาพอากาศ / ค่า PM2.5 หลายจุด</strong>
                  <br />
                  <small style={{ color: '#94a3b8' }}>
                    กล่องวัดค่าหลาย ๆ จุด ส่งข้อมูลมารวมเก็บและโชว์บนจอเดียวพร้อมกันได้ยังไง?
                  </small>
                </span>
                <span className="boss-tag">ภาคเสริม</span>
              </button>
            </div>
          </div>
          {/*  Right Interactive Everyday-Tech Stage  */}
          <div className="lamp-stage myth-stage" id="myth-stage">
            <div className="myth-stage-head">
              <span id="myth-pill" style={{ font: '700 0.78em var(--mono)', color: '#fbbf24' }}>
                01 / 04 · ไฟถนน &#38; เซนเซอร์อัตโนมัติ
              </span>
              <span id="myth-status-chip" className="lamp-badge">
                ตอนกลางวัน · ไฟถนนปิด
              </span>
            </div>
            <div className="myth-canvas-wrap">
              {/*  Scene 1: Automatic Streetlight (Day <-> Evening)  */}
              <svg
                id="myth-svg-1"
                className="myth-svg"
                viewBox="0 0 460 230"
                role="img"
                aria-label="ไฟถนนเปิดอัตโนมัติเมื่อฟ้ามืดในตอนเย็น"
              >
                <defs>
                  <linearGradient id="stBeam" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fde047" stopOpacity=".62" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <rect
                  id="m1-sky"
                  x="6"
                  y="6"
                  width="448"
                  height="218"
                  rx="12"
                  fill="#1e3a5f"
                  stroke="#38bdf8"
                  strokeWidth="1.4"
                />
                {/*  Sun / Moon  */}
                <circle id="m1-celestial" cx="78" cy="60" r="24" fill="#fbbf24" />
                <text
                  id="m1-time-lbl"
                  x="78"
                  y="102"
                  fill="#fde68a"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  กลางวัน (สว่าง)
                </text>
                {/*  Road  */}
                <rect x="6" y="182" width="448" height="42" rx="0" fill="#1e293b" />
                <line
                  x1="26"
                  y1="203"
                  x2="434"
                  y2="203"
                  stroke="#64748b"
                  strokeWidth="3"
                  strokeDasharray="18 14"
                />
                {/*  Streetlight Cone  */}
                <polygon
                  id="m1-beam"
                  points="236,74 282,74 338,184 180,184"
                  fill="url(#stBeam)"
                  opacity="0"
                />
                {/*  Streetlight Pole  */}
                <path
                  d="M356 184 V56 C356 42 346 38 330 38 H258 V66"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="234" y="62" width="50" height="14" rx="5" fill="#475569" />
                <ellipse id="m1-bulb" cx="259" cy="76" rx="16" ry="5" fill="#334155" />
                {/*  Sensor readout badge  */}
                <rect
                  x="22"
                  y="124"
                  width="150"
                  height="44"
                  rx="9"
                  fill="#07111f"
                  stroke="#00878f"
                  strokeWidth="1.8"
                />
                <text
                  id="m1-adc"
                  x="97"
                  y="143"
                  fill="#7dd3fc"
                  fontFamily="var(--mono)"
                  fontSize="12.5"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  ตัวรับแสง: 820
                </text>
                <text id="m1-action" x="97" y="160" fill="#94a3b8" fontSize="11.5" textAnchor="middle">
                  สว่างพอ → ปิดไฟประหยัด
                </text>
              </svg>
              {/*  Scene 2: Bedroom Air Conditioner (25°C Stable vs Rapid On/Off)  */}
              <svg
                id="myth-svg-2"
                className="myth-svg"
                viewBox="0 0 460 230"
                style={{ display: 'none' }}
                role="img"
                aria-label="แอร์ห้องนอนตั้ง 25 องศา เปรียบเทียบแบบตัดต่อรัวกับแบบนิ่ง 2 เกณฑ์"
              >
                <rect x="6" y="6" width="448" height="218" rx="12" fill="#0d1d34" stroke="#1e3a5f" />
                {/*  Wall AC Unit  */}
                <rect
                  x="112"
                  y="22"
                  width="236"
                  height="62"
                  rx="11"
                  fill="#e2e8f0"
                  stroke="#94a3b8"
                  strokeWidth="2"
                />
                <rect x="132" y="62" width="196" height="12" rx="4" fill="#334155" />
                <rect x="288" y="32" width="44" height="22" rx="5" fill="#0f172a" />
                <text
                  x="310"
                  y="47"
                  fill="#38bdf8"
                  fontFamily="var(--mono)"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  25°C
                </text>
                <circle id="m2-led" cx="144" cy="42" r="6" fill="#10b981" />
                <text id="m2-ac-lbl" x="158" y="47" fill="#0f172a" fontSize="12.5" fontWeight="700">
                  แอร์ทำงานอยู่
                </text>
                {/*  Cold air waves  */}
                <g id="m2-wind" stroke="#38bdf8" strokeWidth="2.6" fill="none" strokeLinecap="round">
                  <path d="M168 86 Q162 100 172 110" />
                  <path d="M230 86 Q224 100 234 110" />
                  <path d="M292 86 Q286 100 296 110" />
                </g>
                {/*  Comparison box  */}
                <rect x="28" y="122" width="404" height="86" rx="10" fill="#07111f" stroke="#223c5e" />
                <text
                  id="m2-mode-title"
                  x="230"
                  y="148"
                  fill="#fca5a5"
                  fontSize="14"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  ถ้าใช้เกณฑ์เดียวเป๊ะ (25.0°C): 24.9°C ตัด · 25.1°C เปิดรัว!
                </text>
                <text id="m2-mode-sub" x="230" y="172" fill="#cbd5e1" fontSize="12.5" textAnchor="middle">
                  คอมเพรสเซอร์กระชากติด–ดับทุกวินาที → ทั้งน่ารำคาญและพังไว
                </text>
                <text
                  id="m2-mode-hint"
                  x="230"
                  y="196"
                  fill="#fbbf24"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  ลองกดปุ่มด้านล่าง เพื่อดูวิธีแก้แบบแอร์บ้านจริง (2 เกณฑ์) →
                </text>
              </svg>
              {/*  Scene 3: Smart Home Ceiling Light <-> Wall Switch <-> Phone  */}
              <svg
                id="myth-svg-3"
                className="myth-svg"
                viewBox="0 0 460 230"
                style={{ display: 'none' }}
                role="img"
                aria-label="หลอดไฟ Smart Home ที่กดได้ทั้งสวิตช์ผนังและมือถือโดยสถานะซิงก์ตรงกัน"
              >
                <rect x="6" y="6" width="448" height="218" rx="12" fill="#0d1d34" stroke="#1e3a5f" />
                {/*  Ceiling light at top center  */}
                <line x1="230" y1="6" x2="230" y2="30" stroke="#94a3b8" strokeWidth="4" />
                <circle id="m3-halo" cx="230" cy="48" r="34" fill="#fbbf24" opacity="0" />
                <circle
                  id="m3-led"
                  cx="230"
                  cy="48"
                  r="20"
                  fill="#334155"
                  stroke="#64748b"
                  strokeWidth="2.5"
                />
                <text
                  id="m3-light-lbl"
                  x="230"
                  y="86"
                  fill="#94a3b8"
                  fontSize="12.5"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  ไฟห้อง: ปิดอยู่
                </text>
                {/*  Left: Wall Switch  */}
                <rect
                  x="30"
                  y="108"
                  width="136"
                  height="94"
                  rx="11"
                  fill="#12263f"
                  stroke="#00878f"
                  strokeWidth="2"
                />
                <text x="98" y="132" fill="#fff" fontSize="13.5" fontWeight="700" textAnchor="middle">
                  สวิตช์จริงบนโต๊ะ
                </text>
                <rect
                  id="m3-sw"
                  x="68"
                  y="146"
                  width="60"
                  height="36"
                  rx="7"
                  fill="#1e293b"
                  stroke="#38bdf8"
                  strokeWidth="1.8"
                />
                <text
                  id="m3-sw-txt"
                  x="98"
                  y="169"
                  fill="#7dd3fc"
                  fontFamily="var(--mono)"
                  fontSize="12.5"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  OFF
                </text>
                {/*  2-way Sync Arrows  */}
                <path d="M174 142 H282" className="flow-wire" markerEnd="url(#arr-teal)" />
                <path d="M286 168 H178" className="flow-wire amber" markerEnd="url(#arr-amber)" />
                <text x="230" y="132" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
                  ซิงก์ 2 ทาง
                </text>
                <text x="230" y="186" fill="#fbbf24" fontSize="11.5" fontWeight="700" textAnchor="middle">
                  ผ่าน Wi-Fi
                </text>
                {/*  Right: Phone  */}
                <rect
                  x="294"
                  y="102"
                  width="136"
                  height="104"
                  rx="14"
                  fill="#07111f"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
                <text x="362" y="128" fill="#fde68a" fontSize="13.5" fontWeight="700" textAnchor="middle">
                  หน้าจอมือถือ
                </text>
                <rect
                  id="m3-pbtn"
                  x="314"
                  y="142"
                  width="96"
                  height="30"
                  rx="7"
                  fill="#1e293b"
                  stroke="#475569"
                />
                <text
                  id="m3-ptxt"
                  x="362"
                  y="162"
                  fill="#e2e8f0"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  ไฟ: ปิดอยู่
                </text>
                <text x="362" y="192" fill="#94a3b8" fontSize="11" textAnchor="middle">
                  หรี่ไฟ + ดูกราฟได้
                </text>
              </svg>
              {/*  Scene 4: Multi-Point Environment Monitor (Like PM2.5 / Weather Dashboard)  */}
              <svg
                id="myth-svg-4"
                className="myth-svg"
                viewBox="0 0 460 230"
                style={{ display: 'none' }}
                role="img"
                aria-label="จอรวมข้อมูลสภาพอากาศจากหลายจุดพร้อมกันคล้ายแอปดูฝุ่นและอุณหภูมิ"
              >
                <rect x="6" y="6" width="448" height="218" rx="12" fill="#0d1d34" stroke="#1e3a5f" />
                <text x="230" y="34" fill="#6ee7b7" fontSize="13.5" fontWeight="700" textAnchor="middle">
                  รวมค่าจากหลายจุดขึ้นหน้าจอเดียว (เหมือนแอปเช็กอากาศ/PM2.5)
                </text>
                <g id="m4-c1">
                  <rect
                    x="28"
                    y="54"
                    width="96"
                    height="86"
                    rx="9"
                    fill="#12263f"
                    stroke="#223c5e"
                    strokeWidth="2"
                  />
                  <text x="76" y="76" fill="#7dd3fc" fontSize="12" fontWeight="700" textAnchor="middle">
                    มุมหน้าต่าง
                  </text>
                  <text
                    id="m4-t1"
                    x="76"
                    y="106"
                    fill="#fff"
                    fontFamily="var(--mono)"
                    fontSize="17"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    30.2°C
                  </text>
                  <text x="76" y="128" fill="#fbbf24" fontSize="11" textAnchor="middle">
                    แสง 82%
                  </text>
                </g>
                <g id="m4-c2">
                  <rect
                    x="132"
                    y="54"
                    width="96"
                    height="86"
                    rx="9"
                    fill="#12263f"
                    stroke="#223c5e"
                    strokeWidth="2"
                  />
                  <text x="180" y="76" fill="#7dd3fc" fontSize="12" fontWeight="700" textAnchor="middle">
                    ใต้แอร์
                  </text>
                  <text
                    id="m4-t2"
                    x="180"
                    y="106"
                    fill="#fff"
                    fontFamily="var(--mono)"
                    fontSize="17"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    25.8°C
                  </text>
                  <text x="180" y="128" fill="#fbbf24" fontSize="11" textAnchor="middle">
                    แสง 54%
                  </text>
                </g>
                <g id="m4-c3">
                  <rect
                    x="236"
                    y="54"
                    width="96"
                    height="86"
                    rx="9"
                    fill="#12263f"
                    stroke="#223c5e"
                    strokeWidth="2"
                  />
                  <text x="284" y="76" fill="#7dd3fc" fontSize="12" fontWeight="700" textAnchor="middle">
                    กลางห้อง
                  </text>
                  <text
                    id="m4-t3"
                    x="284"
                    y="106"
                    fill="#fff"
                    fontFamily="var(--mono)"
                    fontSize="17"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    27.9°C
                  </text>
                  <text x="284" y="128" fill="#fbbf24" fontSize="11" textAnchor="middle">
                    แสง 65%
                  </text>
                </g>
                <g id="m4-c4">
                  <rect
                    x="340"
                    y="54"
                    width="96"
                    height="86"
                    rx="9"
                    fill="#12263f"
                    stroke="#223c5e"
                    strokeWidth="2"
                  />
                  <text x="388" y="76" fill="#7dd3fc" fontSize="12" fontWeight="700" textAnchor="middle">
                    หลังห้อง
                  </text>
                  <text
                    id="m4-t4"
                    x="388"
                    y="106"
                    fill="#fff"
                    fontFamily="var(--mono)"
                    fontSize="17"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    29.1°C
                  </text>
                  <text x="388" y="128" fill="#fbbf24" fontSize="11" textAnchor="middle">
                    แสง 38%
                  </text>
                </g>
                <rect x="28" y="158" width="408" height="44" rx="9" fill="#07111f" stroke="#1e3a5f" />
                <text
                  id="m4-log"
                  x="232"
                  y="185"
                  fill="#94a3b8"
                  fontSize="12.5"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  กดปุ่มด้านล่างเพื่อดูข้อมูลจาก 4 จุดไหลมารวมบนจอเดียว!
                </text>
              </svg>
            </div>
            <div className="lamp-hud">
              <span id="myth-teaser" style={{ color: '#cbd5e1', fontSize: '0.94em' }}>
                เดี๋ยวเราจะสร้างระบบรับรู้แสง–อากาศแบบนี้เองใน LAB 1–3!
              </span>
              <button type="button" className="btn btn-amber" id="myth-action-btn" style={{ flex: 'none' }}>
                ลองเปลี่ยนเป็นตอนเย็น
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
