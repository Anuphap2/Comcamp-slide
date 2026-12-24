export const meta = { act: 'บทที่ 2 · วัดแสงเป็นตัวเลข' };
export default function AnalogLight() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 2 · วัดแสงเป็นตัวเลข
        </span>
        <span className="time-tag">4 นาที</span>
      </div>
      <h1 id="heading-analog-light">ถ้าให้แสงกดสวิตช์แทนเรา บอร์ดจะอ่านได้เท่าไร?</h1>
      <div className="body">
        <div className="grid-2-left al-stage">
          <div className="al-side">
            <p className="al-cue">ลากแถบแสง แล้วดูเลขที่ขา A0</p>
            <div className="al-panel">
              <div className="al-head">
                <span>แสงที่ส่องลงบน LDR</span>
                <span id="ldr-env-tag" className="al-tag">
                  สลัว / แสงบนโต๊ะ
                </span>
              </div>
              <input
                type="range"
                min="120"
                max="920"
                defaultValue="500"
                className="range-slider"
                id="ldr-slider"
                aria-label="ปรับระดับแสงที่ LDR"
              />
              <div className="al-presets">
                <button type="button" className="seg-btn" data-ldr-preset="240">
                  มือบัง 240
                </button>
                <button type="button" className="seg-btn active" data-ldr-preset="500">
                  บนโต๊ะ 500
                </button>
                <button type="button" className="seg-btn" data-ldr-preset="810">
                  ใต้โคมไฟ 810
                </button>
              </div>
              <div className="al-read">
                <div>
                  <span className="al-unit">
                    <code>analogRead(A0)</code>
                  </span>
                  <div className="big-mono" id="ldr-adc-val">
                    500
                  </div>
                </div>
                <div className="al-volt">
                  <span className="al-unit">แรงดัน</span>
                  <div id="ldr-volt-val">2.44 V</div>
                </div>
              </div>
              <div className="analog-bar-wrap">
                <div className="analog-bar-fill" id="ldr-bar" style={{ width: '49%' }} />
              </div>
            </div>
          </div>
          <div className="diagram-box al-diagram">
            <svg
              viewBox="0 0 470 290"
              role="img"
              aria-label="วงจรแบ่งแรงดันของตัวรับแสง LDR คู่กับตัวต้านทาน 10 กิโลโอห์ม"
            >
              <rect className="al-tile" x="0" y="0" width="470" height="290" rx="26" />
              {/*  Sun + rays whose opacity responds to slider  */}
              <g id="ldr-rays" opacity=".6">
                <circle cx="54" cy="64" r="18" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
                <path
                  d="M78 72 L126 92 M74 90 L122 106 M58 100 L118 118"
                  stroke="#f59e0b"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  markerEnd="url(#arr-amber)"
                />
              </g>
              <text className="al-note" x="54" y="34" fontSize="17" fontWeight="700" textAnchor="middle">
                แสง
              </text>
              {/*  5V Top  */}
              <rect x="148" y="18" width="84" height="32" rx="16" fill="#dc2626" />
              <text
                x="190"
                y="39"
                fill="#fff"
                fontFamily="var(--mono)"
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
              >
                5V
              </text>
              <line x1="190" y1="50" x2="190" y2="76" stroke="#dc2626" strokeWidth="4.5" />
              {/*  LDR Component  */}
              <g data-keep="ldr">
                <circle cx="190" cy="106" r="28" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
                <path
                  d="M177 94 l26 5 -21 6 21 6 -21 6 21 4"
                  fill="none"
                  stroke="#92400e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
              <text className="al-name" x="230" y="104" fontSize="17" fontWeight="700">
                LDR
              </text>
              {/*  Junction to A0  */}
              <line x1="190" y1="134" x2="190" y2="178" className="al-wire" strokeWidth="4.5" />
              <path d="M190 156 H308" className="flow-wire" markerEnd="url(#arr-teal)" />
              <circle className="al-node" cx="190" cy="156" r="7" />
              {/*  A0 Pin Box  */}
              <g data-keep="pin-a0">
                <rect className="al-pin" x="316" y="125" width="132" height="62" rx="14" />
                <text className="al-pin-label" x="382" y="147" fontSize="17" textAnchor="middle">
                  ขา A0
                </text>
                <text
                  id="ldr-svg-a0"
                  className="al-pin-value"
                  x="382"
                  y="174"
                  fontFamily="var(--mono)"
                  fontSize="18"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  A0 = 500
                </text>
              </g>
              {/*  10k Resistor with color bands (Brown-Black-Orange-Gold)  */}
              <rect
                x="172"
                y="178"
                width="36"
                height="50"
                rx="8"
                fill="#fde68a"
                stroke="#b45309"
                strokeWidth="2"
              />
              <rect x="173" y="186" width="34" height="5" fill="#78350f" />
              <rect x="173" y="196" width="34" height="5" fill="#111827" />
              <rect x="173" y="206" width="34" height="5" fill="#ea580c" />
              <rect x="173" y="218" width="34" height="4" fill="#ca8a04" />
              <text className="al-name" x="220" y="209" fontFamily="var(--mono)" fontSize="17" fontWeight="700">
                10 kΩ
              </text>
              {/*  GND Bottom  */}
              <line x1="190" y1="228" x2="190" y2="244" className="al-wire-gnd" strokeWidth="4.5" />
              <rect className="al-gnd" x="148" y="244" width="84" height="30" rx="15" />
              <text
                className="al-gnd-text"
                x="190"
                y="264"
                fontFamily="var(--mono)"
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
              >
                GND
              </text>
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
