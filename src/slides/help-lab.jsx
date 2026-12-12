export const meta = { act: 'ภาคอ้างอิง · เปิดค้างระหว่างทำ LAB' };
export default function HelpLab() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill ref-pill">
          <span className="act-dot" />
          ภาคอ้างอิง · เปิดค้างระหว่างทำ LAB
        </span>
        <span className="time-tag">เช็กเองก่อนเรียก TA</span>
      </div>
      <h1 id="heading-help-lab">ติดปัญหา? ลองเช็ก 6 อาการฮิตนี้ก่อนเรียกพี่ TA</h1>
      <div className="body">
        <div className="diag-grid">
          <div className="diag-card">
            <strong>1. หาพอร์ต COM ไม่เจอ / อัปโหลดไม่เข้า</strong>
            <span>เช็กว่าสาย USB เสียบแน่นและส่งข้อมูลได้ (ไม่ใช่สายชาร์จอย่างเดียว) แล้วลองสลับช่อง USB</span>
          </div>
          <div className="diag-card">
            <strong>2. Serial Monitor ขึ้นภาษาต่างดาว</strong>
            <span>
              ปรับความเร็วมุมขวาล่างให้ตรงบอร์ด:{' '}
              <strong>
                Uno ใช้ <code>9600</code>
              </strong>{' '}
              ·
              <strong>
                ESP8266 ใช้ <code>115200</code>
              </strong>
            </span>
          </div>
          <div className="diag-card">
            <strong>3. อ่านค่า DHT11 ไม่ได้ (ขึ้น ERROR / nan)</strong>
            <span>
              พลิกดูตัวหนังสือ <code>VCC / DATA / GND</code> บนโมดูลว่าเสียบสายสลับตำแหน่งหรือหลวมหรือไม่
            </span>
          </div>
          <div className="diag-card">
            <strong>4. หลอด LED ไม่ติด หรือสี RGB กลับด้าน</strong>
            <span>
              เช็กขายาว (+)/ขาสั้น (−), สาย <code>GND</code> ลงรางลบครบไหม และลองสลับค่า
              <code>IS_COMMON_ANODE</code> ใน LAB 2
            </span>
          </div>
          <div className="diag-card">
            <strong>5. มือถือต่อ Wi-Fi บอร์ดแล้วเว็บไม่เด้ง (LAB 5–6)</strong>
            <span>
              ปิดเน็ตมือถือ (4G/5G) ชั่วคราว แล้วเปิดเบราว์เซอร์พิมพ์ <code>http://192.168.4.1</code> ตรง ๆ
            </span>
          </div>
          <div className="diag-card">
            <strong>6. เข้า /update ไม่ได้ (LAB 7)</strong>
            <span>ต่อคอมเข้า Wi-Fi ทีม เช็กว่าเป็น v1 ส่ง ? ที่ 115200 เพื่อดูรหัสล่าสุด ถ้าเป็น v2 จะปิดหน้าอัปเดตแล้ว</span>
          </div>
        </div>
      </div>
    </>
  );
}
