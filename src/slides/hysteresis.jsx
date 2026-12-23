export const meta = { act: 'บทที่ 4 · แก้ไฟกะพริบรัว (2 เกณฑ์)' };
// [x, y, reading]. sensors.js moves the marker over the same points.
const SHAKY = [
  [92, 150, 296],
  [158, 78, 305],
  [224, 142, 297],
  [290, 86, 304],
  [356, 158, 295],
  [422, 70, 306],
  [488, 134, 298],
];
// Where the shaky trace crosses the 300 line (y = 118): the light switches exactly there.
const FLIPS = SHAKY.slice(1).map(([x, y], i) => {
  const [x0, y0] = SHAKY[i];
  return Math.round(x0 + ((x - x0) * (118 - y0)) / (y - y0));
});
const STEADY = [
  [92, 38, 470],
  [196, 175, 280],
  [300, 130, 340],
  [404, 69, 420],
  [508, 130, 340],
];
const STEADY_PATH = 'M' + STEADY.map(([x, y]) => `${x} ${y}`).join(' L');

// LED state over time, under the plot: `marks` are the x positions where the light switches.
function LedStrip({ marks, on = false, seen = false }) {
  const edges = [56, ...marks, 540];
  return (
    <g className="hy-strip">
      <text className="hy-pt" x="48" y="237" textAnchor="end">
        LED
      </text>
      <g clipPath="url(#hyst-clip-strip)">
        <rect className="hy-strip-track" x="56" y="216" width="484" height="30" />
        {/*  A clip-path rect, not CSS clip-path: Chrome draws an animated CSS inset at the wrong
            length on screens with display scaling.  */}
        <g clipPath={seen ? 'url(#hyst-clip-bar)' : undefined}>
          {edges.slice(0, -1).map((x, i) => {
            const lit = (i % 2 === 0) === on;
            return (
              <g key={x} className={lit ? 'hy-lit' : 'hy-dark'}>
                <rect x={x} y="216" width={edges[i + 1] - x} height="30" />
                <text id={seen ? `hyst-seen-label-${i}` : undefined} x={x + (seen ? 4 : 12)} y="237">
                  {lit ? 'ติด' : 'ดับ'}
                </text>
              </g>
            );
          })}
        </g>
      </g>
    </g>
  );
}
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
              viewBox="0 -8 560 270"
              role="img"
              aria-label="กราฟค่าแสงกับแถบสถานะ LED: เกณฑ์เดียวไฟสลับ 6 ครั้ง สองเกณฑ์ไฟสลับ 2 ครั้ง"
            >
              <defs>
                <clipPath id="hyst-clip-line">
                  <rect id="hyst-seen-line" x="0" y="0" width="300" height="262" />
                </clipPath>
                <clipPath id="hyst-clip-bar">
                  <rect id="hyst-seen-bar" x="0" y="216" width="300" height="30" />
                </clipPath>
                <clipPath id="hyst-clip-strip">
                  <rect x="56" y="216" width="484" height="30" rx="10" />
                </clipPath>
              </defs>
              <rect className="hy-tile" x="0" y="-8" width="560" height="270" rx="22" />
              {/*  MODE 1: one threshold, readings straddle 300 (8 units per count)  */}
              <g id="hyst-single-plot">
                <g className="hy-one-limit">
                  <line className="hy-limit hy-limit-low" x1="56" y1="118" x2="540" y2="118" />
                  <text className="hy-pt hy-limit-low" x="48" y="124" textAnchor="end">
                    300
                  </text>
                </g>
                <path className="hy-trace hy-trace-shaky" d={'M' + SHAKY.map(([x, y]) => `${x} ${y}`).join(' L')} />
                {SHAKY.map(([x, y, value]) => (
                  <text key={x} className="hy-pt" x={x} y={value < 300 ? y + 31 : y - 18} textAnchor="middle">
                    {value}
                  </text>
                ))}
                <LedStrip marks={FLIPS} on />
                <rect id="hyst-beam" x="91" y="118" width="2" height="98" />
                <circle id="hyst-jitter-dot" className="is-on" cx="92" cy="150" r="10" />
              </g>
              {/*  MODE 2: two thresholds; trace and strip are revealed up to the chosen reading  */}
              <g id="hyst-dual-plot" style={{ display: 'none' }}>
                <rect className="hy-band" x="56" y="84" width="484" height="76" />
                <text className="hy-pt hy-band-label" x="66" y="151">
                  301–399
                </text>
                <g className="hy-split-high">
                  <line className="hy-limit hy-limit-high" x1="56" y1="84" x2="540" y2="84" />
                  <text className="hy-pt hy-limit-high" x="48" y="90" textAnchor="end">
                    400
                  </text>
                </g>
                <g className="hy-split-low">
                  <line className="hy-limit hy-limit-low" x1="56" y1="160" x2="540" y2="160" />
                  <text className="hy-pt hy-limit-low" x="48" y="166" textAnchor="end">
                    300
                  </text>
                </g>
                <path className="hy-trace hy-trace-ahead" d={STEADY_PATH} />
                <path className="hy-trace" d={STEADY_PATH} clipPath="url(#hyst-clip-line)" />
                {/*  Same reading, different light: joins the two 340s once both are shown  */}
                <path id="hyst-same" d="M322 130 H486" />
                {STEADY.map(([x, y, value], i) => (
                  <g key={x}>
                    <circle id={`hyst-pt-${i}`} className="hy-dot" cx={x} cy={y} r="8" />
                    <text className="hy-pt" x={x} y={value < 300 ? y + 28 : y - 22} textAnchor="middle">
                      {value}
                    </text>
                  </g>
                ))}
                <circle id="hyst-active-ring" cx="300" cy="130" r="15" />
                <LedStrip marks={[185, 378]} seen />
              </g>
            </svg>
          </div>
          {/*  SIDE PANEL: swaps between the single-threshold rule and the dual-threshold rule + stepper  */}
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
                <li id="hyst-rule-0">
                  <code>≤ 300</code>
                  <span>เปิดไฟ</span>
                </li>
                <li id="hyst-rule-1">
                  <code>301 – 399</code>
                  <span>คงสถานะเดิม</span>
                </li>
                <li id="hyst-rule-2">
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
