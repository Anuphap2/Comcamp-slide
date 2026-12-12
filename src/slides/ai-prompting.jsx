export const meta = { act: 'ภาคเสริม · ตัวช่วยงานกลุ่ม' };
export default function AiPrompting() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          ภาคเสริม · ตัวช่วยงานกลุ่ม
        </span>
        <span className="time-tag">เปิดเมื่ออยากใช้ AI</span>
      </div>
      <h1 id="heading-ai-prompting">ให้ AI ช่วยแก้จุดที่เพื่อนใช้แล้วงง</h1>
      <div className="body">
        <div className="grid-2-left">
          <div style={{ display: 'grid', gap: '0.65cqw' }}>
            <div className="card card-accent">
              <strong>1. บอกชื่อบอร์ดกับขาให้ครบ:</strong>
              <span style={{ fontSize: '0.85em', color: 'var(--ink-soft)' }}>
                ระบุ 5 ขาเป๊ะ ๆ (<code>D5, A0, D6, D7, D2</code>) ไม่งั้น AI จะเดาขามั่ว
              </span>
            </div>
            <div className="card card-amber">
              <strong>2. ย้ำกฎความปลอดภัย:</strong>
              <span style={{ fontSize: '0.85em', color: 'var(--ink-soft)' }}>
                ไฟ <strong>USB เส้นเดียว (3.3V)</strong> และห้ามใส่ <code>delay()</code> นานจนหน้าเว็บค้าง
              </span>
            </div>
            <div className="card card-emerald">
              <strong>3. บอกสิ่งที่อยากแต่งเพิ่ม:</strong>
              <span style={{ fontSize: '0.85em', color: 'var(--ink-soft)' }}>
                เช่น เปลี่ยนชื่อ Wi-Fi เป็นชื่อสินค้าทีม, เปลี่ยนสีป้ายเตือน, อธิบายกติกา 2 เกณฑ์
              </span>
            </div>
            <div className="card">
              <strong>4. ต้องทดสอบจริงทุกครั้ง:</strong>
              <span style={{ fontSize: '0.85em', color: 'var(--ink-soft)' }}>
                ห้ามเชื่อ AI 100% — อัปโหลดแล้วต้องลองจริงครบ 2 กรณีและปิด Wi-Fi แล้วยังเตือนได้
              </span>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '0.65cqw' }}>
            <pre className="snippet" id="ai-prompt-text" style={{ fontSize: '0.72em', lineHeight: '1.46' }}>
              {
                'ช่วยปรับโค้ด ESP8266 จาก LAB 6 (ปล่อย Wi-Fi เอง + ซิงก์ 2 ทาง):\n1. ขาที่ใช้: DHT11=D5, [เซนเซอร์ A0 ผ่าน 3V3], ปุ่มกด=D6 (INPUT_PULLUP), LED หรี่ไฟ=D7 (+220Ω), Buzzer=D2\n2. กฎความปลอดภัย: ใช้ไฟ USB เส้นเดียว (3.3V เท่านั้น) ห้ามใช้ delay() เกิน 50ms ใน loop()\n3. สิ่งที่อยากปรับ: เพื่อนกด D6 แล้วไม่รู้ว่าไฟอยู่ในโหมดสั่งเอง ช่วยแสดงวิธีกลับ AUTO บนจอ คงกติกา 2 เกณฑ์และอธิบายจุดที่แก้\n4. คงหน้าเว็บ 192.168.4.1, กราฟ 20 จุด, ปุ่มคุม 2 ทางไว้ครบ และต้องเตือนผ่าน LED/Buzzer ได้แม้ไม่มีเน็ต'
              }
            </pre>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-amber" id="copy-prompt-btn">
                คัดลอกข้อความนี้ไปใช้กับ AI
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
