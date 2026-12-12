import { useState } from 'react';

export const meta = { act: 'LAB 3 · สืบหาเกณฑ์ลับ' };

export default function Lab3Test() {
  const [hot, setHot] = useState(true);
  const [guess, setGuess] = useState(null);
  const answer = hot ? 28 : 30;
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">LAB 3 · คนตั้งค่า × นักสืบ</span>
        <span className="time-tag">14.55–15.00</span>
      </div>
      <h1 id="heading-lab3-test">ห้องเดิม 29 °C แต่ไฟเปลี่ยนสี ใครแก้อะไรไป?</h1>
      <div className="body">
        <div className="grid-2">
          <div className="card">
            <h2>หลักฐานบนจอ · ตัวอย่างจำลอง</h2>
            <div
              style={{
                background: '#12263f',
                borderRadius: 12,
                padding: '1em',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '1em',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  width: '4cqw',
                  height: '4cqw',
                  borderRadius: '50%',
                  background: hot ? '#ff6973' : '#49d9a9',
                }}
              />
              <div>
                <strong style={{ fontSize: '1.45em' }}>29.0 °C</strong>
                <p>{hot ? 'ไฟแดง · มีเสียงเตือน' : 'ไฟเขียว · เงียบ'}</p>
              </div>
            </div>
            <p style={{ margin: '.85em 0' }}>
              โค้ดเตือนเมื่ออุณหภูมิ <strong>มากกว่า</strong> เกณฑ์ เพื่อนตั้งเลขอะไรไว้?
            </p>
            <div className="seg-group">
              {[28, 30].map((n) => (
                <button
                  key={n}
                  className={'seg-btn' + (n === guess ? ' active' : '')}
                  onClick={() => setGuess(n)}
                >
                  {n} °C
                </button>
              ))}
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setHot(!hot);
                  setGuess(null);
                }}
              >
                สลับสีไฟ
              </button>
            </div>
            <p aria-live="polite" style={{ marginTop: '.8em' }}>
              {guess === null
                ? 'เลือกเกณฑ์แล้วบอกเหตุผล'
                : guess === answer
                  ? 'ถูกแล้ว · 29 ' + (hot ? '> 28 จึงเตือน' : '< 30 จึงเงียบ')
                  : 'ลองแทนค่าลงใน 29 > เกณฑ์ อีกครั้ง'}
            </p>
          </div>
          <div style={{ display: 'grid', gap: '.8em' }}>
            <div className="card card-accent">
              <h2>คนตั้งค่า · ซ่อนบรรทัดเดียว</h2>
              <p>
                อ่านอุณหภูมิจริงจาก Serial 9600 แอบตั้ง <code>TEMP_THRESHOLD</code> สูงหรือต่ำกว่าค่านั้น 1 °C อัปโหลด
                แล้วให้เพื่อนดูเฉพาะไฟกับอุณหภูมิ
              </p>
            </div>
            <div className="card card-amber">
              <h2>นักสืบ · ชี้หลักฐานก่อนเปิดโค้ด</h2>
              <p>เกณฑ์สูงหรือต่ำกว่าค่าที่อ่าน? เฉลยแล้วสลับคน ตั้งอีกฝั่งให้ไฟเปลี่ยนสี ถ้าอุณหภูมิเปลี่ยนให้ใช้ค่าล่าสุด</p>
            </div>
          </div>
        </div>
        <div className="callout">
          <div>
            ถ้าอุณหภูมิเท่ากับเกณฑ์พอดี ไฟสีอะไร? เปลี่ยนเครื่องหมายจาก <code>&gt;</code> เป็น <code>&gt;=</code>{' '}
            แล้วคำตอบเปลี่ยนไหม?
          </div>
        </div>
      </div>
    </>
  );
}
