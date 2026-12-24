export const meta = { act: 'บทที่ 2 · หรี่ไฟและผสมสี (PWM)' };

// ?classic=1 passes no lesson and still teaches PWM on the Uno; the main deck is on NodeMCU.
const UNO = { act: meta.act, pins: ['9', '10', '11'], notes: ['~9 ', '~10', '~11'], waves: UnoWaves };
const ESP = { act: 'LAB 5 · หรี่ไฟและผสมสี (PWM)', pins: ['D1', 'D2', 'D5'], notes: ['D1', 'D2', 'D5'], waves: EspWaves };

export default function RgbPwm({ lesson }) {
  const { act, pins, notes, waves: Waves } = lesson ? ESP : UNO;
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          {act}
        </span>
        <span className="time-tag">4 นาที</span>
      </div>
      <h1 id="heading-rgb-pwm">หรี่ไฟ ผสมสี RGB ด้วยการเปิด–ปิดไวๆ (PWM)</h1>
      <div className="body">
        <div className="grid-2-left pwm-grid">
          <div className="pwm-controls">
            <ul className="intro-cues" role="list">
              <li>กดเลือกสีทีละแบบ ดูเลขที่ไฮไลต์ในโค้ด</li>
            </ul>
            <div className="pwm-mood">
              <div className="pwm-mood-head">
                <div
                  className="rgb-orb"
                  id="rgb-mood-orb"
                  style={{ background: 'rgb(0, 140, 220)', boxShadow: '0 0 28px rgba(0, 140, 220, 0.6)' }}
                />
                <code id="rgb-mood-code">R = 0 · G = 140 · B = 220</code>
              </div>
              <div className="pwm-presets">
                <button type="button" className="seg-btn" data-pwm-preset="dark">
                  มืด → ส้มอุ่น
                </button>
                <button type="button" className="seg-btn active" data-pwm-preset="dim">
                  สลัว → ฟ้าอ่อน
                </button>
                <button type="button" className="seg-btn" data-pwm-preset="bright">
                  สว่าง → ปิดไฟ
                </button>
              </div>
            </div>
            <div className="pwm-code">
              <pre className="snippet" data-keep="light-code">
                <span data-keep="red-write" data-lift="">
                  <span className="fn">{'analogWrite'}</span>
                  {'('}
                  <span className="num">{pins[0]}</span>
                  {lesson ? ', ' : ',  '}
                  <mark className="code-mark">
                    <span id="pwm-code-r" className="num">
                      {'0'}
                    </span>
                  </mark>
                  {');'}
                </span>
                {'   '}
                <span className="cm">{`// ขา ${notes[0]} คุมสีแดง (R)`}</span>
                {'\n'}
                <span className="fn">{'analogWrite'}</span>
                {'('}
                <span className="num">{pins[1]}</span>
                {', '}
                <mark className="code-mark">
                  <span id="pwm-code-g" className="num">
                    {'140'}
                  </span>
                </mark>
                {'); '}
                <span className="cm">{`// ขา ${notes[1]} คุมสีเขียว (G)`}</span>
                {'\n'}
                <span className="fn">{'analogWrite'}</span>
                {'('}
                <span className="num">{pins[2]}</span>
                {', '}
                <mark className="code-mark">
                  <span id="pwm-code-b" className="num">
                    {'220'}
                  </span>
                </mark>
                {'); '}
                <span className="cm">{`// ขา ${notes[2]} คุมสีน้ำเงิน (B)`}</span>
                {'\n'}
              </pre>
            </div>
          </div>
          <div className="pwm-wave">
            <Waves />
          </div>
        </div>
      </div>
    </>
  );
}

const WAVES_LABEL = 'กราฟคลื่น PWM แสดงความกว้างช่วงเปิดไฟของสีแดง เขียว น้ำเงิน';

