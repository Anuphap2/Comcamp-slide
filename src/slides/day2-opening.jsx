export const meta = { act: 'วันที่ 2 เช้า · บอร์ดมี Wi-Fi (ESP8266)', className: 'dark-slide cover-hero' };
export default function Day2Opening() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          วันที่ 2 เช้า · บอร์ดมี Wi-Fi (ESP8266)
        </span>
        <span className="time-tag">เช้า 3 LAB (08.45–12.00) · บ่ายงานกลุ่ม</span>
      </div>
      <h1 id="heading-day2-opening">
        เมื่อวานต้องยืนดูที่โต๊ะ
        <br />
        วันนี้ดูจากมือถือได้ไหม?
      </h1>
      <div className="body">
        <p className="cover-lead">
          เปิดภาพที่จดไว้เมื่อวาน เลือกจุดวางตัวรับแสง แล้วย้ายกติกาของเราไปใช้กับ <strong>NodeMCU ESP8266</strong>
        </p>
        <div className="grid-3" style={{ marginTop: '0.5cqw' }}>
          <div className="card">
            <span style={{ font: '700 0.75em var(--mono)', color: '#7dd3fc' }}>08.45–09.50 · LAB 5</span>
            <h2 style={{ marginTop: '0.22em' }}>ส่งรหัสลับผ่านกราฟแสง</h2>
            <p style={{ fontSize: '0.8em', color: 'var(--dark-muted)' }}>
              ต่อมือถือเข้า Wi-Fi ของบอร์ด (<code>192.168.4.1</code>) แล้วดูกราฟแสงสดบนหน้าจอ โดยไม่ต้องมีอินเทอร์เน็ต
            </p>
          </div>
          <div className="card">
            <span style={{ font: '700 0.75em var(--mono)', color: '#fbbf24' }}>10.00–10.55 · LAB 6</span>
            <h2 style={{ marginTop: '0.22em' }}>จับคู่คุมไฟและเสียงบนเวที</h2>
            <p style={{ fontSize: '0.8em', color: 'var(--dark-muted)' }}>
              กดปุ่ม <code>D6</code> บนบอร์ดแล้วจอมือถือเปลี่ยนตามทันที + ลากหรี่ไฟและกดเรียกลำโพงจากมือถือได้
            </p>
          </div>
          <div className="card">
            <span style={{ font: '700 0.75em var(--mono)', color: '#6ee7b7' }}>11.00–11.55 · LAB 7</span>
            <h2 style={{ marginTop: '0.22em' }}>เปลี่ยนค่าเริ่มต้นผ่าน Wi-Fi</h2>
            <p style={{ fontSize: '0.8em', color: 'var(--dark-muted)' }}>
              ส่งโค้ด v2 ไปที่โต๊ะด้วย OTA แล้วให้เพื่อนตรวจว่าเปิดเครื่องใหม่ ไฟยังเริ่มที่ 30% ไหม
            </p>
          </div>
        </div>
        <div className="callout" style={{ marginTop: '0.2cqw' }}>
          <div>
            <strong>บ่าย 13.15–16.30 น.:</strong> แยกกลุ่มเลือกโจทย์ · ต่อต้นแบบ · ทดสอบ · ทำสไลด์ 5 หน้าและซ้อม
            เตรียมนำเสนอเช้าวันที่ 3
          </div>
        </div>
      </div>
    </>
  );
}
