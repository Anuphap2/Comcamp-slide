export const meta = { act: 'วันที่ 3 เช้า · นำเสนอผลงาน', className: 'dark-slide cover-hero' };
export default function TeachingEnd() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          วันที่ 3 เช้า · นำเสนอผลงาน
        </span>
        <span className="time-tag">นำเสนอ → สรุปและปิดค่าย</span>
      </div>
      <h1 id="heading-teaching-end">กลับไปที่คำทายแรก ทีมเราเปลี่ยนใจตรงไหน?</h1>
      <div className="body">
        <p className="cover-lead" style={{ maxWidth: '52ch' }}>
          บนเวที ลองเริ่มว่า “ตอนแรกเราคิดว่า ____ พอให้เพื่อนลอง เราเห็น ____ เราเลยเปลี่ยน ____” แล้วเปิดให้คนดูลองเอง
        </p>
        <div className="grid-3" style={{ marginTop: '0.7cqw' }}>
          <div className="card">
            <span style={{ font: '700 0.78em var(--mono)', color: '#7dd3fc' }}>01 · เปิดเรื่อง</span>
            <h2 style={{ marginTop: '0.25em' }}>ชวนคนดูทาย</h2>
            <p style={{ fontSize: '0.84em', color: 'var(--dark-muted)' }}>
              ใครเจอปัญหาอะไร? ลองให้คนดูทายว่าบอร์ดจะตอบสนองยังไง
            </p>
          </div>
          <div className="card">
            <span style={{ font: '700 0.78em var(--mono)', color: '#fbbf24' }}>02 · ลองจริง</span>
            <h2 style={{ marginTop: '0.25em' }}>โชว์ให้เห็น 2 กรณี</h2>
            <p style={{ fontSize: '0.84em', color: 'var(--dark-muted)' }}>
              ชี้ค่าก่อนและหลังเปลี่ยนหนึ่งจุด ถ้าเดโมติดขัด เปิดคลิปที่เก็บไว้
            </p>
          </div>
          <div className="card">
            <span style={{ font: '700 0.78em var(--mono)', color: '#6ee7b7' }}>03 · ถามตอบ</span>
            <h2 style={{ marginTop: '0.25em' }}>เล่าสิ่งที่ยังพลาด</h2>
            <p style={{ fontSize: '0.84em', color: 'var(--dark-muted)' }}>
              ตอบคำถามเพื่อน แล้วบอกว่าถ้าได้ลองอีกรอบจะวัดอะไรเพิ่ม
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
