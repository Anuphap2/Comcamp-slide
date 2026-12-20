export const meta = { act: 'บทที่ 4 · แก้ไฟกะพริบรัว (2 เกณฑ์)' };
const plotLabel = { className: 'hy-pt', fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 700, textAnchor: 'middle' };
export default function Hysteresis() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 4 · แก้ไฟกะพริบรัว (2 เกณฑ์)
        </span>
        <span className="time-tag">5 นาที</span>
      </div>
      <h1 id="heading-hysteresis">เงากระดาษขยับนิดเดียว ทำไมไฟกะพริบทั้งโต๊ะ?</h1>
      <div className="body">
        <div className="grid-2-wide hy-stage">
          <div className="diagram-box hy-plot" id="hyst-sim">
            <div className="hy-top">
              <div className="seg-group">
                <button type="button" className="seg-btn active" data-hyst-mode="single">
                  1 เกณฑ์
                </button>
                <button type="button" className="seg-btn" data-hyst-mode="dual">
                  2 เกณฑ์ (Hysteresis)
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
              aria-label="กราฟเปรียบเทียบเกณฑ์เดียวที่ไฟกะพริบรัวกับสองเกณฑ์ที่นิ่งสนิท"
            >
              <rect className="hy-tile" x="0" y="0" width="560" height="232" rx="22" />
              {/*  Dual-mode neutral zone band (hidden in single mode)  */}
              <rect
                id="hyst-band"
                x="56"
                y="70"
                width="484"
                height="72"
                fill="var(--md-secondary-container)"
                opacity=".75"
                style={{ display: 'none' }}
              />
              <text
                id="hyst-band-lbl"
                x="66"
                y="132"
                fill="var(--md-on-secondary-container)"
                fontFamily="var(--mono)"
                fontSize="13"
                fontWeight="700"
                textAnchor="start"
                style={{ display: 'none' }}
              >
                301–399
              </text>
              <line
                id="hyst-line-400"
                x1="56"
                y1="70"
                x2="540"
                y2="70"
                stroke="var(--md-primary)"
                strokeWidth="2.4"
                strokeDasharray="6 4"
                style={{ display: 'none' }}
              />
              <text
                id="hyst-lbl-400"
                x="48"
                y="75"
                fill="var(--md-primary)"
                fontFamily="var(--mono)"
                fontSize="14"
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
                stroke="var(--md-tertiary)"
                strokeWidth="2.4"
                strokeDasharray="6 4"
              />
              <text
                x="48"
                y="147"
                fill="var(--md-on-tertiary-container)"
                fontFamily="var(--mono)"
                fontSize="14"
                fontWeight="700"
                textAnchor="end"
              >
                300
              </text>
              {/*  MODE 1: Single threshold, readings straddle 300  */}
              <g id="hyst-single-plot">
                <text x="536" y="128" fill="var(--md-on-surface-variant)" fontSize="12.5" fontWeight="700" textAnchor="end">
                  เหนือ 300 = ดับ
                </text>
                <text x="536" y="162" fill="var(--md-on-tertiary-container)" fontSize="12.5" fontWeight="700" textAnchor="end">
                  ต่ำกว่า 300 = ติด
                </text>
                <path
                  d="M78 168 L138 112 L198 166 L258 114 L318 170 L378 110 L438 166"
                  fill="none"
                  stroke="var(--md-error)"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {[
                  [78, 192, '296 ติด', true],
                  [138, 98, '305 ดับ', false],
                  [198, 192, '297 ติด', true],
                  [258, 98, '304 ดับ', false],
                  [318, 192, '295 ติด', true],
                  [378, 98, '306 ดับ', false],
                  [438, 192, '298 ติด', true],
                ].map(([x, y, text, on]) => (
                  <text
                    key={x}
                    x={x}
                    y={y}
                    {...plotLabel}
                    fill={on ? 'var(--md-on-tertiary-container)' : 'var(--md-on-surface-variant)'}
                  >
                    {text}
                  </text>
                ))}
                <circle
                  id="hyst-jitter-dot"
                  cx="78"
                  cy="168"
                  r="10"
                  fill="#ea580c"
                  stroke="var(--md-surface-container-lowest)"
                  strokeWidth="3"
                />
              </g>
              {/*  MODE 2: Dual threshold (hysteresis)  */}
              <g id="hyst-dual-plot" style={{ display: 'none' }}>
                <path
                  d="M92 34 L196 176 L300 108 L404 54 L508 108"
                  fill="none"
                  stroke="var(--md-on-surface)"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {[
                  [92, 34, 7, 'var(--md-outline)'],
                  [196, 176, 7, 'var(--md-tertiary)'],
                  [300, 108, 8, 'var(--md-tertiary)'],
                  [404, 54, 7, 'var(--md-outline)'],
                  [508, 108, 8, 'var(--md-outline)'],
                ].map(([cx, cy, r, fill]) => (
                  <circle
                    key={cx}
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill={fill}
                    stroke="var(--md-surface-container-lowest)"
                    strokeWidth="2.5"
                  />
                ))}
                <circle
                  id="hyst-active-ring"
                  cx="300"
                  cy="108"
                  r="15"
                  fill="none"
                  stroke="var(--md-primary)"
                  strokeWidth="3.2"
                />
                <text x="92" y="21" {...plotLabel} fill="var(--md-on-surface-variant)">
                  470 ดับ
                </text>
                <text x="196" y="200" {...plotLabel} fill="var(--md-on-tertiary-container)">
                  280 ติด
                </text>
                <text x="300" y="90" {...plotLabel} fill="var(--md-on-tertiary-container)">
                  340
                </text>
                <text x="404" y="40" {...plotLabel} fill="var(--md-on-surface-variant)">
                  420 ดับ
                </text>
                <text x="508" y="138" {...plotLabel} fill="var(--md-on-surface-variant)">
                  340
                </text>
              </g>
            </svg>
          </div>
          {/*  RIGHT PANEL: swaps between the single-threshold rule and the dual-threshold rule + stepper  */}
          <div className="hy-side">
            <div id="hyst-right-single" className="hy-panel">
              <ul className="hy-rules">
                <li>
                  <code>&lt; 300</code>
                  <span>เปิดไฟ</span>
                </li>
                <li>
                  <code>≥ 300</code>
                  <span>ปิดไฟ</span>
                </li>
              </ul>
              <button type="button" className="btn" id="hyst-goto-dual">
                ดูวิธีแก้ด้วย 2 เกณฑ์ →
              </button>
            </div>
            <div id="hyst-right-dual" className="hy-panel" style={{ display: 'none' }}>
              <ul className="hy-rules">
                <li>
                  <code>≤ 300</code>
                  <span>เปิดไฟ</span>
                </li>
                <li>
                  <code>301 – 399</code>
                  <span>คงสถานะเดิม</span>
                </li>
                <li>
                  <code>≥ 400</code>
                  <span>ปิดไฟ</span>
                </li>
              </ul>
              <div className="hy-ask">
                <strong>ที่ค่า 340 ทั้งสองครั้ง ไฟเหมือนกันไหม?</strong>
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
