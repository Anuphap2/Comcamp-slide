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
        <div className="grid-2 dht-stage">
          <div className="dht-tile">
            <div className="dht-head">
              <h2>LDR</h2>
              <span className="dht-pin">ขา A0</span>
            </div>
            <svg
              viewBox="0 0 420 160"
              role="img"
              aria-label="ตัวรับแสง LDR ส่งแรงดันต่อเนื่องเข้าขา A0 ได้เลขดิบ 0 ถึง 1023"
            >
              <rect className="dht-pane" x="0" y="0" width="420" height="160" rx="22" />
              <g data-keep="ldr" transform="translate(64 80) scale(1.55) translate(-56 -55)">
              <circle cx="56" cy="55" r="27" fill="#fde68a" stroke="#b45309" strokeWidth="2.4" />
              <path
                d="M44 44 l24 5 -20 6 20 6 -20 6 20 4"
                fill="none"
                stroke="#92400e"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              </g>
              <path
                className="dht-wave"
                d="M122 88 C158 36, 194 36, 228 82 C260 124, 296 58, 328 74"
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
                markerEnd="url(#arr-amber)"
              />
              <g data-keep="pin-a0">
                <rect className="dht-chip" x="342" y="57" width="64" height="46" rx="14" />
                <text className="dht-chip-text" x="374" y="87" fontFamily="var(--mono)" fontSize="19" fontWeight="700" textAnchor="middle">
                  A0
                </text>
              </g>
            </svg>
            <div className="dht-read">
              <span className="big-mono">520</span>
              <span className="dht-unit">0–1023</span>
            </div>
          </div>
          <div className="dht-tile">
            <div className="dht-head">
              <h2>DHT11 กล่องฟ้า</h2>
              <span className="dht-pin">ขา D4</span>
            </div>
            <svg
              viewBox="0 0 420 160"
              role="img"
              aria-label="เซนเซอร์ DHT11 กล่องสีฟ้าส่งข้อมูลดิจิทัลพร้อมหน่วยเข้าขา D4"
            >
              <rect className="dht-pane" x="0" y="0" width="420" height="160" rx="22" />
              <g transform="translate(57 80) scale(1.45) translate(-51 -52)">
              <rect x="24" y="20" width="54" height="64" rx="8" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
              <g fill="#bae6fd" opacity=".7">
                <rect x="32" y="30" width="14" height="8" rx="1" />
                <rect x="54" y="30" width="14" height="8" rx="1" />
                <rect x="32" y="45" width="14" height="8" rx="1" />
                <rect x="54" y="45" width="14" height="8" rx="1" />
                <rect x="32" y="60" width="14" height="8" rx="1" />
                <rect x="54" y="60" width="14" height="8" rx="1" />
              </g>
              </g>
              <path d="M106 80 H328" className="flow-wire" markerEnd="url(#arr-teal)" />
              <rect className="dht-packet" x="134" y="55" width="172" height="50" rx="25" />
              <text className="dht-packet-text" x="220" y="86" fontFamily="var(--mono)" fontSize="17" fontWeight="700" textAnchor="middle">
                "29.0°C | 61%"
              </text>
              <g data-keep="pin-d4">
                <rect className="dht-chip" x="342" y="57" width="64" height="46" rx="14" />
                <text className="dht-chip-text" x="374" y="87" fontFamily="var(--mono)" fontSize="19" fontWeight="700" textAnchor="middle">
                  D4
                </text>
              </g>
            </svg>
            <div className="dht-read">
              <span className="big-mono">29.0 °C</span>
              <span className="big-mono dht-read-2">61 %RH</span>
            </div>
            <p className="dht-cue">ถี่สุดอ่านได้ทุก 2 วินาที</p>
          </div>
        </div>
      </div>
    </>
  );
}