// demos/sensors.js writes each path in the 460 x 220 Uno drawing (x 82–394, 30 tall).
// The rows are stretched to full width here, so the script and its numbers stay shared.
const ESP_ROWS = [
  { key: 'r', name: 'R · D1', base: 54, pct: '0%', text: '#fca5a5', line: '#ef4444', d: 'M82 54 H394' },
  { key: 'g', name: 'G · D2', base: 122, pct: '55%', text: '#6ee7b7', line: '#10b981', d: 'M82 122 V92 H125 V122 H160 V92 H203 V122 H238 V92 H281 V122 H316 V92 H359 V122 H394' },
  { key: 'b', name: 'B · D5', base: 190, pct: '86%', text: '#7dd3fc', line: '#38bdf8', d: 'M82 190 V160 H149 V190 H160 V160 H227 V190 H238 V160 H305 V190 H316 V160 H383 V190 H394' },
];
function EspWaves() {
  return (
    <svg viewBox="0 0 460 392" role="img" aria-label={WAVES_LABEL}>
      <rect width="460" height="392" rx="22" fill="var(--md-inverse-surface)" />
      {ESP_ROWS.map(({ key, name, base, pct, text, line, d }, i) => (
        <g key={key}>
          <text x="24" y={42 + i * 120} fill={text} fontFamily="var(--mono)" fontSize="20" fontWeight="700">
            {name}
          </text>
          <text id={'pwm-pct-' + key} x="436" y={42 + i * 120} fill={text} fontFamily="var(--mono)" fontSize="20" fontWeight="700" textAnchor="end">
            {pct}
          </text>
          <g transform={`translate(24 ${114 + i * 120}) scale(1.32 1.8) translate(-82 ${-base})`} fill="none" strokeLinejoin="round">
            <path d={`M82 ${base} H394`} stroke="var(--md-inverse-on-surface)" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path id={'pwm-wave-' + key} d={d} stroke={line} strokeWidth="4" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      ))}
    </svg>
  );
}

function UnoWaves() {
  return (
    <svg
      viewBox="0 0 460 220"
      role="img"
      aria-label="กราฟคลื่น PWM แสดงความกว้างช่วงเปิดไฟของสีแดง เขียว น้ำเงิน"
    >
      <rect x="4" y="4" width="452" height="212" rx="12" fill="#0b192c" />
      {/*  R row  */}
      <text x="18" y="44" fill="#fca5a5" fontFamily="var(--mono)" fontSize="13" fontWeight="700">
        R (~9)
      </text>
      <text
        id="pwm-pct-r"
        x="442"
        y="44"
        fill="#fca5a5"
        fontFamily="var(--mono)"
        fontSize="12.5"
        textAnchor="end"
      >
        0%
      </text>
      <line x1="82" y1="54" x2="394" y2="54" stroke="#1e293b" strokeWidth="2" />
      <path
        id="pwm-wave-r"
        d="M82 54 H394"
        fill="none"
        stroke="#ef4444"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/*  G row  */}
      <text x="18" y="112" fill="#6ee7b7" fontFamily="var(--mono)" fontSize="13" fontWeight="700">
        G (~10)
      </text>
      <text
        id="pwm-pct-g"
        x="442"
        y="112"
        fill="#6ee7b7"
        fontFamily="var(--mono)"
        fontSize="12.5"
        textAnchor="end"
      >
        55%
      </text>
      <line x1="82" y1="122" x2="394" y2="122" stroke="#1e293b" strokeWidth="2" />
      <path
        id="pwm-wave-g"
        d="M82 122 V92 H125 V122 H160 V92 H203 V122 H238 V92 H281 V122 H316 V92 H359 V122 H394"
        fill="none"
        stroke="#10b981"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/*  B row  */}
      <text x="18" y="180" fill="#7dd3fc" fontFamily="var(--mono)" fontSize="13" fontWeight="700">
        B (~11)
      </text>
      <text
        id="pwm-pct-b"
        x="442"
        y="180"
        fill="#7dd3fc"
        fontFamily="var(--mono)"
        fontSize="12.5"
        textAnchor="end"
      >
        86%
      </text>
      <line x1="82" y1="190" x2="394" y2="190" stroke="#1e293b" strokeWidth="2" />
      <path
        id="pwm-wave-b"
        d="M82 190 V160 H149 V190 H160 V160 H227 V190 H238 V160 H305 V190 H316 V160 H383 V190 H394"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
