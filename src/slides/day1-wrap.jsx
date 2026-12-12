import { useState } from 'react';

export const meta = { act: 'สรุปวันที่ 1' };
const sample = ['18', '42', '65', '92', '74', '52'];
const labels = ['พลิกหน้า', 'ปรบมือ'];

export default function Day1Wrap() {
  const [values, setValues] = useState(sample);
  const [limit, setLimit] = useState(60);
  const [locked, setLocked] = useState(false);
  const valid = (v) => v !== '' && Number.isInteger(+v) && +v >= 0 && +v <= 1023;
  const ready = values.every(valid);
  const correct = (i) => +values[i] >= limit === i >= 3;
  const score = (indexes) => indexes.filter(correct).length;
  function reset(data) {
    setValues(data);
    setLocked(false);
    setLimit(60);
  }
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">ท้าย LAB 4B · นักสืบเสียง</span>
        <span className="time-tag">15.45–16.00</span>
      </div>
      <h1 id="heading-day1-wrap">พลิกหน้าหนังสือ ทำไมเครื่องถึงคิดว่าเราปรบมือ?</h1>
      <div className="body">
        <div className="grid-2">
          <div className="card">
            <h2>{values === sample ? 'ข้อมูลตัวอย่าง' : 'ข้อมูลที่กรอก'} · ช่วงแกว่ง A1</h2>
            <p>คนวัดจดค่าสูงสุดที่เห็นแต่ละครั้ง ระยะเท่าเดิม เก็บครั้งที่ 3 เป็นความลับก่อน</p>
            <table style={{ margin: '.7em 0' }}>
              <thead>
                <tr>
                  <th>เสียง</th>
                  <th>ครั้ง 1</th>
                  <th>ครั้ง 2</th>
                  <th>ทดสอบ</th>
                </tr>
              </thead>
              <tbody>
                {labels.map((label, row) => (
                  <tr key={label}>
                    <td>{label}</td>
                    {[0, 1, 2].map((col) => {
                      const i = row * 3 + col;
                      const hidden = col === 2 && !locked;
                      return (
                        <td key={i}>
                          {hidden && values === sample ? (
                            'ปิดไว้'
                          ) : (
                            <input
                              aria-label={label + ' ครั้ง ' + (col + 1)}
                              type="text"
                              inputMode="numeric"
                              autoComplete="off"
                              maxLength={4}
                              readOnly={locked || values === sample}
                              value={values[i]}
                              style={{
                                WebkitTextSecurity: hidden ? 'disc' : 'none',
                                font: 'inherit',
                                width: '3.6em',
                                textAlign: 'center',
                                border: '1px solid var(--line)',
                                borderRadius: 5,
                              }}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (/^\d*$/.test(value))
                                  setValues(values.map((v, j) => (j === i ? value : v)));
                              }}
                            />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: 'flex', gap: '.5em' }}>
              <button className="btn btn-ghost" onClick={() => reset(sample)}>
                ใช้ตัวอย่าง
              </button>
              <button className="btn btn-ghost" onClick={() => reset(Array(6).fill(''))}>
                กรอกค่าทีมใหม่
              </button>
            </div>
          </div>
          <div className="card card-accent">
            <h2>ถ้า A1 ≥ {limit} ให้ทายว่า “ปรบมือ”</h2>
            <p>คนทายเลือกเกณฑ์จากสองครั้งแรกให้ถูกมากที่สุด</p>
            <input
              type="range"
              aria-label="เกณฑ์เสียง"
              min="0"
              max={values === sample ? 120 : 1023}
              value={limit}
              onChange={(e) => setLimit(+e.target.value)}
              disabled={locked}
              style={{ width: '100%', margin: '1em 0', accentColor: 'var(--teal)' }}
            />
            <p>
              {ready ? 'สองครั้งแรกทายถูก ' + score([0, 1, 3, 4]) + ' / 4' : 'กรอกจำนวนเต็ม 0–1023 ให้ครบ 6 ช่อง'}
            </p>
            <button
              className="btn"
              style={{ margin: '.75em 0' }}
              disabled={!ready}
              onClick={() => setLocked(!locked)}
            >
              {locked ? 'ลองตั้งเกณฑ์อีกครั้ง' : 'ล็อกเกณฑ์แล้วเฉลยครั้งที่ 3'}
            </button>
            <p aria-live="polite">
              {locked
                ? 'ทดสอบถูก ' +
                  score([2, 5]) +
                  '/2 · ' +
                  labels
                    .map(
                      (label, i) => label + (correct(i * 3 + 2) ? ' ✓' : i === 0 ? ' เตือนผิด' : ' ตรวจไม่เจอ'),
                    )
                    .join(' · ')
                : 'ถ้าลองกับคนใหม่ จะยังทายถูกไหม?'}
            </p>
          </div>
        </div>
        <div className="callout amber">
          <div>
            <strong>ก่อนเก็บบอร์ด</strong> ถ่ายรูปจุดวาง LDR เก็บค่าแสงกับอุณหภูมิไว้ใช้พรุ่งนี้ แล้วเขียนคนละประโยคว่า
            “กติกาของเราพลาดได้เมื่อ ____”
          </div>
        </div>
      </div>
    </>
  );
}
