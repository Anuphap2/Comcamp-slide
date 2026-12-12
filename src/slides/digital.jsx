export const meta = { act: 'บทที่ 1 · เฉลยปริศนาปุ่มกด' };
export default function Digital() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 1 · เฉลยปริศนาปุ่มกด
        </span>
        <span className="time-tag">3 นาที</span>
      </div>
      <h1 id="heading-digital">ทำไมกดปุ่มแล้วบอร์ดอ่านได้ LOW? (INPUT_PULLUP)</h1>
      <div className="body">
        <div className="grid-2-wide">
          <div className="diagram-box" id="pullup-sim">
            <svg
              viewBox="0 0 540 285"
              role="img"
              aria-label="ภาพเปรียบเทียบ INPUT_PULLUP: ปล่อยปุ่มถูกดึงขึ้น 5V อ่าน HIGH พอกดปุ่มถูกดึงลง GND อ่าน LOW"
            >
              <rect
                x="6"
                y="6"
                width="528"
                height="273"
                rx="14"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth="1.5"
              />
              {/*  Inside chip zone  */}
              <rect
                x="20"
                y="20"
                width="286"
                height="136"
                rx="12"
                fill="#eff6ff"
                stroke="#93c5fd"
                strokeWidth="1.8"
                strokeDasharray="6 4"
              />
              <text x="32" y="40" fill="#1d4ed8" fontSize="11.8" fontWeight="700">
                ข้างในชิป Arduino (เปิดเองเมื่อใช้ INPUT_PULLUP)
              </text>
              {/*  5V ceiling  */}
              <rect x="94" y="50" width="112" height="30" rx="7" fill="#dc2626" />
              <text
                x="150"
                y="70"
                fill="#fff"
                fontFamily="var(--mono)"
                fontSize="14"
                fontWeight="700"
                textAnchor="middle"
              >
                5V (HIGH)
              </text>
              {/*  Pull-up resistor drawn like a spring/rubber band  */}
              <path
                d="M150 80 V90 L139 95 L161 103 L139 111 L161 119 L150 124 V142"
                fill="none"
                stroke="#b45309"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <text x="174" y="106" fill="#92400e" fontSize="12.5" fontWeight="700">
                ตัวต้านทานดึงขึ้น
              </text>
              <text x="174" y="122" fill="#64748b" fontSize="11.5">
                (เหมือนยางยืดดึงขึ้น 5V)
              </text>
              {/*  Node D2 wire  */}
              <line x1="150" y1="142" x2="316" y2="142" stroke="#cbd5e1" strokeWidth="5" />
              <path
                id="pu-flow-high"
                d="M150 80 V142 H308"
                className="flow-wire"
                style={{ stroke: '#dc2626' }}
                markerEnd="url(#arr-red)"
              />
              <path
                id="pu-flow-low"
                d="M316 142 H150 V236"
                className="flow-wire"
                style={{ stroke: '#00878f', display: 'none' }}
                markerEnd="url(#arr-teal)"
              />
              <circle cx="150" cy="142" r="7" fill="#0f172a" />
              {/*  D2 Reading Box  */}
              <rect
                id="pu-d2-box"
                x="316"
                y="102"
                width="198"
                height="80"
                rx="12"
                fill="#0f172a"
                stroke="#dc2626"
                strokeWidth="3"
              />
              <text x="415" y="126" fill="#94a3b8" fontSize="12" fontWeight="600" textAnchor="middle">
                ค่าที่บอร์ดอ่านได้จากขา D2
              </text>
              <text
                id="pu-d2-text"
                x="415"
                y="154"
                fill="#fca5a5"
                fontFamily="var(--mono)"
                fontSize="22"
                fontWeight="700"
                textAnchor="middle"
              >
                HIGH (5V)
              </text>
              <text id="pu-d2-sub" x="415" y="173" fill="#cbd5e1" fontSize="12" textAnchor="middle">
                = ยังไม่ได้กดปุ่ม
              </text>
              {/*  Outside button (user pushes down to GND)  */}
              <line x1="150" y1="142" x2="150" y2="178" stroke="#334155" strokeWidth="4" />
              <circle cx="150" cy="178" r="5" fill="#0f172a" />
              <circle cx="150" cy="216" r="5" fill="#0f172a" />
              {/*  Push button plunger visual  */}
              <line
                id="pu-switch-arm"
                x1="150"
                y1="178"
                x2="122"
                y2="208"
                stroke="#0f172a"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <rect
                id="pu-btn-cap"
                x="62"
                y="182"
                width="52"
                height="28"
                rx="7"
                fill="#fff7ed"
                stroke="#ea580c"
                strokeWidth="2"
              />
              <text
                id="pu-sw-label"
                x="88"
                y="200"
                fill="#9a3412"
                fontSize="12"
                fontWeight="700"
                textAnchor="middle"
              >
                ปล่อย
              </text>
              <line x1="150" y1="216" x2="150" y2="236" stroke="#334155" strokeWidth="4" />
              {/*  GND floor  */}
              <rect x="76" y="236" width="148" height="30" rx="7" fill="#334155" />
              <text
                x="150"
                y="256"
                fill="#fff"
                fontFamily="var(--mono)"
                fontSize="13.5"
                fontWeight="700"
                textAnchor="middle"
              >
                GND (0V · LOW)
              </text>
              {/*  Code hint right bottom  */}
              <rect
                x="316"
                y="204"
                width="198"
                height="58"
                rx="10"
                fill="#ffffff"
                stroke="#cbd5e1"
                strokeWidth="1.5"
              />
              <text x="415" y="226" fill="#475569" fontSize="12" fontWeight="700" textAnchor="middle">
                ดังนั้นในโค้ดจึงเช็กว่า:
              </text>
              <text
                x="415"
                y="248"
                fill="#005f66"
                fontFamily="var(--mono)"
                fontSize="12.5"
                fontWeight="700"
                textAnchor="middle"
              >
                digitalRead(2) == LOW
              </text>
            </svg>
          </div>
          <div style={{ display: 'grid', gap: '0.78cqw' }}>
            <div className="card">
              <h2 id="pu-state-title" style={{ color: 'var(--danger)' }}>
                ตอนนี้: ปล่อยปุ่ม → อ่านได้ HIGH
              </h2>
              <p id="pu-state-desc" style={{ fontSize: '0.87em', color: 'var(--ink-soft)' }}>
                ข้างในชิปมีตัวต้านทานเหมือน
                <strong>
                  ยางยืดคอยดึงขา <code>D2</code> ขึ้นไปแตะ <code>5V</code>
                </strong>{' '}
                ไว้ตลอด ค่าเลยนิ่งที่
                <code>HIGH</code> ไม่เด้งมั่ว
              </p>
            </div>
            <button
              type="button"
              className="btn btn-amber"
              id="pu-toggle-btn"
              style={{ padding: '0.68em 1em', fontSize: '0.92em' }}
            >
              ลองกดปุ่มลง (ดึงขา D2 ลง GND)
            </button>
            <div className="callout">
              <div>
                <strong>ทำไมต้องใช้แบบนี้?</strong> ต่อปุ่มง่ายมากใช้แค่ <strong>2 สาย</strong> (<code>D2</code> กับ
                <code>GND</code>) ไม่ต้องต่อตัวต้านทานข้างนอกเพิ่มเลย!
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
