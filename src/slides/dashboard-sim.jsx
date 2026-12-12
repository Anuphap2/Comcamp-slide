export const meta = { act: 'บทที่ 6 · ซิงก์บอร์ด ↔ มือถือ 2 ทาง' };
export default function DashboardSim() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 6 · ซิงก์บอร์ด ↔ มือถือ 2 ทาง
        </span>
        <span className="time-tag">4 นาที</span>
      </div>
      <h1 id="heading-dashboard-sim">ลองเล่นก่อนต่อจริง: กดปุ่ม D6 บนบอร์ด ↔ สั่งหรี่ไฟจากมือถือ!</h1>
      <div className="body">
        <div className="grid-2-wide" style={{ alignItems: 'stretch' }}>
          <div style={{ display: 'grid', gap: '0.6cqw', alignContent: 'center' }}>
            <div
              className="diagram-box"
              style={{ background: '#0b192c', borderColor: '#223c5e', color: '#f1f5f9' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.4cqw',
                }}
              >
                <span style={{ font: '700 0.76em var(--mono)', color: '#7dd3fc' }}>
                  บอร์ดบนโต๊ะ (ลองคลิกปุ่ม D6 หรือบังแสง!)
                </span>
                <span id="sim-board-mode" style={{ font: '700 0.72em var(--mono)', color: '#6ee7b7' }}>
                  โหมด: อัตโนมัติ (AUTO)
                </span>
              </div>
              <svg
                viewBox="0 0 470 212"
                role="img"
                aria-label="บอร์ด ESP8266 จำลองพร้อมปุ่มกด D6 หลอด LED หรี่ไฟ และลำโพง Buzzer ซิงก์ 2 ทางกับมือถือ"
              >
                <rect
                  x="12"
                  y="12"
                  width="166"
                  height="188"
                  rx="12"
                  fill="#12263f"
                  stroke="#00878f"
                  strokeWidth="2.5"
                />
                <text x="95" y="38" fill="#fff" fontSize="15.5" fontWeight="700" textAnchor="middle">
                  NodeMCU ของเรา
                </text>
                <text
                  x="95"
                  y="58"
                  fill="#7dd3fc"
                  fontFamily="var(--mono)"
                  fontSize="11.5"
                  textAnchor="middle"
                >
                  Wi-Fi: 192.168.4.1
                </text>
                <text
                  id="sim-board-light"
                  x="95"
                  y="90"
                  fill="#fbbf24"
                  fontFamily="var(--mono)"
                  fontSize="13.5"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  แสง A0: 520
                </text>
                <text
                  id="sim-board-th"
                  x="95"
                  y="114"
                  fill="#94a3b8"
                  fontFamily="var(--mono)"
                  fontSize="12"
                  textAnchor="middle"
                >
                  เกณฑ์เปิดไฟ: 400
                </text>
                <text
                  id="sim-board-pwm"
                  x="95"
                  y="138"
                  fill="#6ee7b7"
                  fontFamily="var(--mono)"
                  fontSize="12.5"
                  textAnchor="middle"
                >
                  ไฟ D7: ปิด (ตั้งไว้ 80%)
                </text>
                <g id="sim-shade-btn" className="hw-push-btn" role="button" tabIndex="0">
                  <rect
                    x="26"
                    y="154"
                    width="138"
                    height="32"
                    rx="8"
                    fill="#1e293b"
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                  <text
                    id="sim-shade-txt"
                    x="95"
                    y="175"
                    fill="#fde68a"
                    fontSize="12.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    ลองเอามือบัง LDR
                  </text>
                </g>
                {/*  Row 1: PWM LED (D7)  */}
                <path d="M178 46 H274" className="flow-wire paused" id="sim-led-wire" />
                <circle id="sim-led-halo" cx="302" cy="46" r="28" fill="#fbbf24" opacity="0" />
                <circle
                  id="sim-led-orb"
                  cx="302"
                  cy="46"
                  r="20"
                  fill="#334155"
                  stroke="#64748b"
                  strokeWidth="2.5"
                />
                <text
                  id="sim-led-lbl"
                  x="334"
                  y="51"
                  fill="#94a3b8"
                  fontSize="14"
                  fontWeight="700"
                  textAnchor="start"
                >
                  LED ดับอยู่ (D7)
                </text>
                {/*  Row 2: Clickable Physical Button (D6)  */}
                <path d="M178 108 H270" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="6 5" />
                <g id="sim-hw-btn" className="hw-push-btn" role="button" tabIndex="0">
                  <rect
                    x="270"
                    y="86"
                    width="188"
                    height="44"
                    rx="10"
                    fill="#1e293b"
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                  />
                  <circle cx="298" cy="108" r="11" fill="#00878f" stroke="#7dd3fc" strokeWidth="2" />
                  <text x="320" y="105" fill="#fff" fontSize="13.5" fontWeight="700">
                    คลิกกดปุ่มจริง (D6)
                  </text>
                  <text
                    id="sim-hw-cnt"
                    x="320"
                    y="122"
                    fill="#7dd3fc"
                    fontFamily="var(--mono)"
                    fontSize="11.5"
                  >
                    ส่งขึ้นมือถือ · กด 0 ครั้ง
                  </text>
                </g>
                {/*  Row 3: Buzzer (D2)  */}
                <path d="M178 170 H274" stroke="#334155" strokeWidth="3.5" strokeDasharray="6 5" />
                <circle
                  id="sim-buz-orb"
                  cx="302"
                  cy="170"
                  r="19"
                  fill="#1e293b"
                  stroke="#64748b"
                  strokeWidth="2.5"
                />
                <circle cx="302" cy="170" r="6" fill="#94a3b8" />
                <text
                  id="sim-buz-lbl"
                  x="334"
                  y="175"
                  fill="#94a3b8"
                  fontSize="14"
                  fontWeight="700"
                  textAnchor="start"
                >
                  ลำโพงเงียบ (D2)
                </text>
              </svg>
            </div>
            {/*  Clear 2-Way Signal Bridge Indicator!  */}
            <div className="twin-bridge" id="twin-bridge">
              <span className="tb-dir" id="tb-dir">
                บอร์ด ⇄ มือถือ
              </span>
              <span className="tb-msg" id="sim-api-log">
                พร้อมซิงก์ 2 ทาง — ลองกดปุ่ม D6 ฝั่งซ้าย หรือกดสั่งจากมือถือฝั่งขวา!
              </span>
            </div>
          </div>
          <div className="phone-frame" id="phone-sim">
            <div className="phone-bar">
              <span>หน้าจอมือถือ · 192.168.4.1</span>
              <span>● อัปเดตทุก 1 วิ</span>
            </div>
            <div className="phone-kpis">
              <div className="phone-kpi">
                <small>อุณหภูมิ</small>
                <strong>29.0°C</strong>
              </div>
              <div className="phone-kpi">
                <small>แสง A0</small>
                <strong id="ph-light-val" style={{ color: '#fbbf24' }}>
                  520
                </strong>
              </div>
              <div className="phone-kpi">
                <small>กดปุ่ม D6</small>
                <strong id="ph-btn-cnt" style={{ color: '#6ee7b7' }}>
                  0
                </strong>
              </div>
            </div>
            <div className="spark-box">
              <div className="spark-head">
                <span>กราฟแสงสด (20 จุดล่าสุด)</span>
                <span id="ph-spark-lbl" style={{ color: '#38bdf8' }}>
                  520
                </span>
              </div>
              <svg viewBox="0 0 260 54">
                <polyline
                  id="ph-spark-line"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                  points="0,28 260,28"
                />
              </svg>
            </div>
            <div className="phone-ctrl-row">
              <button type="button" className="p-btn p-teal" id="ph-mode-btn">
                โหมด: AUTO
              </button>
              <button type="button" className="p-btn" id="ph-led-btn">
                LED: ปิดอยู่
              </button>
            </div>
            <button type="button" className="p-btn p-amber" id="ph-beep-btn">
              กดเรียกลำโพง Buzzer บนบอร์ด
            </button>
            <div style={{ display: 'grid', gap: '0.18em' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.72em',
                  color: '#cbd5e1',
                }}
              >
                <span>ลากหรี่ความสว่างหลอดไฟ (D7)</span>
                <strong id="ph-br-val" style={{ color: '#6ee7b7', fontFamily: 'var(--mono)' }}>
                  80%
                </strong>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                defaultValue="80"
                className="range-slider"
                id="ph-br-slider"
                aria-label="ปรับความสว่าง LED ด้วย PWM"
              />
            </div>
            <div style={{ display: 'grid', gap: '0.18em' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.72em',
                  color: '#cbd5e1',
                }}
              >
                <span>ค่ากลาง AUTO · เปิด −50 / ปิด +50</span>
                <strong id="ph-th-val" style={{ color: '#fbbf24', fontFamily: 'var(--mono)' }}>
                  400
                </strong>
              </div>
              <input
                type="range"
                min="150"
                max="850"
                step="10"
                defaultValue="400"
                className="range-slider"
                id="ph-th-slider"
                aria-label="ปรับเกณฑ์เปิดไฟจากมือถือ"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
