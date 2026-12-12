export const meta = { act: 'บทที่ 4 · แก้ไฟกระพริบรัว (2 เกณฑ์)' };
export default function Hysteresis() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 4 · แก้ไฟกระพริบรัว (2 เกณฑ์)
        </span>
        <span className="time-tag">5 นาที</span>
      </div>
      <h1 id="heading-hysteresis">เงากระดาษขยับนิดเดียว ทำไมไฟกะพริบทั้งโต๊ะ?</h1>
      <div className="body">
        <div className="grid-2-wide">
          <div className="diagram-box" id="hyst-sim">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.6em',
                marginBottom: '0.5cqw',
                flexWrap: 'wrap',
              }}
            >
              <div className="seg-group">
                <button type="button" className="seg-btn active" data-hyst-mode="single">
                  ปัญหา: 1 เกณฑ์ (กระพริบรัว!)
                </button>
                <button type="button" className="seg-btn" data-hyst-mode="dual">
                  วิธีแก้: 2 เกณฑ์ (นิ่ง · Hysteresis)
                </button>
              </div>
              <div className="hyst-led hyst-led-lg" id="hyst-led">
                <span className="dot" />
                <span id="hyst-led-txt">LED ดับ</span>
              </div>
            </div>
            <svg
              viewBox="0 0 560 232"
              role="img"
              aria-label="กราฟเปรียบเทียบเกณฑ์เดียวที่ไฟกระพริบรัวกับสองเกณฑ์ที่นิ่งสนิท"
            >
              <rect
                x="4"
                y="4"
                width="552"
                height="224"
                rx="12"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth="1.5"
              />
              {/*  Dual-mode neutral zone band (hidden in single mode)  */}
              <rect
                id="hyst-band"
                x="56"
                y="70"
                width="484"
                height="72"
                fill="rgba(0,135,143,.14)"
                style={{ display: 'none' }}
              />
              <text
                id="hyst-band-lbl"
                x="66"
                y="132"
                fill="#005f66"
                fontSize="12.5"
                fontWeight="700"
                textAnchor="start"
                style={{ display: 'none' }}
              >
                โซนกันกระพริบ (301–399 = คงเดิม)
              </text>
              <line
                id="hyst-line-400"
                x1="56"
                y1="70"
                x2="540"
                y2="70"
                stroke="#00878f"
                strokeWidth="2.4"
                strokeDasharray="6 4"
                style={{ display: 'none' }}
              />
              <text
                id="hyst-lbl-400"
                x="48"
                y="75"
                fill="#00878f"
                fontFamily="var(--mono)"
                fontSize="13.5"
                fontWeight="700"
                textAnchor="end"
                style={{ display: 'none' }}
              >
                400
              </text>
              {/*  Threshold 300 line  */}
              <line
                x1="56"
                y1="142"
                x2="540"
                y2="142"
                stroke="#ea580c"
                strokeWidth="2.4"
                strokeDasharray="6 4"
              />
              <text
                x="48"
                y="147"
                fill="#ea580c"
                fontFamily="var(--mono)"
                fontSize="13.5"
                fontWeight="700"
                textAnchor="end"
              >
                300
              </text>
              {/*  MODE 1: Single Threshold exaggerated jitter with clear 296 / 305 labels!  */}
              <g id="hyst-single-plot">
                <text x="298" y="34" fill="#dc2626" fontSize="15.5" fontWeight="700" textAnchor="middle">
                  แสงแกว่งนิดเดียว (296 ↔ 305) ข้ามเส้น 300 ตลอด → ไฟติด–ดับรัว!
                </text>
                <text x="536" y="128" fill="#64748b" fontSize="11.5" fontWeight="700" textAnchor="end">
                  เหนือ 300 = ดับ
                </text>
                <text x="536" y="162" fill="#c2410c" fontSize="11.5" fontWeight="700" textAnchor="end">
                  ต่ำกว่า 300 = ติด
                </text>
                <path
                  d="M78 168 L138 112 L198 166 L258 114 L318 170 L378 110 L438 166"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="78"
                  y="192"
                  fill="#c2410c"
                  fontFamily="var(--mono)"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  296 ติด
                </text>
                <text
                  x="138"
                  y="100"
                  fill="#475569"
                  fontFamily="var(--mono)"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  305 ดับ
                </text>
                <text
                  x="198"
                  y="192"
                  fill="#c2410c"
                  fontFamily="var(--mono)"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  297 ติด
                </text>
                <text
                  x="258"
                  y="100"
                  fill="#475569"
                  fontFamily="var(--mono)"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  304 ดับ
                </text>
                <text
                  x="318"
                  y="192"
                  fill="#c2410c"
                  fontFamily="var(--mono)"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  295 ติด
                </text>
                <text
                  x="378"
                  y="100"
                  fill="#475569"
                  fontFamily="var(--mono)"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  306 ดับ
                </text>
                <text
                  x="438"
                  y="192"
                  fill="#c2410c"
                  fontFamily="var(--mono)"
                  fontSize="12"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  298 ติด
                </text>
                <circle
                  id="hyst-jitter-dot"
                  cx="78"
                  cy="168"
                  r="10"
                  fill="#ea580c"
                  stroke="#fff"
                  strokeWidth="3"
                />
              </g>
              {/*  MODE 2: Dual Threshold (Hysteresis)  */}
              <g id="hyst-dual-plot" style={{ display: 'none' }}>
                <path
                  d="M92 34 L196 176 L300 108 L404 54 L508 108"
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="92" cy="34" r="7" fill="#64748b" stroke="#fff" strokeWidth="2.5" />
                <circle cx="196" cy="176" r="7" fill="#ea580c" stroke="#fff" strokeWidth="2.5" />
                <circle cx="300" cy="108" r="8" fill="#ea580c" stroke="#fff" strokeWidth="2.5" />
                <circle cx="404" cy="54" r="7" fill="#64748b" stroke="#fff" strokeWidth="2.5" />
                <circle cx="508" cy="108" r="8" fill="#64748b" stroke="#fff" strokeWidth="2.5" />
                <circle
                  id="hyst-active-ring"
                  cx="300"
                  cy="108"
                  r="15"
                  fill="none"
                  stroke="#00878f"
                  strokeWidth="3.2"
                />
                <text
                  x="92"
                  y="21"
                  fill="#475569"
                  fontFamily="var(--mono)"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  470 ดับ
                </text>
                <text
                  x="196"
                  y="200"
                  fill="#c2410c"
                  fontFamily="var(--mono)"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  280 ติด!
                </text>
                <text
                  x="300"
                  y="90"
                  fill="#c2410c"
                  fontFamily="var(--mono)"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  340 ยังติด
                </text>
                <text
                  x="404"
                  y="40"
                  fill="#475569"
                  fontFamily="var(--mono)"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  420 ดับ!
                </text>
                <text
                  x="508"
                  y="132"
                  fill="#475569"
                  fontFamily="var(--mono)"
                  fontSize="13"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  340 ยังดับ
                </text>
              </g>
            </svg>
          </div>
          {/*  RIGHT PANEL: Swaps cleanly between Mode 1 explanation & Mode 2 table+stepper (NO confusion!)  */}
          <div style={{ display: 'grid', gap: '0.75cqw' }}>
            <div id="hyst-right-single" style={{ display: 'grid', gap: '0.75cqw' }}>
              <div className="card card-amber" style={{ display: 'grid', gap: '0.45em' }}>
                <h2 style={{ color: '#b91c1c' }}>ปัญหาของ "1 เกณฑ์" (เส้นเดียวที่ 300)</h2>
                <p style={{ fontSize: '0.86em', color: 'var(--ink-soft)' }}>
                  เวลาแสงในห้องอยู่แถวขอบเกณฑ์ ตัวเลขจะแกว่งขึ้นลงนิดเดียว (<code>296 ↔ 305</code>)
                  ทำให้เงื่อนไขสลับจริง–เท็จตลอดเวลา <strong>ไฟเลยกระพริบรัวไม่หยุด!</strong>
                </p>
              </div>
              <div className="callout">
                <div>
                  <strong>เทียบกับชีวิตจริง:</strong> แอร์ในห้องนอนก็ไม่ได้เปิดที่ 25.0°C แล้วดับที่ 25.1°C — มันจะเย็นถึง 24°C
                  แล้วค่อยตัด รอให้ร้อนถึง 26°C ค่อยเปิดใหม่!
                </div>
              </div>
              <button type="button" className="btn" id="hyst-goto-dual">
                ดูวิธีแก้ด้วย "2 เกณฑ์" →
              </button>
            </div>
            <div id="hyst-right-dual" style={{ display: 'none', gap: '0.72cqw' }}>
              <table>
                <thead>
                  <tr>
                    <th>ค่าแสงที่วัดได้</th>
                    <th>บอร์ดทำอะไร?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>≤ 300</code>
                    </td>
                    <td style={{ color: '#c2410c', fontWeight: '700' }}>เปิดไฟ (จำว่าเปิดอยู่)</td>
                  </tr>
                  <tr>
                    <td>
                      <code>301 – 399</code>
                    </td>
                    <td style={{ color: 'var(--teal-dark)', fontWeight: '700' }}>ไม่เปลี่ยน! คงสถานะเดิมไว้</td>
                  </tr>
                  <tr>
                    <td>
                      <code>≥ 400</code>
                    </td>
                    <td style={{ color: 'var(--muted)', fontWeight: '700' }}>ปิดไฟ (จำว่าปิดอยู่)</td>
                  </tr>
                </tbody>
              </table>
              <div className="card card-tint" style={{ display: 'grid', gap: '0.42em' }}>
                <strong style={{ fontSize: '0.84em', color: 'var(--teal-dark)' }}>
                  ลองกดไล่ทีละขั้น (สังเกตเลข 340 สองรอบ!):
                </strong>
                <div className="step-pills" id="hyst-stepper">
                  <button type="button" className="step-pill" data-hstep="0">
                    1) 470
                  </button>
                  <button type="button" className="step-pill" data-hstep="1">
                    2) 280
                  </button>
                  <button type="button" className="step-pill dup active" data-hstep="2">
                    3) 340
                  </button>
                  <button type="button" className="step-pill" data-hstep="3">
                    4) 420
                  </button>
                  <button type="button" className="step-pill dup" data-hstep="4">
                    5) 340
                  </button>
                </div>
                <p id="hyst-step-note" style={{ fontSize: '0.82em', color: 'var(--ink-soft)' }}>
                  ขยับมา 340 (อยู่ในโซนกันกระพริบ) → จำว่าเปิดอยู่ → ยังติด!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
