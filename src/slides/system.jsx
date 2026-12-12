export const meta = { act: 'บทที่ 1 · บอร์ดทำงานยังไง?' };
export default function System() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 1 · บอร์ดทำงานยังไง?
        </span>
        <span className="time-tag">3 นาที</span>
      </div>
      <h1 id="heading-system">ถ้าเราเป็นคนสั่งไฟเอง บอร์ดต้องฟังอะไรบ้าง?</h1>
      <div className="body">
        <div className="ipo-stage" id="ipo-demo">
          <div className="ipo-node" id="ipo-1">
            <svg className="ipo-art" viewBox="0 0 120 74" aria-hidden="true">
              <rect
                x="26"
                y="34"
                width="68"
                height="28"
                rx="7"
                fill="#e2e8f0"
                stroke="#475569"
                strokeWidth="2.2"
              />
              <rect
                id="ipo-btn-cap"
                x="42"
                y="18"
                width="36"
                height="20"
                rx="5"
                fill="#ea580c"
                stroke="#9a3412"
                strokeWidth="2"
              />
              <path
                d="M60 4 V13 M54 9 L60 15 L66 9"
                fill="none"
                stroke="#00878f"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="ipo-tag">1 · INPUT (รับค่าเข้า)</span>
            <strong>กดปุ่มที่ขา D2</strong>
            <span id="ipo-sub-1">รอรับสัญญาณจากนิ้วเรา</span>
          </div>
          <svg className="ipo-arrow" id="ipo-arr-1" viewBox="0 0 68 38" aria-hidden="true">
            <path d="M4 19 H56 M46 9 L58 19 L46 29" />
          </svg>
          <div className="ipo-node" id="ipo-2">
            <svg className="ipo-art" viewBox="0 0 140 74" aria-hidden="true">
              <rect
                x="18"
                y="14"
                width="104"
                height="46"
                rx="9"
                fill="#0f172a"
                stroke="#00878f"
                strokeWidth="2.4"
              />
              <text
                x="70"
                y="34"
                fill="#7dd3fc"
                fontFamily="var(--mono)"
                fontSize="11.5"
                fontWeight="700"
                textAnchor="middle"
              >
                ถ้ากดปุ่ม?
              </text>
              <text
                id="ipo-cpu-txt"
                x="70"
                y="51"
                fill="#94a3b8"
                fontFamily="var(--mono)"
                fontSize="10.5"
                fontWeight="700"
                textAnchor="middle"
              >
                รอเช็ก...
              </text>
              <g stroke="#64748b" strokeWidth="3">
                <line x1="10" y1="26" x2="18" y2="26" />
                <line x1="10" y1="48" x2="18" y2="48" />
                <line x1="122" y1="26" x2="130" y2="26" />
                <line x1="122" y1="48" x2="130" y2="48" />
              </g>
            </svg>
            <span className="ipo-tag">2 · PROCESS (สมองคิด)</span>
            <strong>บอร์ดเช็กเงื่อนไข</strong>
            <span id="ipo-sub-2">ถ้ากดจริง → สั่งเปิดไฟ+เสียง</span>
          </div>
          <svg className="ipo-arrow" id="ipo-arr-2" viewBox="0 0 68 38" aria-hidden="true">
            <path d="M4 19 H56 M46 9 L58 19 L46 29" />
          </svg>
          <div className="ipo-node" id="ipo-3">
            <svg className="ipo-art" viewBox="0 0 130 74" aria-hidden="true">
              {/*  LED  */}
              <path
                id="ipo-led-dome"
                d="M22 46 V30 A14 14 0 0 1 50 30 V46 Z"
                fill="#cbd5e1"
                stroke="#64748b"
                strokeWidth="2"
              />
              <line x1="30" y1="46" x2="30" y2="62" stroke="#475569" strokeWidth="2.5" />
              <line x1="42" y1="46" x2="42" y2="56" stroke="#475569" strokeWidth="2.5" />
              {/*  Buzzer  */}
              <circle
                id="ipo-buz-body"
                cx="92"
                cy="36"
                r="18"
                fill="#334155"
                stroke="#64748b"
                strokeWidth="2"
              />
              <circle cx="92" cy="36" r="5" fill="#94a3b8" />
              <g
                id="ipo-sound-waves"
                opacity="0"
                stroke="#ea580c"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              >
                <path d="M114 26 A14 14 0 0 1 114 46" />
                <path d="M120 20 A20 20 0 0 1 120 52" />
              </g>
            </svg>
            <span className="ipo-tag">3 · OUTPUT (สั่งงานออก)</span>
            <strong>ไฟติด + ลำโพงร้อง</strong>
            <span id="ipo-sub-3">ขา D8 เปิด LED · ขา D11 ร้องปี๊บ</span>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.2cqw',
            flexWrap: 'wrap',
          }}
        >
          <div className="callout" style={{ flex: '1' }}>
            <div>
              <strong>จำสูตรนี้ไว้ใช้ทั้งค่าย:</strong> ทุกโปรเจกต์คือ <strong>รับ → คิด → สั่ง</strong> เปลี่ยนแค่ตัวรับ (ปุ่ม /
              แสง / อากาศ) กับตัวแสดงผล (ไฟ / เสียง / มือถือ / จอใหญ่)
            </div>
          </div>
          <button type="button" className="btn btn-amber" id="ipo-trigger-btn">
            ลองกดปุ่มดูสัญญาณวิ่ง!
          </button>
        </div>
      </div>
    </>
  );
}
