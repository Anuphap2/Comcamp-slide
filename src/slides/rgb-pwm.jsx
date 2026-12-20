export const meta = { act: 'บทที่ 2 · หรี่ไฟและผสมสี (PWM)' };
export default function RgbPwm() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 2 · หรี่ไฟและผสมสี (PWM)
        </span>
        <span className="time-tag">4 นาที</span>
      </div>
      <h1 id="heading-rgb-pwm">หรี่ไฟและผสมสี RGB ด้วยการเปิด–ปิดไวมาก (PWM)</h1>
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
              <pre className="snippet">
                <span className="fn">{'analogWrite'}</span>
                {'('}
                <span className="num">{'9'}</span>
                {',  '}
                <mark className="code-mark">
                  <span id="pwm-code-r" className="num">
                    {'0'}
                  </span>
                </mark>
                {');   '}
                <span className="cm">{'// ขา ~9  คุมสีแดง (R)'}</span>
                {'\n'}
                <span className="fn">{'analogWrite'}</span>
                {'('}
                <span className="num">{'10'}</span>
                {', '}
                <mark className="code-mark">
                  <span id="pwm-code-g" className="num">
                    {'140'}
                  </span>
                </mark>
                {'); '}
                <span className="cm">{'// ขา ~10 คุมสีเขียว (G)'}</span>
                {'\n'}
                <span className="fn">{'analogWrite'}</span>
                {'('}
                <span className="num">{'11'}</span>
                {', '}
                <mark className="code-mark">
                  <span id="pwm-code-b" className="num">
                    {'220'}
                  </span>
                </mark>
                {'); '}
                <span className="cm">{'// ขา ~11 คุมสีน้ำเงิน (B)'}</span>
                {'\n'}
              </pre>
            </div>
          </div>
          <div className="pwm-wave">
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
          </div>
        </div>
      </div>
    </>
  );
}
