export const meta = { act: 'บทที่ 5 · 2 แบบการทำงานของ Wi-Fi' };
export default function EspModes() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 5 · 2 แบบการทำงานของ Wi-Fi
        </span>
        <span className="time-tag">3 นาที</span>
      </div>
      <h1 id="heading-esp-modes">ทำไมดูกราฟและส่งโค้ดได้ ทั้งที่ไม่มีเน็ต?</h1>
      <div className="body">
        <div className="diagram-box" style={{ padding: '0.9cqw' }}>
          <svg
            viewBox="0 0 840 264"
            role="img"
            aria-label="2 บทบาทของ ESP8266: แบบที่ 1 ปล่อย Wi-Fi เองให้มือถือต่อตรง แบบที่ 2 ส่งค่าผ่าน Wi-Fi ห้องขึ้นจอใหญ่"
          >
            <rect x="4" y="4" width="832" height="256" rx="14" fill="#0b192c" />
            {/*  Mode 1: Direct Wi-Fi (SoftAP)  */}
            <rect
              x="18"
              y="18"
              width="804"
              height="106"
              rx="12"
              fill="rgba(0,135,143,.12)"
              stroke="#1e3a5f"
              strokeWidth="1.5"
            />
            <text x="34" y="40" fill="#7dd3fc" fontSize="14" fontWeight="700">
              แบบที่ 1 (LAB 5–7) · บอร์ดปล่อย Wi-Fi เอง (SoftAP) — ไม่ต้องมีอินเทอร์เน็ตก็โชว์ได้!
            </text>
            {/*  Board box  */}
            <rect
              x="34"
              y="52"
              width="212"
              height="58"
              rx="10"
              fill="#12263f"
              stroke="#00878f"
              strokeWidth="2.2"
            />
            <text x="140" y="75" fill="#fff" fontSize="15" fontWeight="700" textAnchor="middle">
              บอร์ด ESP8266 ของเรา
            </text>
            <text x="140" y="96" fill="#6ee7b7" fontFamily="var(--mono)" fontSize="11.5" textAnchor="middle">
              ปล่อย Wi-Fi: ComCamp_T01
            </text>
            {/*  2-way arrows with arrowheads  */}
            <path d="M254 70 H392" className="flow-wire" markerEnd="url(#arr-teal)" />
            <path d="M398 92 H260" className="flow-wire amber" markerEnd="url(#arr-amber)" />
            <text x="326" y="63" fill="#7dd3fc" fontSize="11.5" fontWeight="700" textAnchor="middle">
              ส่งค่าเซนเซอร์ + กราฟ →
            </text>
            <text x="326" y="109" fill="#fbbf24" fontSize="11.5" fontWeight="700" textAnchor="middle">
              ← กดสั่งไฟ/เสียงกลับมา
            </text>
            {/*  Phone box  */}
            <rect
              x="404"
              y="52"
              width="206"
              height="58"
              rx="10"
              fill="#12263f"
              stroke="#f59e0b"
              strokeWidth="2.2"
            />
            <text x="507" y="75" fill="#fff" fontSize="15" fontWeight="700" textAnchor="middle">
              มือถือเราต่อ Wi-Fi บอร์ด
            </text>
            <text x="507" y="96" fill="#fde68a" fontFamily="var(--mono)" fontSize="11.5" textAnchor="middle">
              เปิดหน้าเว็บ 192.168.4.1
            </text>
            {/*  Benefit pill  */}
            <rect
              x="626"
              y="52"
              width="180"
              height="58"
              rx="10"
              fill="#064e3b"
              stroke="#10b981"
              strokeWidth="1.6"
            />
            <text x="716" y="76" fill="#a7f3d0" fontSize="13.5" fontWeight="700" textAnchor="middle">
              ออฟไลน์ 100%
            </text>
            <text x="716" y="96" fill="#d1fae5" fontSize="11.5" textAnchor="middle">
              เน็ตเวทีล่มก็ยังโชว์ได้
            </text>
            {/*  Mode 2: Send to Classroom Wall  */}
            <rect
              x="18"
              y="138"
              width="804"
              height="108"
              rx="12"
              fill="rgba(16,185,129,.1)"
              stroke="#1e3a5f"
              strokeWidth="1.5"
            />
            <text x="34" y="160" fill="#6ee7b7" fontSize="14" fontWeight="700">
              แบบที่ 2 (ภาคเสริม) · บอร์ดเกาะ Wi-Fi ห้อง แล้วส่งค่าขึ้นจอใหญ่พร้อมกันทุกทีม!
            </text>
            {/*  Board box  */}
            <rect
              x="34"
              y="172"
              width="212"
              height="58"
              rx="10"
              fill="#12263f"
              stroke="#10b981"
              strokeWidth="2.2"
            />
            <text x="140" y="195" fill="#fff" fontSize="15" fontWeight="700" textAnchor="middle">
              บอร์ดทุกทีม (T01–T10)
            </text>
            <text x="140" y="216" fill="#7dd3fc" fontSize="12" textAnchor="middle">
              กดปุ่ม D6 เพื่อส่งค่าทันที
            </text>
            {/*  Arrow 1  */}
            <path
              d="M254 201 H392"
              className="flow-wire"
              style={{ stroke: '#10b981' }}
              markerEnd="url(#arr-green)"
            />
            <text x="324" y="191" fill="#6ee7b7" fontSize="11.5" fontWeight="700" textAnchor="middle">
              ส่งข้อมูลผ่าน Wi-Fi ห้อง →
            </text>
            {/*  Cloud / Google Sheets  */}
            <rect
              x="404"
              y="172"
              width="184"
              height="58"
              rx="10"
              fill="#12263f"
              stroke="#38bdf8"
              strokeWidth="2.2"
            />
            <text x="496" y="195" fill="#fff" fontSize="15" fontWeight="700" textAnchor="middle">
              Google Sheets
            </text>
            <text x="496" y="216" fill="#94a3b8" fontSize="11.5" textAnchor="middle">
              เก็บตารางค่าของทุกทีม
            </text>
            {/*  Arrow 2  */}
            <path d="M594 201 H632" className="flow-wire amber" markerEnd="url(#arr-amber)" />
            {/*  Big Screen  */}
            <rect
              x="642"
              y="172"
              width="164"
              height="58"
              rx="10"
              fill="#12263f"
              stroke="#fbbf24"
              strokeWidth="2.2"
            />
            <text x="724" y="195" fill="#fde68a" fontSize="15" fontWeight="700" textAnchor="middle">
              จอใหญ่หน้าห้อง
            </text>
            <text x="724" y="216" fill="#cbd5e1" fontSize="11.5" textAnchor="middle">
              โชว์แข่งกันสดทุกทีม
            </text>
          </svg>
        </div>
        <div className="callout">
          <div>
            <strong>เช้านี้ใช้แบบที่ 1</strong> มือถือดูกราฟและสั่งไฟ ส่วนคอมส่งโค้ด OTA ไปที่บอร์ดผ่าน Wi-Fi ทีมเดียวกัน
          </div>
        </div>
      </div>
    </>
  );
}
