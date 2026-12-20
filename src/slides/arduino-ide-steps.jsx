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
          <div className="ide-console">Done uploading.</div>
        </div>
        <ol className="ide-steps" role="list">
          <li>
            <b>1</b>
            <h2>เสียบ USB แล้วเลือกบอร์ดและพอร์ต</h2>
            <p>
              <code>Arduino Uno</code> · <code>COM...</code>
            </p>
          </li>
          <li>
            <b>2</b>
            <h2>กด Upload (→)</h2>
            <p>
              รอ <code>Done uploading</code>
            </p>
          </li>
          <li>
            <b>3</b>
            <h2>เปิด Serial Monitor</h2>
            <p>
              ตั้งความเร็วเป็น <code>9600</code>
            </p>
          </li>
        </ol>
        <p className="ide-note">
          ที่สไลด์แล็บถัดไป กด <kbd>C</kbd> ดาวน์โหลด <code>.ino</code> เปิดใน Arduino IDE · ถ้า IDE ถามให้สร้างโฟลเดอร์ กดตกลง
        </p>
      </div>
    </>,
  );
}
