import { useEffect, useRef, useState } from 'react';

export const meta = { act: 'LAB 1 · ดวลปฏิกิริยา', codeFile: 'Lab01_Reflex_Buzzer.ino' };

export default function Reflex() {
  const [phase, setPhase] = useState('idle');
  const [times, setTimes] = useState([]);
  const pad = useRef(null);
  const start = useRef(0);

  useEffect(() => {
    const slide = pad.current.closest('section');
    function cancel() {
      setPhase('idle');
    }
    slide.addEventListener('slideleave', cancel);
    return () => slide.removeEventListener('slideleave', cancel);
  }, []);

  useEffect(() => {
    if (phase !== 'wait') return;
    const timer = setTimeout(
      () => {
        start.current = performance.now();
        setPhase('go');
      },
      1000 + Math.random() * 1800,
    );
    return () => clearTimeout(timer);
  }, [phase]);

  function press() {
    if (phase === 'wait') return setPhase('early');
    if (phase === 'go') {
      setTimes([...times, Math.round(performance.now() - start.current)]);
      setPhase('idle');
      return;
    }
    if (times.length === 3) setTimes([]);
    setPhase('wait');
  }

  const label =
    phase === 'go'
      ? 'กดเลย!'
      : phase === 'early'
        ? 'เร็วไป! แตะเพื่อลองใหม่'
        : phase === 'wait'
          ? 'รอสัญญาณ…'
          : times.length === 3
            ? 'เริ่มชุดใหม่'
            : 'เริ่มรอบที่ ' + (times.length + 1);

  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">LAB 1 · เปลี่ยนโค้ดโดยใช้สายเดิม</span>
        <span className="time-tag">10.45–11.00</span>
      </div>
      <h1 id="heading-reflex">ใครกดก่อนสัญญาณ ให้บอร์ดจับได้ยังไง?</h1>
      <div className="body">
        <div className="grid-2">
          <div className="card">
            <h2>วอร์มมือบนจอ · เล่น 3 รอบ</h2>
            <button
              type="button"
              ref={pad}
              onClick={press}
              style={{
                width: '100%',
                height: '14cqw',
                border: 0,
                borderRadius: 12,
                cursor: 'pointer',
                font: '700 2.2cqw var(--plain)',
                background: phase === 'go' ? '#047857' : phase === 'early' ? '#9a3412' : '#12263f',
                color: 'white',
              }}
            >
              {label}
            </button>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                margin: '1em 0',
                fontFamily: 'var(--mono)',
              }}
            >
              {[0, 1, 2].map((i) => (
                <strong key={i}>{times[i] ?? '—'} ms</strong>
              ))}
            </div>
            <p aria-live="polite">
              {times.length === 3
                ? 'ค่ากลางของสามรอบ = ' + [...times].sort((a, b) => a - b)[1] + ' ms'
                : 'รอคำว่า “กดเลย!” แล้วกดปุ่มเดิมอีกครั้ง'}
            </p>
          </div>
          <div style={{ display: 'grid', gap: '.8em' }}>
            <div className="card card-accent">
              <h2>คนแรก · ลองโกงเกม</h2>
              <p>
                หยุด Simulation เก็บสำเนา LAB 1 เปิดโค้ดเกมด้วย C วางใน Code → Text แล้วเริ่มใหม่ รอ Ready
                แล้วกดก่อนสัญญาณ หา FOUL ใน Serial Monitor
              </p>
            </div>
            <div className="card card-amber">
              <h2>ส่งเมาส์ให้เพื่อน · เล่นตามกติกา</h2>
              <p>
                รอ D8 ติดแล้วกดปุ่ม D2 ดู Reaction time ช่วยกันหาว่าโค้ดเริ่มจับเวลาตรงไหน ถ้าเวลารอเท่ากันทุกรอบจะเกิดอะไรขึ้น?
              </p>
            </div>
            <button className="code-trigger" data-open-code={meta.codeFile}>
              เปิดโค้ดเกมสำหรับ Tinkercad <kbd>C</kbd>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
