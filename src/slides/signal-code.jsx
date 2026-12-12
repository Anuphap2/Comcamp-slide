import { useState } from 'react';

export const meta = { act: 'LAB 5 · รหัสลับผ่านแสง' };
const codes = [
  ['นัดเจอ', 2, 2],
  ['ขอความช่วยเหลือ', 2, 5],
  ['ส่งของ', 5, 2],
  ['สำเร็จ', 5, 5],
];

export default function SignalCode() {
  const [target, setTarget] = useState(2);
  const [guess, setGuess] = useState(null);
  const [, first, second] = codes[target];
  const samples = Array.from({ length: 20 }, (_, i) =>
    (i >= 3 && i < 3 + first) || (i >= 6 + first && i < 6 + first + second) ? 115 : 35,
  );
  const points = samples.map((y, i) => [22 + i * 26, y + ((i * 7) % 9) - 4]);
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">LAB 5 · จับคู่คนส่งกับคนรับ</span>
        <span className="time-tag">09.43–09.50</span>
      </div>
      <h1 id="heading-signal-code">ส่งข้อความถึงเพื่อน โดยไม่พูดและไม่พิมพ์</h1>
      <div className="body">
        <div className="grid-2">
          <div className="card">
            <h2>ซ้อมอ่านกราฟจำลอง · ใครส่งอะไรมา?</h2>
            <svg
              viewBox="0 0 538 164"
              width="100%"
              role="img"
              aria-label={'กราฟแสงลดลง ' + first + ' วินาที และ ' + second + ' วินาที'}
            >
              <rect width="538" height="164" rx="12" fill="#10263e" />
              {points.map(([x, y]) => (
                <path key={x} d={'M' + x + ' 20V130'} stroke="#26455e" />
              ))}
              <polyline
                points={points.join(' ')}
                fill="none"
                stroke="#58e4cd"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {points.map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="4" fill="white" />
              ))}
              <text x="22" y="151" fill="#dbeafe" fontSize="14">
                อดีต
              </text>
              <text x="516" y="151" fill="#dbeafe" textAnchor="end" fontSize="14">
                ล่าสุด →
              </text>
            </svg>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.4em' }}>
              {codes.map(([word, a, b], i) => (
                <button
                  className="btn"
                  key={word}
                  onClick={() => setGuess(i)}
                  aria-pressed={guess === i}
                  style={{ display: 'block', fontSize: '.85em' }}
                >
                  {word} · {a === 2 ? 'สั้น' : 'ยาว'} {b === 2 ? 'สั้น' : 'ยาว'}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gap: '.75em' }}>
            <div className="card card-accent">
              <h2>คนส่ง · เลือกคำในใจ</h2>
              <p>ใช้บอร์ด LAB 5 บัง LDR สองครั้ง สั้น 2 วินาที ยาว 5 วินาที เปิดแสงคั่น 3 วินาที</p>
            </div>
            <div className="card card-amber">
              <h2>คนรับ · หันหลังให้บอร์ด</h2>
              <p>ดูกราฟบนมือถือที่ 192.168.4.1 อ่านช่วงที่เส้นตกจากซ้ายไปขวา พูดคำที่ได้ แล้วสลับบทบาท</p>
            </div>
            <div aria-live="polite" className="callout">
              <div>
                {guess === null
                  ? 'แตะคำใต้กราฟเพื่อทายรหัสตัวอย่าง'
                  : guess === target
                    ? 'ถูกแล้ว! ' + codes[target][0] + ' · ลองส่งด้วยบอร์ดจริงเลย'
                    : 'ลองนับจุดต่ำในแต่ละช่วงใหม่ จุดหนึ่งห่างกันประมาณ 1 วินาที'}
              </div>
            </div>
            <button
              className="btn btn-ghost"
              onClick={() => {
                setTarget((target + 1 + Math.floor(Math.random() * 3)) % 4);
                setGuess(null);
              }}
            >
              สุ่มกราฟใหม่
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
