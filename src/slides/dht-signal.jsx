export const meta = { act: 'บทที่ 3 · วัดอุณหภูมิและความชื้น' };
export default function DhtSignal() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 3 · วัดอุณหภูมิและความชื้น
        </span>
        <span className="time-tag">3 นาที</span>
      </div>
      <h1 id="heading-dht-signal">โต๊ะริมหน้าต่างสว่างกว่า แล้วร้อนกว่าด้วยไหม?</h1>
      <div className="body">
        <div className="grid-2">
          <div className="card card-amber" style={{ display: 'grid', gap: '0.7cqw' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: '0', color: '#9a3412' }}>ตัวรับแสง LDR · ส่งแรงดันดิบ</h2>
              <span style={{ font: '700 0.74em var(--mono)', color: '#9a3412' }}>ขา A0</span>
            </div>
            <svg
              viewBox="0 0 420 120"
              role="img"
              aria-label="ตัวรับแสง LDR ส่งแรงดันต่อเนื่องเข้าขา A0 ได้เลขดิบ 0 ถึง 1023"
            >
              <rect x="2" y="2" width="416" height="116" rx="10" fill="#fff7ed" stroke="#fed7aa" />
              {/*  Mini LDR  */}
              <circle cx="50" cy="54" r="24" fill="#fde68a" stroke="#b45309" strokeWidth="2.2" />
              <path
                d="M39 44 l22 4 -18 5 18 5 -18 5 18 4"
                fill="none"
                stroke="#92400e"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <text x="50" y="96" fill="#9a3412" fontSize="12" fontWeight="700" textAnchor="middle">
                ตัวรับแสง LDR
              </text>
              {/*  Analog wave  */}
              <path
                d="M88 62 C132 24, 174 24, 214 58 C252 88, 294 34, 332 48"
                fill="none"
                stroke="#ea580c"
                strokeWidth="4"
                strokeLinecap="round"
                markerEnd="url(#arr-amber)"
              />
              <text
                x="210"
                y="102"
                fill="#9a3412"
                fontFamily="var(--mono)"
                fontSize="12.5"
                fontWeight="700"
                textAnchor="middle"
              >
                แรงดันขึ้นลงต่อเนื่อง → A0
              </text>
              {/*  Board pin  */}
              <rect x="342" y="34" width="62" height="36" rx="8" fill="#0f172a" />
              <text
                x="373"
                y="57"
                fill="#fbbf24"
                fontFamily="var(--mono)"
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
              >
                A0
              </text>
            </svg>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65em' }}>
              <span className="big-mono" style={{ color: '#9a3412' }}>
                520
              </span>
              <span style={{ fontSize: '0.84em', color: 'var(--muted)' }}>
                ได้เลขดิบ 0–1023 ไม่มีหน่วย ต้องเทียบเอง
              </span>
            </div>
          </div>
          <div className="card card-accent" style={{ display: 'grid', gap: '0.7cqw' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: '0', color: 'var(--teal-dark)' }}>กล่องฟ้า DHT11 · ส่งตัวเลขพร้อมหน่วย</h2>
              <span style={{ font: '700 0.74em var(--mono)', color: 'var(--teal)' }}>ขา D4</span>
            </div>
            <svg
              viewBox="0 0 420 120"
              role="img"
              aria-label="เซนเซอร์ DHT11 กล่องสีฟ้าส่งข้อมูลดิจิทัลพร้อมหน่วยเข้าขา D4"
            >
              <rect x="2" y="2" width="416" height="116" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
              {/*  Mini Blue DHT11  */}
              <rect
                x="22"
                y="22"
                width="54"
                height="62"
                rx="6"
                fill="#0284c7"
                stroke="#0369a1"
                strokeWidth="2"
              />
              <g fill="#bae6fd" opacity=".7">
                <rect x="30" y="32" width="14" height="8" rx="1" />
                <rect x="52" y="32" width="14" height="8" rx="1" />
                <rect x="30" y="46" width="14" height="8" rx="1" />
                <rect x="52" y="46" width="14" height="8" rx="1" />
                <rect x="30" y="60" width="14" height="8" rx="1" />
                <rect x="52" y="60" width="14" height="8" rx="1" />
              </g>
              <text x="49" y="102" fill="#0f766e" fontSize="12" fontWeight="700" textAnchor="middle">
                DHT11 กล่องฟ้า
              </text>
              {/*  Digital data line + packet bubble  */}
              <path d="M84 52 H334" className="flow-wire" markerEnd="url(#arr-teal)" />
              <rect
                x="128"
                y="28"
                width="166"
                height="34"
                rx="17"
                fill="#ffffff"
                stroke="#00878f"
                strokeWidth="2"
              />
              <text
                x="211"
                y="50"
                fill="#005f66"
                fontFamily="var(--mono)"
                fontSize="12.5"
                fontWeight="700"
                textAnchor="middle"
              >
                ส่งข้อมูล "29.0°C | 61%"
              </text>
              <text
                x="252"
                y="102"
                fill="#0f766e"
                fontFamily="var(--mono)"
                fontSize="12"
                fontWeight="700"
                textAnchor="middle"
              >
                DHT Library แปลจากขา D4 ให้เสร็จ
              </text>
              {/*  Board pin  */}
              <rect x="342" y="34" width="62" height="36" rx="8" fill="#0f172a" />
              <text
                x="373"
                y="57"
                fill="#7dd3fc"
                fontFamily="var(--mono)"
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
              >
                D4
              </text>
            </svg>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1em' }}>
              <span className="big-mono">29.0 °C</span>
              <span className="big-mono" style={{ fontSize: '1.65em', color: 'var(--ink-soft)' }}>
                61 %RH
              </span>
            </div>
          </div>
        </div>
        <div className="callout">
          <div>
            <strong>ข้อควรจำ 2 อย่างของ DHT11:</strong> อ่านค่าได้เร็วสุดทุก <strong>2 วินาที</strong> และควรเขียน
            <code>if (isnan(temp))</code> เช็กไว้เสมอ (ถ้าสายหลุดจะได้ขึ้นเตือน ไม่ค้าง)
          </div>
        </div>
      </div>
    </>
  );
}
