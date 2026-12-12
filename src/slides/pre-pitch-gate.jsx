export const meta = { act: 'งานกลุ่มบ่ายวันที่ 2 · เตรียมนำเสนอเช้าวันที่ 3' };
export default function PrePitchGate() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          งานกลุ่มบ่ายวันที่ 2 · เตรียมนำเสนอเช้าวันที่ 3
        </span>
        <span className="time-tag">15.30–16.30 น.</span>
      </div>
      <h1 id="heading-pre-pitch-gate">15.30 ทำสไลด์ 5 หน้า · 16.10 ซ้อมพร้อมต้นแบบ</h1>
      <div className="body">
        <div className="grid-3">
          <div className="card card-amber">
            <span style={{ font: '700 0.74em var(--mono)', color: 'var(--amber)' }}>ด่านที่ 1 · ปลอดภัย</span>
            <h2 style={{ marginTop: '0.2em' }}>ไฟ USB เส้นเดียว &#38; สายแน่น</h2>
            <p style={{ fontSize: '0.82em', color: 'var(--ink-soft)' }}>
              ไม่ต่อไฟซ้อน สายไม่หลุดง่าย และ ESP8266 ดึงไฟจาก <code>3V3</code> เท่านั้น
            </p>
          </div>
          <div className="card card-accent">
            <span style={{ font: '700 0.74em var(--mono)', color: 'var(--teal)' }}>ด่านที่ 2 · โชว์ได้จริง</span>
            <h2 style={{ marginTop: '0.2em' }}>ให้เพื่อนลองแล้วดูค่าจริง</h2>
            <p style={{ fontSize: '0.82em', color: 'var(--ink-soft)' }}>
              เปิดเว็บทีมจาก LAB 6 หรือ 7 ถ้าใช้ Uno ให้เพื่อนลองกับบอร์ดแล้วชี้ค่าบน Serial
            </p>
          </div>
          <div className="card card-emerald">
            <span style={{ font: '700 0.74em var(--mono)', color: 'var(--emerald)' }}>
              ด่านที่ 3 · กันพลาดบนเวที
            </span>
            <h2 style={{ marginTop: '0.2em' }}>มีหลักฐานสำรอง 2 กรณี</h2>
            <p style={{ fontSize: '0.82em', color: 'var(--ink-soft)' }}>
              ESP ลองปิด Wi-Fi แล้วดูไฟหรือเสียง ส่วน Uno อัดคลิปให้เห็น Serial หรือไฟ L
            </p>
          </div>
        </div>
        <div className="card card-tint" style={{ padding: '0.85cqw 1.2cqw' }}>
          <h2 style={{ margin: '0 0 0.45em', fontSize: '0.96em', color: 'var(--teal-dark)' }}>
            โครงสไลด์นำเสนอ 5 หน้า (ทำเสร็จเย็นนี้ → พรีเซนต์เช้าวันที่ 3)
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gap: '0.65cqw',
              fontSize: '0.76em',
            }}
          >
            <div
              style={{
                background: '#fff',
                border: '1px solid var(--line)',
                borderRadius: '8px',
                padding: '0.5em 0.6em',
              }}
            >
              <strong>1. ปัญหาที่เจอ</strong>
              <br />
              <span style={{ color: 'var(--muted)' }}>เพื่อนเจออะไรตอนใช้โต๊ะ?</span>
            </div>
            <div
              style={{
                background: '#fff',
                border: '1px solid var(--line)',
                borderRadius: '8px',
                padding: '0.5em 0.6em',
              }}
            >
              <strong>2. ไอเดียทีมเรา</strong>
              <br />
              <span style={{ color: 'var(--muted)' }}>เราเปลี่ยนจุดไหน เพราะอะไร?</span>
            </div>
            <div
              style={{
                background: '#fff',
                border: '1px solid var(--line)',
                borderRadius: '8px',
                padding: '0.5em 0.6em',
              }}
            >
              <strong>3. โชว์ของจริง</strong>
              <br />
              <span style={{ color: 'var(--muted)' }}>ให้คนดูทาย แล้วลอง 2 กรณี</span>
            </div>
            <div
              style={{
                background: '#fff',
                border: '1px solid var(--line)',
                borderRadius: '8px',
                padding: '0.5em 0.6em',
              }}
            >
              <strong>4. เบื้องหลังระบบ</strong>
              <br />
              <span style={{ color: 'var(--muted)' }}>เทียบหลักฐานก่อนและหลังแก้</span>
            </div>
            <div
              style={{
                background: '#fff',
                border: '1px solid var(--line)',
                borderRadius: '8px',
                padding: '0.5em 0.6em',
              }}
            >
              <strong>5. แผนต่อยอด</strong>
              <br />
              <span style={{ color: 'var(--muted)' }}>ยังพลาดตอนใด จะทดสอบยังไง?</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
