export const meta = { act: 'ภาคเสริม · ส่งค่าขึ้นจอใหญ่', codeFile: 'Lab07_ESP8266_Cloud_Telemetry.ino' };
export default function Lab7Telemetry({ mission }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          ภาคเสริม · ส่งค่าขึ้นจอใหญ่
        </span>
        {mission}
        <span className="time-tag">45 นาที</span>
      </div>
      <h1 id="heading-lab7-telemetry">ภาคเสริม · ทีมไหนกำลังบังแสง? ส่งคำใบ้ขึ้นจอใหญ่</h1>
      <div className="body">
        <div className="grid-2-wide">
          <div style={{ display: 'grid', gap: '0.65cqw' }}>
            <div className="card card-accent">
              <h2>ใช้วงจร 5 ขาเดิมจาก LAB 6 (ไม่ต้องรื้อสาย!)</h2>
              <p style={{ fontSize: '0.84em', color: 'var(--ink-soft)' }}>
                <code>D5=DHT11</code> · <code>A0=LDR (3V3)</code> · <code>D6=ปุ่มกดส่งค่า</code> ·
                <code>D7=LED ยืนยัน</code> · <code>D2=เสียงปี๊บเมื่อส่งผ่าน</code>
              </p>
            </div>
            <pre className="snippet" style={{ fontSize: '0.73em' }}>
              <span className="cm">{'// เปิดไฟล์ Cloud Telemetry แล้วแก้แค่ 4 บรรทัดนี้ก่อนกด Upload:'}</span>
              {'\n'}
              <span className="kw">{'const char'}</span>
              {'* WIFI_SSID = '}
              <span className="str">{'"TA_HOTSPOT"'}</span>
              {';  '}
              <span className="cm">{'// ชื่อ Wi-Fi ห้อง'}</span>
              {'\n'}
              <span className="kw">{'const char'}</span>
              {'* WIFI_PASS = '}
              <span className="str">{'"mju25700"'}</span>
              {';    '}
              <span className="cm">{'// รหัส Wi-Fi ห้อง'}</span>
              {'\n'}
              <span className="kw">{'const char'}</span>
              {'* TEAM_ID   = '}
              <span className="str">{'"TEAM_01"'}</span>
              {';     '}
              <span className="cm">{'// เปลี่ยนเป็นเลขทีมเรา!'}</span>
              {'\n'}
              <span className="kw">{'const char'}</span>
              {'* GAS_URL   = '}
              <span className="str">{'"https://script.google.com/.../exec"'}</span>
              {';'}
            </pre>
            <div className="callout pass">
              <div>
                <strong>ส่งสองรอบ</strong> ทุกโต๊ะกด D6 ส่งค่าตั้งต้น จากนั้นให้หนึ่งทีมแอบบัง LDR แล้วทุกทีมส่งซ้ำ โต๊ะไหนเปลี่ยนไป?
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '0.68cqw' }}>
            <div className="card card-amber">
              <h2>3 วิธีส่งค่าหน้างาน (ไม่ต้องอัปโหลดใหม่)</h2>
              <ol className="steps" style={{ fontSize: '0.85em', marginTop: '0.3em' }}>
                <li>
                  <strong>
                    กดปุ่ม <code>D6</code> บนบอร์ด
                  </strong>{' '}
                  → ส่งค่าขึ้นจอใหญ่ทันที!
                </li>
                <li>
                  <strong>
                    พิมพ์ชื่อจุดวัดใน Serial (<code>115200</code>)
                  </strong>{' '}
                  เช่น <code>Window</code> แล้วกด Enter → เปลี่ยนชื่อโซนและส่งเลย
                </li>
                <li>
                  <strong>ส่งอัตโนมัติทุก 15 วินาที</strong>
                </li>
              </ol>
            </div>
            <div className="callout amber">
              <div>
                <strong>เคล็ดลับวันนำเสนอ (วันที่ 3):</strong> ถ้าบอร์ดหลุด Wi-Fi ให้บังแสงดูไฟ D7 เปิดที่ ≤ 300 ปิดที่ ≥ 400
                ถ้าจะใช้เว็บมือถือ ให้อัปโหลด LAB 6 อีกครั้ง
              </div>
            </div>
            <div className="wire-actions">
              <button
                type="button"
                className="code-trigger"
                data-open-code="Lab07_ESP8266_Cloud_Telemetry.ino"
              >
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>เปิดดูโค้ดเต็ม Lab07_ESP8266_Cloud_Telemetry.ino</span>
                <kbd>C</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
