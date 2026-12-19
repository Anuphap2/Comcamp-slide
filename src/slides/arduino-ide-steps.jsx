import { thaiTree } from '../thaiWrap.js';

export const meta = { act: 'เตรียมบอร์ด · Uno จริง · วิธีใช้โปรแกรม' };
export default function ArduinoIdeSteps() {
  return thaiTree(
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          เตรียมบอร์ด · Uno จริง · วิธีใช้โปรแกรม
        </span>
        <span className="time-tag">สาธิตก่อนลงมือ</span>
      </div>
      <h1 id="heading-arduino-ide-steps">3 ขั้นตอนส่งโค้ดลงบอร์ดใน Arduino IDE</h1>
      <div className="body">
        <div className="ide-mock">
          <div className="ide-bar">
            <div className="ide-left">
              <div className="ide-circle" title="Verify (ตรวจโค้ด)">
                ✓
              </div>
              <div className="ide-circle ide-upload" title="Upload (ส่งลงบอร์ด)">
                →<span className="ide-badge">2</span>
              </div>
              <div className="ide-select">
                Arduino Uno · COM3 ▾<span className="ide-badge">1</span>
              </div>
            </div>
            <div className="ide-right">
              <div className="ide-circle ide-serial" title="Serial Monitor">
                ⌕<span className="ide-badge">3</span>
              </div>
            </div>
          </div>
          <div className="ide-body-preview">
            <span style={{ color: '#94a3b8' }}>
              // 1. เปิดไฟล์โค้ดของ LAB → 2. เลือกบอร์ด + พอร์ต COM → 3. กดปุ่มลูกศร Upload (→)
            </span>
          </div>
        </div>
        <div className="grid-3">
          <div className="card card-accent">
            <h2>ขั้น 1 · เลือกบอร์ด &#38; พอร์ต</h2>
            <p style={{ fontSize: '0.84em', color: 'var(--ink-soft)' }}>
              เสียบสาย USB แล้วกดช่องเลือกด้านบน เลือก <strong>Arduino Uno</strong> และพอร์ต
              <code>COM...</code> ที่โผล่ขึ้นมา
            </p>
          </div>
          <div className="card card-amber">
            <h2>ขั้น 2 · กดปุ่มลูกศร Upload (→)</h2>
            <p style={{ fontSize: '0.84em', color: 'var(--ink-soft)' }}>
              รอแถบด้านล่างขึ้นคำว่า <strong>Done uploading</strong> แปลว่าโค้ดเข้าไปอยู่ในบอร์ดแล้ว!
            </p>
          </div>
          <div className="card card-emerald">
            <h2>ขั้น 3 · เปิดหน้าต่างดูตัวเลข</h2>
            <p style={{ fontSize: '0.84em', color: 'var(--ink-soft)' }}>
              กดไอคอน <strong>แว่นขยายมุมขวาบน</strong> (Serial Monitor) แล้วตั้งความเร็วมุมขวาล่างเป็น{' '}
              <code>9600</code>
            </p>
          </div>
        </div>
        <div className="callout">
          <div>
            <strong>รับโค้ดจากหน้าสไลด์ LAB</strong> กด <code>C</code> → ดาวน์โหลด <code>.ino</code> → เปิดใน
            Arduino IDE ถ้ามีคำถามให้สร้างโฟลเดอร์ชื่อเดียวกัน กดตกลง
          </div>
        </div>
      </div>
    </>,
  );
}
