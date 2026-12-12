export const meta = { act: 'บทที่ 2 · ดูค่าแสงเป็นกราฟ' };
export default function SerialPlotter() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 2 · ดูค่าแสงเป็นกราฟ
        </span>
        <span className="time-tag">3 นาที</span>
      </div>
      <h1 id="heading-serial-plotter">ดูเลขวิ่งตาลาย? เปลี่ยนเป็นกราฟสดใน Serial Plotter</h1>
      <div className="body">
        <div className="grid-2-left">
          <div className="serial-box">
            <div className="serial-hdr">
              <span>Serial Monitor (ตัวเลขทีละบรรทัด)</span>
              <span>9600 baud</span>
            </div>
            <div className="serial-row">
              <span>#1</span>
              <span>810</span>
            </div>
            <div className="serial-row">
              <span>#2</span>
              <span>795</span>
            </div>
            <div className="serial-row">
              <span>#3</span>
              <span>806</span>
            </div>
            <div className="serial-row dim-zone">
              <span>#4 · มือบัง</span>
              <span>315</span>
            </div>
            <div className="serial-row dim-zone">
              <span>#5 · มือบัง</span>
              <span>243</span>
            </div>
            <div className="serial-row dim-zone">
              <span>#6 · มือบัง</span>
              <span>248</span>
            </div>
            <div className="serial-row">
              <span>#7 · เปิดมือ</span>
              <span>510</span>
            </div>
            <div className="serial-row">
              <span>#8 · เปิดมือ</span>
              <span>525</span>
            </div>
          </div>
          <div className="diagram-box">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.38cqw',
              }}
            >
              <strong style={{ fontSize: '0.88em', color: 'var(--teal-dark)' }}>
                Serial Plotter (เอาเลขฝั่งซ้ายมาวาดกราฟสด)
              </strong>
              <span style={{ font: '600 0.74em var(--mono)', color: 'var(--muted)' }}>
                Tools → Serial Plotter
              </span>
            </div>
            <svg viewBox="0 0 540 245" role="img" aria-label="กราฟค่าแสง 8 จุดดิ่งลงตอนมือบัง">
              <rect
                x="6"
                y="6"
                width="528"
                height="233"
                rx="12"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth="1.5"
              />
              <rect x="218" y="24" width="166" height="186" rx="6" fill="rgba(245,158,11,.14)" />
              <text x="301" y="44" fill="#b45309" fontSize="14" fontWeight="700" textAnchor="middle">
                ช่วงเอามือบังแสง
              </text>
              <line x1="54" y1="45" x2="514" y2="45" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="54" y1="115" x2="514" y2="115" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="54" y1="185" x2="514" y2="185" stroke="#e2e8f0" strokeDasharray="4 4" />
              <text x="46" y="50" fill="#64748b" fontFamily="var(--mono)" fontSize="13" textAnchor="end">
                800
              </text>
              <text x="46" y="120" fill="#64748b" fontFamily="var(--mono)" fontSize="13" textAnchor="end">
                500
              </text>
              <text x="46" y="190" fill="#64748b" fontFamily="var(--mono)" fontSize="13" textAnchor="end">
                200
              </text>
              <path
                className="draw-path"
                pathLength="1"
                d="M74 43 L132 47 L190 44 L248 158 L306 175 L364 174 L422 112 L480 109"
                fill="none"
                stroke="#00878f"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g fill="#00878f" stroke="#fff" strokeWidth="2.5">
                <circle cx="74" cy="43" r="6" />
                <circle cx="132" cy="47" r="6" />
                <circle cx="190" cy="44" r="6" />
                <circle cx="248" cy="158" r="6.5" fill="#ea580c" />
                <circle cx="306" cy="175" r="6.5" fill="#ea580c" />
                <circle cx="364" cy="174" r="6.5" fill="#ea580c" />
                <circle cx="422" cy="112" r="6" />
                <circle cx="480" cy="109" r="6" />
              </g>
              <text
                x="306"
                y="226"
                fill="#b45309"
                fontFamily="var(--mono)"
                fontSize="13"
                fontWeight="700"
                textAnchor="middle"
              >
                ต่ำสุด #5 (243)
              </text>
            </svg>
          </div>
        </div>
        <div className="reveal-bar" data-reveal="">
          <div>
            <span className="reveal-q">
              <strong>ทายก่อนลงมือ:</strong> โต๊ะริมหน้าต่างวัดแสงปกติได้ <code>750</code> แต่โต๊ะมุมห้องได้
              <code>420</code> ควรตั้งเลขเกณฑ์เปิดไฟเท่ากันไหม?
            </span>
            <span className="reveal-answer">→ ไม่ควร! ต้องดูเลขจริงจากโต๊ะตัวเองก่อนตั้งเกณฑ์เสมอ</span>
          </div>
          <button type="button" className="btn btn-ghost" data-reveal-btn="">
            เฉลย
          </button>
        </div>
      </div>
    </>
  );
}
