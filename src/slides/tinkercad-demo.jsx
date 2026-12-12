export const meta = { act: 'วันที่ 1 เช้า · Tinkercad Circuits' };
export default function TinkercadDemo() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          วันที่ 1 เช้า · Tinkercad Circuits
        </span>
        <span className="time-tag">15 นาที</span>
      </div>
      <h1 id="heading-tinkercad-demo">เปิด Tinkercad แล้วสร้างโต๊ะทดลองของทีม</h1>
      <div className="body">
        <figure className="board-figure" style={{ padding: '12px' }}>
          <svg
            aria-label="แถบเครื่องมือ Tinkercad Circuits"
            role="img"
            style={{ maxHeight: '10.5cqw' }}
            viewBox="220 0 480 76"
            xmlns="http://www.w3.org/2000/svg"
          >
            <image href="./images/toolbar.webp" height="394" width="700" />
          </svg>
          <figcaption>
            Tinkercad Circuits · Official Guide (Autodesk) · เช้านี้ต่อบนจอทั้งคู่ บ่ายจึงต่อสายจริง
          </figcaption>
        </figure>
        <div className="grid-3">
          <div className="card card-accent">
            <h2>1. สร้างวงจร</h2>
            <p style={{ fontSize: '0.86em' }}>
              เข้า{' '}
              <a href="https://www.tinkercad.com/" target="_blank" rel="noopener">
                Tinkercad
              </a>{' '}
              เลือก <strong>Circuits</strong> สร้างวงจรใหม่ ตั้งชื่อทีม ลาก Arduino Uno R3 และ Breadboard มาวาง
            </p>
          </div>
          <div className="card card-amber">
            <h2>2. ใส่โค้ดตอนถึง LAB</h2>
            <p style={{ fontSize: '0.86em' }}>
              กด <kbd>C</kbd> ที่สไลด์ LAB แล้วคัดลอกโค้ด กลับมาที่ <strong>Code → Text</strong> วางแทนตัวอย่างทั้งหมด
            </p>
          </div>
          <div className="card card-emerald">
            <h2>3. ลองแล้วสลับคน</h2>
            <p style={{ fontSize: '0.86em' }}>
              กด <strong>Start Simulation</strong> เปิด Serial Monitor ให้เพื่อนอ่านผล กด Stop Simulation ก่อนแก้สาย
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
