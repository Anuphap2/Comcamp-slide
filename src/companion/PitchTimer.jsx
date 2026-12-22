import { useEffect, useRef, useState } from 'react';
import { thaiKeep } from '../thaiWrap.js';

// Elapsed time comes from timestamps, so sleep, reload and leaving the slide cannot stop the clock.
export function PitchTimer({ parts, saved, onSave }) {
  const total = parts.reduce((sum, [seconds]) => sum + seconds, 0) * 1000;
  const spent = saved?.spent ?? 0;
  const startedAt = saved?.startedAt ?? null;
  const read = () => Math.min(total, spent + (startedAt ? Math.max(0, Date.now() - startedAt) : 0));
  const [, redraw] = useState(0);
  const elapsed = read();
  const finished = elapsed >= total;
  const running = startedAt != null && !finished;
  let end = 0;
  let index = 0;
  for (; index < parts.length; index++) {
    end += parts[index][0] * 1000;
    if (elapsed < end) break;
  }
  const current = Math.min(index, parts.length - 1);
  const [seconds, name] = parts[current];
  const left = finished ? 0 : Math.ceil((end - elapsed) / 1000);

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

  // Buzz only at a change seen live, never when catching up after sleep or a return to the slide.
  const seen = useRef({ step: index, at: Date.now() });
  useEffect(() => {
    const before = seen.current;
    seen.current = { step: index, at: Date.now() };
    if (index === before.step + 1 && startedAt && Date.now() - before.at < 1500
      && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(200);
  });

  const toggle = () => onSave(
    running ? { startedAt: null, spent: read() } : { startedAt: Date.now(), spent: finished ? 0 : spent },
  );
  return <section className="pitch" aria-label="นาฬิกาซ้อมขาย">
    <div className="pitch-clock">
      <p>{finished ? 'ครบ 2 นาทีแล้ว' : `ช่วงที่ ${current + 1} จาก ${parts.length}`}</p>
      <p role="timer"><strong>{left}</strong> วินาที</p>
      <p>{thaiKeep(finished ? 'ปรับตรงไหนแล้วลองอีกรอบได้' : name)}</p>
      <div className="lesson-track" aria-hidden="true">
        <span style={{ transform: `scaleX(${finished ? 1 : 1 - (end - elapsed) / (seconds * 1000)})` }} />
      </div>
    </div>
    <p className="pitch-announce" role="status">
      {finished ? 'ครบ 2 นาทีแล้ว' : startedAt || spent ? `ช่วงที่ ${current + 1} ${name}` : ''}
    </p>
    <div className="pitch-controls">
      <button type="button" className="wp-btn wp-btn--filled" onClick={toggle}>
        {running ? 'หยุดชั่วคราว' : finished ? 'ซ้อมอีกรอบ' : spent ? 'ไปต่อ' : 'เริ่มจับเวลา'}
      </button>
      <button type="button" className="wp-btn wp-btn--tonal" disabled={!startedAt && !spent}
        onClick={() => onSave({ startedAt: null, spent: 0 })}>เริ่มใหม่</button>
    </div>
    <ol className="pitch-parts">
      {parts.map(([length, label], i) =>
        <li key={label} aria-current={!finished && i === current ? 'step' : undefined}>
          <b>{thaiKeep(`${length} วิ`)}</b><span>{thaiKeep(label)}</span>
        </li>)}
    </ol>
  </section>;
}
