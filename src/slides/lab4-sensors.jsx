export const meta = { act: 'ภาคเสริม · ทดสอบตำแหน่งวาง LDR', codeFile: 'Lab04_Desk_Positions.ino' };
export default function Lab4Sensors() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          ภาคเสริม · ทดสอบตำแหน่งวาง LDR
        </span>
        <span className="time-tag">20 นาที</span>
      </div>
      <h1 id="heading-lab4-sensors">ภาคเสริม · วางตรงไหน หนังสือถึงจะหลอกไฟได้ยาก?</h1>
      <div className="body">
        <div className="grid-2" id="positions">
          <div className="card card-accent">
            <h2>จดค่าแสงก่อนและหลังเปิดหนังสือ</h2>
            <table>
              <thead>
                <tr>
                  <th>ตำแหน่ง</th>
                  <th>โต๊ะโล่ง</th>
                  <th>เปิดหนังสือ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>กลางโต๊ะ</td>
                  <td>____</td>
                  <td>____</td>
                </tr>
                <tr>
                  <td>ขอบซ้าย</td>
                  <td>____</td>
                  <td>____</td>
                </tr>
                <tr>
                  <td>ขอบขวา</td>
                  <td>____</td>
                  <td>____</td>
                </tr>
              </tbody>
            </table>
            <p style={{ marginTop: '1em' }}>
              เทียบแต่ละจุดกับค่าตั้งต้นของตัวเอง ลองสลับคนเปิดหนังสือ คนถนัดซ้ายกับขวาเลือกจุดเดียวกันไหม?
            </p>
          </div>
          <div style={{ display: 'grid', gap: '1em' }}>
            <div className="card">
              <h2>ใช้วงจร A0 จาก LAB 4A</h2>
              <p>
                เปิด Serial ที่ <code>9600</code> วางชุดวัดทีละจุด ให้เพื่อนเปิดหนังสือที่เดิมทุกครั้ง ระวังอย่าให้หนังสือแตะวงจร
              </p>
            </div>
            <div className="card card-amber">
              <h2>ถ้ามี LDR และ R 10 kΩ อย่างละ 3 ตัว</h2>
              <p>
                ถอด USB แล้วต่อแบบเดิมแยก 3 ชุดบน Uno ใช้ <code>A0, A1, A2</code> ตั้ง <code>SENSOR_COUNT = 3</code>{' '}
                แล้วเปิด Plotter
              </p>
            </div>
            <button className="code-trigger" data-open-code="Lab04_Desk_Positions.ino">
              เปิดโค้ดวัดแสง 1 หรือ 3 จุด <kbd>C</kbd>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
