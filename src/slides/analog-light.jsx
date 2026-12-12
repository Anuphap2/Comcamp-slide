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
        <div className="grid-2-left">
          <div style={{ display: 'grid', gap: '0.75cqw' }}>
            <div className="card card-accent" style={{ display: 'grid', gap: '0.58cqw' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: '700', fontSize: '0.9em' }}>ลองเลื่อนความสว่างที่ส่องลง LDR</span>
                <span id="ldr-env-tag" style={{ font: '700 0.8em var(--mono)', color: 'var(--amber)' }}>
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
              <div style={{ display: 'flex', gap: '0.4em', flexWrap: 'wrap' }}>
                <button type="button" className="seg-btn" data-ldr-preset="240">
                  มือบัง (มืด · 240)
                </button>
                <button type="button" className="seg-btn active" data-ldr-preset="500">
                  แสงบนโต๊ะ (500)
                </button>
                <button type="button" className="seg-btn" data-ldr-preset="810">
                  ใต้โคมไฟ (810)
                </button>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  marginTop: '0.15cqw',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.76em', color: 'var(--muted)' }}>
                    คำสั่ง <code>analogRead(A0)</code> ได้เลข
                  </span>
                  <div className="big-mono" id="ldr-adc-val">
                    500
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.76em', color: 'var(--muted)' }}>แรงดันที่วัดได้</span>
                  <div style={{ font: '700 1.25em var(--mono)' }} id="ldr-volt-val">
                    2.44 V
                  </div>
                </div>
              </div>
              <div className="analog-bar-wrap">
                <div className="analog-bar-fill" id="ldr-bar" style={{ width: '49%' }} />
              </div>
            </div>
            <div className="callout">
              <div>
                <strong>จำแค่ประโยคเดียว:</strong> ยิ่ง <strong>สว่าง</strong> → ตัวเลข <code>A0</code> ยิ่ง
                <strong>สูง</strong> · ยิ่ง <strong>มือบัง/มืด</strong> → ตัวเลข <code>A0</code> ยิ่ง{' '}
                <strong>ต่ำ</strong>
              </div>
            </div>
          </div>
          <div className="diagram-box">
            <svg
              viewBox="0 0 470 290"
              role="img"
              aria-label="วงจรแบ่งแรงดันของตัวรับแสง LDR คู่กับตัวต้านทาน 10 กิโลโอห์ม"
            >
              <rect
                x="6"
                y="6"
                width="458"
                height="278"
                rx="14"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth="1.5"
              />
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
                <text x="54" y="34" fill="#b45309" fontSize="12.5" fontWeight="700" textAnchor="middle">
                  แสงตกกระทบ
                </text>
              </g>
              {/*  5V Top  */}
              <rect x="148" y="18" width="84" height="32" rx="8" fill="#dc2626" />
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
              <circle cx="190" cy="106" r="28" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
              <path
                d="M177 94 l26 5 -21 6 21 6 -21 6 21 4"
                fill="none"
                stroke="#92400e"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <text x="230" y="102" fill="#92400e" fontSize="15" fontWeight="700">
                LDR
              </text>
              <text x="230" y="120" fill="#64748b" fontSize="12">
                ตัวรับแสง
              </text>
              {/*  Junction to A0  */}
              <line x1="190" y1="134" x2="190" y2="178" stroke="#00878f" strokeWidth="4.5" />
              <path d="M190 156 H308" className="flow-wire" markerEnd="url(#arr-teal)" />
              <circle cx="190" cy="156" r="7" fill="#0f172a" />
              <text x="250" y="146" fill="#005f66" fontSize="11.5" fontWeight="700" textAnchor="middle">
                วัดแรงดันจุดกลาง
              </text>
              {/*  A0 Pin Box  */}
              <rect x="316" y="130" width="132" height="52" rx="10" fill="#0f172a" />
              <text x="382" y="152" fill="#94a3b8" fontSize="11" textAnchor="middle">
                ขา Analog บอร์ด
              </text>
              <text
                id="ldr-svg-a0"
                x="382"
                y="172"
                fill="#7dd3fc"
                fontFamily="var(--mono)"
                fontSize="17"
                fontWeight="700"
                textAnchor="middle"
              >
                A0 = 500
              </text>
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
              <text x="220" y="200" fill="#334155" fontFamily="var(--mono)" fontSize="14" fontWeight="700">
                10 kΩ
              </text>
              <text x="220" y="217" fill="#64748b" fontSize="11.5">
                ตัวแบ่งแรงดัน
              </text>
              {/*  GND Bottom  */}
              <line x1="190" y1="228" x2="190" y2="244" stroke="#334155" strokeWidth="4.5" />
              <rect x="148" y="244" width="84" height="30" rx="8" fill="#334155" />
              <text
                x="190"
                y="264"
                fill="#fff"
                fontFamily="var(--mono)"
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
              >
                GND
              </text>
            </svg>
            <p style={{ fontSize: '0.78em', color: 'var(--muted)', margin: '0.4em 4px 0' }}>
              ต่อ <strong>LDR</strong> คู่กับ <strong>10 kΩ</strong> แล้วดึงจุดตรงกลางเข้าขา
              <code>A0</code> (เรียกว่าวงจรแบ่งแรงดัน)
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
