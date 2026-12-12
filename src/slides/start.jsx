import fieldbook from '../fieldbook.md';
import { DeskCase } from '../DeskCase.jsx';
export const meta = { act: 'ปริศนาโต๊ะอ่านหนังสือ', className: 'dark-slide' };
export default function Start() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">ห้องสมุดหลังเลิกเรียน</span>
        <a
          className="btn"
          style={{ fontSize: '1.1cqw', textDecoration: 'none' }}
          download="ComCamp25.txt"
          href={'data:text/plain;charset=utf-8,' + encodeURIComponent('\uFEFF' + fieldbook)}
        >
          ดาวน์โหลดสมุดทดลอง (.txt)
        </a>
        <span className="time-tag">ทดลองบนจอ · 3 นาที</span>
      </div>
      <h1 id="heading-start">ห้องยังสว่างอยู่ ทำไมไฟโต๊ะถึงเปิดเอง?</h1>
      <div className="body" id="desk-case">
        <DeskCase />
      </div>
    </>
  );
}
