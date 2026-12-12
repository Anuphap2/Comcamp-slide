import { useState } from 'react';

export const meta = { act: 'งานกลุ่ม · เกมจอดยาน', codeFile: 'Bonus_Landing.ino' };

export default function Landing() {
  const [x, setX] = useState(500);
  const [gap, setGap] = useState(60);
  const hit = Math.abs(x - 300) <= gap;
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">ทางเลือกงานกลุ่ม · Uno จาก LAB 4B</span>
        <span className="time-tag">13.45–14.05 · เลือกเล่นแทนงานไฟโต๊ะ</span>
      </div>
      <h1 id="heading-landing">จอดยาน 5 รอบ ทำอย่างไรให้มือใหม่เล่นได้?</h1>
      <div className="body">
        <div className="grid-2">
          <div className="card card-accent">
            <h2>ซ้อมบนจอ · เป้าแรก 300</h2>
            <p>เลื่อน A2 ให้เข้าแถบเขียว แล้วลองขยายเขตจอด</p>
            <svg viewBox="0 0 520 130" width="100%" aria-hidden="true">
              <rect y="8" width="520" height="112" rx="12" fill="#10263e" />
              <g transform="translate(28 0) scale(.45 1)">
                <rect x={300 - gap} y="24" width={gap * 2} height="68" fill="#0d7264" />
                <path d="M0 91H1023" stroke="#91a5bb" strokeWidth="2" />
                <path d="M300 20V93" stroke="white" strokeDasharray="4 4" />
              </g>
              <g transform={'translate(' + (28 + x * 0.45) + ' 64)'}>
                <path d="M0 -25Q12 -14 10 3L18 14L0 9L-18 14L-10 3Q-12 -14 0 -25" fill="white" />
                <circle cy="-6" r="5" fill="#00878f" />
                <path d="M-5 12L0 23L5 12" fill="#ffac45" />
              </g>
              <g fill="white" fontSize="14" textAnchor="middle">
                <text x="28" y="109">
                  0
                </text>
                <text x="163" y="109">
                  300
                </text>
                <text x="488" y="109">
                  1023
                </text>
              </g>
            </svg>
            <input
              aria-label="เลื่อนยาน A2"
              type="range"
              max="1023"
              value={x}
              onChange={(e) => setX(Number(e.target.value))}
              style={{ width: '90%', margin: '0 5%', accentColor: 'var(--teal)' }}
            />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '.5em',
              }}
            >
              <strong>
                A2 = {x} · {hit ? 'ไฟ L ติด' : 'ไฟ L ดับ'}
              </strong>
              <button className="btn" onClick={() => setGap(gap === 60 ? 100 : 60)}>
                ±{gap} → ±{gap === 60 ? 100 : 60}
              </button>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '.65em' }}>
            <div className="card">
              <h2>1 · เล่นจริงด้วยวงจรเดิม</h2>
              <p>
                เปิดโค้ด C อัปโหลดลง Uno เปิด Serial 9600 หมุน A2 จนไฟ L ติด กด D2 แล้วปล่อยเพื่อจอด จด FINAL จาก 5 รอบ
                กด RESET เพื่อเริ่มใหม่
              </p>
            </div>
            <div className="card card-amber">
              <h2>2 · เลือกเปลี่ยนอย่างเดียว</h2>
              <p>
                ขยาย <code>TOLERANCE</code> จาก 60 เป็น 100 หรือเปลี่ยนอุปกรณ์ตามแถบล่าง ให้คนเดิมลองอีก 5 รอบ
              </p>
            </div>
            <button className="code-trigger" data-open-code={meta.codeFile}>
              เปิดเกมจอดยาน · Uno <kbd>C</kbd>
            </button>
          </div>
        </div>
        <div className="callout amber">
          <div>
            <strong>ถอด USB ก่อนเปลี่ยนสาย ให้ TA ตรวจ</strong> · แทนตัวหมุนด้วยจอยรุ่น 5V (+5V → 5V, GND → GND, VRx →
            A2) หรือแทนปุ่มด้วย Ball Switch สองขา (D2 กับ GND) เอียงให้หน้าสัมผัสปิดแล้วเอียงกลับ
          </div>
        </div>
      </div>
    </>
  );
}
