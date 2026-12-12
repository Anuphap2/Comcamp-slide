export const meta = { act: 'ภาคอ้างอิง · ลิขสิทธิ์และที่มาภาพ' };
export default function BoardPhotoCredits() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill ref-pill">
          <span className="act-dot" />
          ภาคอ้างอิง · ลิขสิทธิ์และที่มาภาพ
        </span>
        <span className="time-tag">Credits</span>
      </div>
      <h1 id="heading-board-photo-credits">ที่มาของภาพอุปกรณ์จริงที่ใช้ในชุดสไลด์</h1>
      <div className="body">
        <div className="card" style={{ padding: '1.3cqw 1.7cqw' }}>
          <ul className="bullets" style={{ fontSize: '0.94em', lineHeight: '1.65' }}>
            <li>
              <strong>Arduino Uno Rev 3</strong> · ภาพถ่ายโดย oomlout · Wikimedia Commons ·
              <code>CC BY-SA 2.0</code>
            </li>
            <li>
              <strong>NodeMCU DEVKIT 1.0</strong> · ภาพถ่ายโดย Vowstar · Wikimedia Commons ·
              <code>CC BY-SA 4.0</code>
            </li>
            <li>
              <strong>Breadboard 400 รู</strong> · ภาพถ่ายโดย Guhuru · Wikimedia Commons · <code>CC0 1.0</code>
            </li>
            <li>
              <strong>ภาพแถบเครื่องมือ Tinkercad Circuits</strong> · Official Guide to Tinkercad Circuits ·
              Autodesk
            </li>
          </ul>
        </div>
        <p style={{ fontSize: '0.84em', color: 'var(--muted)' }}>
          รายละเอียดสัญญาอนุญาตฉบับเต็มอยู่ในโน้ตวิทยากร (กดปุ่ม <code>S</code> เพื่อเปิดอ่าน)
        </p>
      </div>
    </>
  );
}
