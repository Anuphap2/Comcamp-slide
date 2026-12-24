import { useEffect, useState } from 'react';
import { Segmented } from './activities/kit.jsx';

export const pitchMinutes = [5, 6, 7, 8, 9, 10];

// Elapsed time comes from timestamps, so sleep, reload and leaving the slide cannot stop the clock.
export function PitchTimer({ saved, onSave }) {
  const minutes = saved?.minutes ?? 5;
  const total = minutes * 60000;
  const spent = saved?.spent ?? 0;
  const startedAt = saved?.startedAt ?? null;
  const read = () => Math.min(total, spent + (startedAt ? Math.max(0, Date.now() - startedAt) : 0));
  const [, redraw] = useState(0);
  const elapsed = read();
  const finished = elapsed >= total;
  const running = startedAt != null && !finished;
  const left = Math.ceil((total - elapsed) / 1000);

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => redraw(n => n + 1);
    const timer = setInterval(tick, 200);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running]);

  const toggle = () => onSave(
    running ? { minutes, startedAt: null, spent: read() } : { minutes, startedAt: Date.now(), spent: finished ? 0 : spent },
  );
  return <section className="pitch" aria-label="นาฬิกาซ้อมนำเสนอ">
    <p>เวลารวมต่อทีม (นาที)</p>
    <Segmented label="เวลารวมต่อทีม (นาที)" options={pitchMinutes.map(n => [n, n])} value={minutes}
      disabled={running || spent > 0 || finished} onChange={n => onSave({ minutes: n, spent: 0, startedAt: null })} />
    <div className="pitch-clock">
      <p role="timer"><strong>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</strong></p>
      <p>{finished ? 'หมดเวลาแล้ว' : 'เวลาที่เหลือ'}</p>
      <div className="lesson-track" aria-hidden="true">
        <span style={{ transform: `scaleX(${elapsed / total})` }} />
      </div>
    </div>
    <p className="pitch-announce" role="status">{finished ? "หมดเวลาแล้ว" : ""}</p>
    <div className="pitch-controls">
      <button type="button" className="wp-btn wp-btn--filled" onClick={toggle}>
        {running ? 'หยุดชั่วคราว' : finished ? 'ซ้อมอีกรอบ' : spent ? 'ไปต่อ' : 'เริ่มจับเวลา'}
      </button>
      <button type="button" className="wp-btn wp-btn--tonal" disabled={!startedAt && !spent}
        onClick={() => onSave({ minutes, startedAt: null, spent: 0 })}>เริ่มใหม่</button>
    </div>
  </section>;
}
