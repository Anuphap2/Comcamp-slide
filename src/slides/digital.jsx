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
        <div className="grid-2-wide pullup-stage" data-pressed="false">
          <div className="diagram-box" id="pullup-sim">
            <svg
              viewBox="0 0 540 285"
              role="img"
              aria-label="INPUT_PULLUP: ปล่อยปุ่มขา D2 ถูกดึงขึ้น 5V อ่าน HIGH พอกดปุ่มขา D2 ถูกดึงลง GND อ่าน LOW"
            >
              <rect className="pu-tile" x="0" y="0" width="540" height="285" rx="22" />
              {/* Inside the chip */}
              <rect className="pu-chip" x="18" y="18" width="292" height="140" rx="16" />
              <text className="pu-label" x="34" y="44" fontSize="15" fontWeight="700">
                ในชิป · INPUT_PULLUP
              </text>
              <rect className="pu-rail" x="94" y="54" width="112" height="30" rx="8" />
              <text
                className="pu-rail-text"
                x="150"
                y="75"
                fontFamily="var(--mono)"
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
              >
                5V (HIGH)
              </text>
              {/* Pull-up resistor */}
              <path
                className="pu-resistor"
                d="M150 84 V92 L139 97 L161 105 L139 113 L161 121 L150 126 V142"
                fill="none"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <text className="pu-label" x="174" y="110" fontSize="14.5" fontWeight="700">
                ตัวต้านทานดึงขึ้น
              </text>
              {/* Node D2 wire */}
              <line className="pu-wire" x1="150" y1="142" x2="316" y2="142" strokeWidth="5" />
              <rect className="pu-pin" x="303" y="135" width="14" height="14" rx="3" />
              <text className="pu-pin-text" x="270" y="132" fontFamily="var(--mono)" fontSize="14" fontWeight="700" textAnchor="middle">
                D2
              </text>
              <path
                id="pu-flow-high"
                d="M150 84 V142 H300"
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
              <circle className="pu-node" cx="150" cy="142" r="7" />
              {/* D2 reading */}
              <rect id="pu-d2-box" className="pu-read" x="316" y="102" width="206" height="84" rx="14" />
              <text className="pu-read-label" x="419" y="126" fontSize="14" fontWeight="600" textAnchor="middle">
                ค่าที่ขา D2 อ่านได้
              </text>
              <text
                id="pu-d2-text"
                className="pu-read-value"
                x="419"
                y="156"
                fontFamily="var(--mono)"
                fontSize="24"
                fontWeight="700"
                textAnchor="middle"
              >
                HIGH (5V)
              </text>
              <text id="pu-d2-sub" className="pu-read-label" x="419" y="177" fontSize="14" textAnchor="middle">
                = ยังไม่ได้กดปุ่ม
              </text>
              {/* Button outside the chip */}
              <line className="pu-wire" x1="150" y1="142" x2="150" y2="178" strokeWidth="4" />
              <circle className="pu-node" cx="150" cy="178" r="5" />
              <circle className="pu-node" cx="150" cy="216" r="5" />
              <line
                id="pu-switch-arm"
                className="pu-arm"
                x1="150"
                y1="178"
                x2="122"
                y2="208"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <rect id="pu-btn-cap" className="pu-cap" x="52" y="182" width="62" height="28" rx="8" />
              <text
                id="pu-sw-label"
                className="pu-cap-text"
                x="83"
                y="201"
                fontSize="14"
                fontWeight="700"
                textAnchor="middle"
              >
                ปล่อย
              </text>
              <line className="pu-wire" x1="150" y1="216" x2="150" y2="236" strokeWidth="4" />
              {/* GND */}
              <rect className="pu-gnd" x="76" y="236" width="148" height="32" rx="8" />
              <text
                className="pu-gnd-text"
                x="150"
                y="257"
                fontFamily="var(--mono)"
                fontSize="14.5"
                fontWeight="700"
                textAnchor="middle"
              >
                GND (0V · LOW)
              </text>
              {/* What the code checks: live result */}
              <rect className="pu-code" x="316" y="206" width="206" height="62" rx="14" />
              <text
                className="pu-code-text"
                x="419"
                y="231"
                fontFamily="var(--mono)"
                fontSize="14.5"
                fontWeight="700"
                textAnchor="middle"
              >
                digitalRead(2) == LOW
              </text>
              <text
                id="pu-code-res"
                className="pu-code-res"
                x="419"
                y="256"
                fontFamily="var(--mono)"
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
              >
                → false
              </text>
            </svg>
          </div>
          <div className="pullup-side">
            <h2 id="pu-state-title">{"ตอนนี้:\nปล่อยปุ่ม → อ่านได้ HIGH"}</h2>
            <button type="button" className="pu-button" id="pu-toggle-btn">
              ลองกดปุ่มลง (ดึงขา D2 ลง GND)
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
