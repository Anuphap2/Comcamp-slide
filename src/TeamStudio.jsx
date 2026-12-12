import { useState } from 'react';

const tests = [
  'สองเครื่องรับเลข 1 และ 2 โดยไม่ซ้ำ รีเฟรชแล้วยังได้เลขเดิม',
  'กด D6 ค้าง เรียกแค่คนแรก อีกคนยังรออยู่',
  'กด D5 เพื่อพักรับคิว ทุกจอเห็นว่าพัก และขอบัตรเพิ่มไม่ได้',
  'ขณะพัก กด D6 เรียกคนที่สอง กดอีกครั้งเลขยังหยุดที่ 2',
  'กด D5 เพื่อเปิดอีกครั้ง รับบัตรใหม่ได้เลข 3',
  'ทุกคนชี้สายและอธิบายโค้ดได้ เก็บคลิป ไฟล์ .ino และภาพวงจรแล้ว',
];

export function Checkpoint() {
  const [done, setDone] = useState([]);
  return (
    <div className="grid-2-wide">
      <div style={{ display: 'grid', gap: '.3em' }}>
        {tests.map((test, i) => (
          <button
            key={i}
            aria-pressed={done.includes(i)}
            style={{
              cursor: 'pointer',
              font: 'inherit',
              fontSize: '.9em',
              textAlign: 'left',
              border: '1px solid var(--line)',
              borderRadius: 9,
              padding: '.55em',
              color: 'var(--ink)',
              background: done.includes(i) ? '#c6f3dd' : 'white',
            }}
            onClick={() => setDone(done.includes(i) ? done.filter((n) => n !== i) : [...done, i])}
          >
            <strong>{done.includes(i) ? '✓' : i + 1} · </strong>
            {test}
          </button>
        ))}
      </div>
      <div className="card card-accent">
        <h2 aria-live="polite">ผ่าน {done.length} / 6 ข้อ</h2>
        <p>
          {done.length === 6
            ? 'ส่งให้ TA ตรวจแล้วสำรองงานที่ 1 ก่อนลงโปรแกรมใหม่'
            : 'เริ่มจากคิวว่างหลังเปิดบอร์ดใหม่ ใช้รหัสล่าสุด แตะเฉพาะข้อที่ทดลองผ่านจริง'}
        </p>
        <p style={{ margin: '1em 0' }}>บันทึกชื่อคนตรวจและผลในใบงาน หน้านี้ล้างเมื่อรีเฟรช</p>
        <button className="btn btn-ghost" onClick={() => setDone([])}>
          เริ่มตรวจอีกทีม
        </button>
      </div>
    </div>
  );
}

const modes = [
  ['ที่นั่ง', 'เข้า', 'ออก', 'คนในห้อง', 'ที่ว่าง', 'จำนวนคนต้องอยู่ระหว่างศูนย์กับความจุ'],
  ['คะแนน', 'ทีม A', 'ทีม B', 'ทีม A', 'ทีม B', 'ทีมแรกที่ถึงเป้าชนะ จากนั้นคะแนนหยุด'],
  ['โหวต', 'เลือก A', 'เลือก B', 'เสียง A', 'เสียง B', 'รวมครบตามจำนวนคนแล้วปิดโหวต เสมอได้'],
];

export function TeamStudio() {
  const [mode, select] = useState(1);
  const [limit, setLimit] = useState(3);
  const [[a, b], set] = useState([0, 0]);
  const [, left, right, x, y, rule] = modes[mode - 1];
  const closed = mode === 2 ? Math.max(a, b) >= limit : mode === 3 && a + b >= limit;
  function press(first) {
    if (closed) return;
    if (mode === 1) set([Math.max(0, Math.min(limit, a + (first ? 1 : -1))), 0]);
    else set(first ? [a + 1, b] : [a, b + 1]);
  }
  return (
    <div className="grid-2">
      <div className="card">
        <h2>เลือกกติกา · จำลองทีละ 1</h2>
        <div style={{ display: 'flex', gap: '.3em' }}>
          {modes.map(([name], i) => (
            <button
              key={name}
              aria-pressed={mode === i + 1}
              className={mode === i + 1 ? 'btn' : 'btn btn-ghost'}
              onClick={() => {
                select(i + 1);
                set([0, 0]);
              }}
            >
              {i + 1} {name}
            </button>
          ))}
        </div>
        <div style={{ margin: '1em 0' }}>
          <code>MODE = {mode}</code> · <code>LIMIT = {limit}</code>
        </div>
        <input
          type="range"
          aria-label="ขีดจำกัด"
          min="2"
          max="10"
          value={limit}
          style={{ width: '100%', accentColor: 'var(--teal)' }}
          onChange={(e) => {
            setLimit(+e.target.value);
            set([0, 0]);
          }}
        />
        <p>{rule}</p>
      </div>
      <div className="card" style={{ background: '#10263e', color: 'white', textAlign: 'center' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.5em' }}>
          {[
            [x, a, left],
            [y, mode === 1 ? limit - a : b, right],
          ].map(([label, n, action], i) => (
            <div key={i}>
              {label}
              <strong style={{ display: 'block', font: '700 4cqw var(--mono)', color: '#79ebd5' }}>
                {n}
              </strong>
              <button className="btn" onClick={() => press(i === 0)}>
                {i ? 'D5' : 'D6'} · {action}
              </button>
            </div>
          ))}
        </div>
        <p aria-live="polite" style={{ margin: '.8em 0' }}>
          {closed
            ? a === b
              ? 'เสมอ'
              : (a > b ? x : y) + ' ชนะ'
            : mode === 1
              ? a === limit
                ? 'เต็มแล้ว'
                : 'เข้าได้'
              : mode === 2
                ? 'กำลังแข่ง'
                : 'เปิดโหวต'}
        </p>
        <button className="btn" onClick={() => set([0, 0])}>
          เริ่มใหม่
        </button>
      </div>
    </div>
  );
}
