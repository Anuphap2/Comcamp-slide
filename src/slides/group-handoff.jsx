import fieldbook from '../fieldbook.md';
export const meta = { act: 'งานกลุ่ม · ส่งโต๊ะให้เพื่อนลองใช้' };
export default function GroupHandoff() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          งานกลุ่ม · ส่งโต๊ะให้เพื่อนลองใช้
        </span>
        <a
          className="btn"
          style={{ fontSize: '1.1cqw', textDecoration: 'none' }}
          download="ComCamp25.txt"
          href={'data:text/plain;charset=utf-8,' + encodeURIComponent('\uFEFF' + fieldbook)}
        >
          ดาวน์โหลดสมุดทดลอง (.txt)
        </a>
        <span className="time-tag">Day 2 · 13.15–16.30 น.</span>
      </div>
      <h1 id="heading-group-handoff">บ่ายนี้ทีมเราอยากแก้ปัญหาอะไรให้ใคร?</h1>
      <div className="body">
        <div className="card card-accent">
          <h2>เลือกหนึ่งโจทย์ แล้วตกลงว่าจะนับอะไร</h2>
          <p>เราอยากช่วย ____ ตอนที่ ____ ถ้าเปลี่ยน ____ แล้วดีขึ้น เราจะเห็น ____ จากการทดสอบ</p>
        </div>
        <div className="grid-3">
          <div className="card card-amber">
            <h2>โต๊ะอ่านหนังสือ · ESP</h2>
            <p>เพื่อนปิดไฟที่ติดเองแล้วกลับ AUTO ได้ไหม? เปลี่ยนชื่อปุ่มบนเว็บ จับเวลาก่อนและหลังโดยไม่บอกวิธี</p>
          </div>
          <div className="card">
            <h2>นักสืบเสียง · Uno</h2>
            <p>ใช้ A1 จาก LAB 4B เปลี่ยนเกณฑ์ในสมุด ให้เพื่อนทำเสียงชุดใหม่ 6 ครั้ง นับทั้งเตือนผิดและตรวจไม่เจอ</p>
          </div>
          <div className="card card-emerald">
            <h2>เกมจอดยาน · Uno</h2>
            <p>เริ่มจากปุ่มกับตัวหมุน ลองเปลี่ยนเป็นจอยหรือสวิตช์เอียง มือใหม่จอดได้กี่ครั้งจาก 5 รอบ? เปิดหน้าถัดไป</p>
          </div>
        </div>
        <div className="callout">
          <div>เลือกโจทย์ของทีมเองได้ · เปลี่ยนทีละอย่าง ให้เพื่อนอีกทีมลอง เก็บภาพผลก่อนและหลัง พร้อมอธิบายจุดที่ยังพลาด</div>
        </div>
        <div className="callout amber">
          <div>
            <strong>13.15</strong> เลือกโจทย์และแบ่งงาน → <strong>13.45</strong> ทำต้นแบบ → <strong>15.10</strong>{' '}
            แลกกันลอง → <strong>15.30</strong> ทำสไลด์ 5 หน้า → <strong>16.10–16.30</strong> ซ้อมและสำรองไฟล์
          </div>
        </div>
      </div>
    </>
  );
}
