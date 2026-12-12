export const meta = { act: 'บทที่ 1 · ไฟฟ้าพื้นฐาน' };
export default function CircuitPath() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 1 · ไฟฟ้าพื้นฐาน
        </span>
        <span className="time-tag">4 นาที</span>
      </div>
      <h1 id="heading-circuit-path">ไฟติดต้องครบรอบ และทำไม LED ต้องคั่น R 220 Ω?</h1>
      <div className="body">
        <div className="grid-2-left">
          <div style={{ display: 'grid', gap: '0.68cqw' }}>
            <div className="card card-accent">
              <h2>1. ไฟฟ้าเหมือน "น้ำในท่อวน"</h2>
              <p style={{ fontSize: '0.86em', color: 'var(--ink-soft)' }}>
                ไฟไหลออกจากขา <code>D8</code> ผ่านหลอด LED แล้ว
                <strong>
                  ต้องมีทางไหลกลับลง <code>GND</code> ให้ครบรอบ
                </strong>{' '}
                ถ้าสายขาดแม้แต่เส้นเดียว น้ำหยุดไหล → ไฟดับทันที
              </p>
            </div>
            <div className="card card-amber">
              <h2>
                2. ตัวต้านทาน <code>220 Ω</code> = ตัวเบรกกระแส
              </h2>
              <p style={{ fontSize: '0.86em', color: 'var(--ink-soft)' }}>
                บอร์ดจ่ายไฟแรง <code>5V</code> แต่หลอด LED จิ๋วรับได้แค่ ~2V (ไม่เกิน 20 mA)
                <br />
                คั่น
                <code>220 Ω</code> ไว้ช่วยเบรกไฟให้เหลือ <code>~13.6 mA</code> → สว่างสวยและหลอดไม่ขาด!
              </p>
            </div>
            <div className="callout">
              <div>
                <strong>เช็กขั้ว LED ทุกครั้ง:</strong> <strong>ขายาว (+)</strong> รับไฟจากบอร์ด ·
                <strong>ขาสั้น (−)</strong> ต่อลง <code>GND</code>
              </div>
            </div>
          </div>
          <div className="diagram-box" id="circuit-sim">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.5cqw',
                gap: '0.6em',
                flexWrap: 'wrap',
              }}
            >
              <strong id="circuit-status-text" style={{ color: 'var(--emerald)', fontSize: '0.88em' }}>
                วงจรครบ · ไฟไหลครบรอบ → LED ติด
              </strong>
              <div className="seg-group">
                <button type="button" className="seg-btn active" data-circuit-mode="closed">
                  ต่อ GND ครบ
                </button>
                <button type="button" className="seg-btn" data-circuit-mode="open">
                  ลองถอดสาย GND
                </button>
              </div>
            </div>
            <svg
              viewBox="0 0 520 275"
              role="img"
              aria-label="วงจรไฟครบรอบจาก D8 ผ่านตัวต้านทาน 220 โอห์ม เข้าขายาว LED ออกขาสั้นกลับ GND"
            >
              <rect
                x="6"
                y="6"
                width="508"
                height="263"
                rx="14"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth="1.5"
              />
              {/*  Base wire track  */}
              <path
                d="M104 102 H174 M262 102 H356 M404 102 H466 V214 H104"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/*  Animated flow wire with clear direction  */}
              <g id="ckt-flow">
                <path d="M104 102 H174" className="flow-wire" markerEnd="url(#arr-teal)" />
                <path d="M262 102 H346" className="flow-wire" markerEnd="url(#arr-teal)" />
                <path d="M404 102 H466 V214 H116" className="flow-wire" markerEnd="url(#arr-teal)" />
                {/*  Moving electron/water-drop dots  */}
                <circle r="5" fill="#00878f">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M104 102 H466 V214 H104" />
                </circle>
                <circle r="5" fill="#00878f">
                  <animateMotion
                    dur="2.2s"
                    begin="0.73s"
                    repeatCount="indefinite"
                    path="M104 102 H466 V214 H104"
                  />
                </circle>
                <circle r="5" fill="#00878f">
                  <animateMotion
                    dur="2.2s"
                    begin="1.46s"
                    repeatCount="indefinite"
                    path="M104 102 H466 V214 H104"
                  />
                </circle>
              </g>
              {/*  Open-circuit break indicator  */}
              <g id="ckt-break" style={{ display: 'none' }}>
                <rect x="234" y="196" width="84" height="36" fill="#f8fafc" />
                <path
                  d="M258 198 L292 228 M292 198 L258 228"
                  stroke="#dc2626"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <text x="276" y="253" fill="#dc2626" fontSize="14" fontWeight="700" textAnchor="middle">
                  สาย GND หลุด! ทางกลับขาด → ไฟดับทันที
                </text>
              </g>
              {/*  Top label for direction  */}
              <text
                id="ckt-dir-lbl"
                x="285"
                y="34"
                fill="#005f66"
                fontSize="13.5"
                fontWeight="700"
                textAnchor="middle"
              >
                ไฟฟ้าไหลออกจาก D8 → ผ่าน 220 Ω → ผ่าน LED → วนกลับ GND
              </text>
              {/*  D8 pin  */}
              <rect x="26" y="80" width="80" height="44" rx="9" fill="#0f172a" />
              <text
                x="66"
                y="102"
                fill="#7dd3fc"
                fontFamily="var(--mono)"
                fontSize="17"
                fontWeight="700"
                textAnchor="middle"
              >
                D8
              </text>
              <text x="66" y="118" fill="#94a3b8" fontSize="10.5" textAnchor="middle">
                จ่ายไฟ 5V
              </text>
              {/*  220 Ohm Resistor with REAL color bands (Red-Red-Brown-Gold)  */}
              <rect
                x="174"
                y="84"
                width="88"
                height="36"
                rx="10"
                fill="#fde68a"
                stroke="#b45309"
                strokeWidth="2"
              />
              <rect x="188" y="85" width="7" height="34" fill="#dc2626" />
              <rect x="202" y="85" width="7" height="34" fill="#dc2626" />
              <rect x="216" y="85" width="7" height="34" fill="#78350f" />
              <rect x="238" y="85" width="6" height="34" fill="#ca8a04" />
              <text
                x="218"
                y="140"
                fill="#92400e"
                fontFamily="var(--mono)"
                fontSize="14"
                fontWeight="700"
                textAnchor="middle"
              >
                R 220 Ω
              </text>
              <text x="218" y="156" fill="#64748b" fontSize="11.5" textAnchor="middle">
                (ตัวเบรกกระแส)
              </text>
              {/*  REALISTIC LED dome + Long (+) and Short (-) legs!  */}
              <g id="ckt-led" className="led-active">
                {/*  Glow rays  */}
                <g id="ckt-led-rays" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round">
                  <line x1="380" y1="45" x2="380" y2="55" />
                  <line x1="348" y1="56" x2="356" y2="64" />
                  <line x1="412" y1="56" x2="404" y2="64" />
                </g>
                {/*  LED dome  */}
                <path
                  id="ckt-led-bulb"
                  d="M358 108 V84 A22 22 0 0 1 402 84 V108 Z"
                  fill="#fbbf24"
                  stroke="#d97706"
                  strokeWidth="2.5"
                />
                <rect x="353" y="106" width="54" height="8" rx="3" fill="#d97706" />
                {/*  Legs  */}
                <line x1="368" y1="114" x2="368" y2="146" stroke="#475569" strokeWidth="3.5" />
                <line x1="392" y1="114" x2="392" y2="134" stroke="#475569" strokeWidth="3.5" />
                <text x="358" y="162" fill="#dc2626" fontSize="12" fontWeight="700" textAnchor="middle">
                  ขายาว (+)
                </text>
                <text x="406" y="150" fill="#334155" fontSize="12" fontWeight="700" textAnchor="middle">
                  ขาสั้น (−)
                </text>
              </g>
              <text
                id="ckt-led-label"
                x="380"
                y="184"
                fill="#d97706"
                fontSize="16"
                fontWeight="700"
                textAnchor="middle"
              >
                LED ติดสว่าง!
              </text>
              {/*  GND pin  */}
              <rect x="26" y="192" width="80" height="44" rx="9" fill="#334155" />
              <text
                x="66"
                y="214"
                fill="#f8fafc"
                fontFamily="var(--mono)"
                fontSize="17"
                fontWeight="700"
                textAnchor="middle"
              >
                GND
              </text>
              <text x="66" y="230" fill="#cbd5e1" fontSize="10.5" textAnchor="middle">
                ทางกลับ (0V)
              </text>
              {/*  Bottom return hint  */}
              <text
                id="ckt-ok-lbl"
                x="285"
                y="250"
                fill="#059669"
                fontSize="13"
                fontWeight="700"
                textAnchor="middle"
              >
                ทางกลับถึง GND ครบวงจร → กระแส ~13.6 mA (ปลอดภัย หลอดไม่ขาด)
              </text>
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
