export const meta = { act: 'LAB 7 · วันที่ 2 เช้า · OTA ผ่าน Wi-Fi', codeFile: 'Lab06_ESP8266_Digital_Twin.ino' };
export default function OtaDemo({ mission }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          LAB 7 · วันที่ 2 เช้า · OTA ผ่าน Wi-Fi
        </span>
        {mission}
        <span className="time-tag">11.00–11.55</span>
      </div>
      <h1 id="heading-ota-demo">LAB 7 · เปิดเครื่องใหม่ ให้ไฟเริ่มที่ 30% ได้ไหม?</h1>
      <div className="body">
        <pre className="snippet" style={{ fontSize: '.82em' }}>
          <span className="cm">{'// ค่าเริ่มต้นเมื่อเปิดเครื่อง · v1 ใช้ 80% ส่วน v2 ใช้ 30%'}</span>
          {'\nconst int START_BRIGHTNESS = VERSION == 1 ? 80 : 30;'}
        </pre>
        <div className="grid-2" style={{ fontSize: '.91em', alignItems: 'stretch' }}>
          <div className="card card-accent">
            <h2>1. เช็ก v1 จาก LAB 6</h2>
            <p>
              เปิด Serial Monitor ที่ <strong>115200</strong> ส่ง <code>?</code> เพื่อดูรหัส OTA ของทีม ต่อคอมเข้า Wi-Fi
              บอร์ดตัวเอง คง USB ไว้จ่ายไฟ
            </p>
          </div>
          <div className="card card-accent">
            <h2>2. แก้ไฟล์เดิมใน Arduino IDE</h2>
            <p>
              คงชื่อทีม แก้เป็น <code>const int VERSION = 2;</code> เลือก{' '}
              <strong>Sketch → Export Compiled Binary</strong> เพื่อสร้างไฟล์ .bin สำหรับ NodeMCU
            </p>
          </div>
          <div className="card card-amber">
            <h2>3. ส่งโค้ดผ่าน Wi-Fi จากคอม</h2>
            <p>
              เปิด <code>http://192.168.4.1/update</code> ใช้ชื่อ <code>team</code> กับรหัสข้อ 1 เลือก .ino.bin
              ล่าสุดในช่อง <strong>Firmware</strong> กด Update Firmware แล้วรอจนบูตเสร็จ
            </p>
          </div>
          <div className="card card-emerald">
            <h2>4. ให้เพื่อนตรวจโดยไม่บอกผล</h2>
            <p>
              ต่อ Wi-Fi ทีมอีกครั้ง เปิด <code>http://192.168.4.1</code> อ่านรุ่นและความสว่าง ลองเปิดไฟ D7
              แล้วเทียบกับภาพก่อนอัปเดต
            </p>
          </div>
        </div>
        <div className="callout pass">
          <div>
            <strong>พิสูจน์ว่าเป็น v2</strong> หรี่ไป 60% แล้วกด RST เปิดหน้าเดิมอีกครั้ง ค่ากลับไป 30% หรือ 80%?
          </div>
        </div>
        <div className="wire-actions">
          <button type="button" className="code-trigger" data-open-code="Lab06_ESP8266_Digital_Twin.ino">
            <span>ไฟล์ตั้งต้น v1 จาก LAB 6</span>
            <kbd>C</kbd>
          </button>
        </div>
      </div>
    </>
  );
}
