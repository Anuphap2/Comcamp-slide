export const meta = { act: 'LAB 4B · Uno จริง', codeFile: 'Lab04_Desk_Console.ino' };
export default function Lab4Console({ mission }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">LAB 4B · Uno จริง</span>
        {mission}
        <span className="time-tag">15.20–15.45</span>
      </div>
      <h1 id="heading-lab4-console">ถ้าไฟติดเพราะเงาหนังสือ เราจะปิดเองได้ไหม?</h1>
      <div className="body">
        <div className="callout amber">
          <div>
            <strong>ถอด USB</strong> คง LDR ที่ A0 จาก LAB 4A ต่อราง + กับ 5V และราง − กับ GND ของ Uno
            ให้เพื่อนตรวจขาตามป้ายก่อนเสียบไฟ
          </div>
        </div>
        <div className="grid-3" style={{ fontSize: '.92em' }}>
          <div className="card card-accent">
            <div style={{ display: 'grid', gap: '.2em' }}>
              <svg viewBox="0 0 106 68" width="34%" aria-hidden="true">
                <rect x="10" y="18" width="83" height="32" rx="6" fill="#bf4131" />
                <circle cx="28" cy="34" r="14" fill="#d2dbdf" />
                <circle cx="28" cy="34" r="9" fill="#14263a" />
                <rect x="51" y="23" width="19" height="21" fill="#2055ad" />
                <circle cx="61" cy="33" r="6" fill="#ebbf72" />
              </svg>
              <div>
                <h2>Sound Sensor</h2>
                <p>
                  VCC → 5V · GND → GND
                  <br />
                  <strong style={{ color: 'var(--teal-dark)' }}>AO → A1</strong>
                </p>
              </div>
            </div>
            <p style={{ marginTop: '.45em' }}>
              <code>A1</code> ลองเงียบแล้วปรบมือใกล้ไมค์ ดูช่วงแกว่งของเสียง
            </p>
          </div>
          <div className="card card-accent">
            <div style={{ display: 'grid', gap: '.2em' }}>
              <svg viewBox="0 0 106 68" width="34%" aria-hidden="true">
                <circle cx="53" cy="29" r="22" fill="#a65122" />
                <circle cx="53" cy="29" r="17" fill="#9eafbe" />
                <circle cx="53" cy="29" r="12" fill="#22364f" />
                <path d="M53 29l-8 -8" stroke="white" strokeWidth="3" />
                <path d="M40 47v15 M53 47v15 M66 47v15" stroke="#627488" strokeWidth="4" />
              </svg>
              <div>
                <h2>10K Potentiometer</h2>
                <p>
                  ขาริมสองขา → 5V และ GND
                  <br />
                  <strong style={{ color: 'var(--teal-dark)' }}>ขากลาง → A2</strong>
                </p>
              </div>
            </div>
            <p style={{ marginTop: '.45em' }}>
              <code>A2</code> หมุนช้า ๆ ขณะแสงคงที่ หาจุดที่ไฟ L เปลี่ยน
            </p>
          </div>
          <div className="card card-accent">
            <div style={{ display: 'grid', gap: '.2em' }}>
              <svg viewBox="0 0 106 68" width="34%" aria-hidden="true">
                <rect x="24" y="9" width="58" height="50" rx="6" fill="#334155" />
                <circle cx="53" cy="34" r="19" fill="#f9ae29" stroke="#bd6410" strokeWidth="3" />
              </svg>
              <div>
                <h2>ปุ่มกด · Pushbutton</h2>
                <p>
                  ขาฝั่งหนึ่ง → GND
                  <br />
                  <strong style={{ color: 'var(--teal-dark)' }}>อีกฝั่ง → D2</strong>
                </p>
              </div>
            </div>
            <p style={{ marginTop: '.45em' }}>
              <code>D2</code> กดค้างเพื่อปิดไฟชั่วคราว ปล่อยเพื่อกลับโหมดอัตโนมัติ
            </p>
          </div>
        </div>
        <div className="callout pass">
          <div>
            <strong>Serial Monitor · 9600</strong> บัง LDR จนไฟ L ติด กดปุ่มค้างแล้วปล่อยโดยไม่ขยับหนังสือ ดูค่า D2 กับไฟ L
          </div>
        </div>
        <div className="wire-actions">
          <button type="button" className="code-trigger" data-open-code="Lab04_Desk_Console.ino">
            <span>เปิดโค้ดอ่านทั้ง 4 ช่องพร้อมกัน</span>
            <kbd>C</kbd>
          </button>
        </div>
      </div>
    </>
  );
}
