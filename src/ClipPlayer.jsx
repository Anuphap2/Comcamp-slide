import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import './styles/clip-player.css';

const LENGTH = 16;
const GUESS = 7;

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)');
function onReducedChange(notify) {
  const query = reduced();
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
}
const clock = (t) => '0:' + String(Math.floor(t)).padStart(2, '0');

const ICONS = {
  play: <path d="M5 2 18 10 5 18Z" />,
  pause: <path d="M4 3h4.5v14H4Zm7.5 0H16v14h-4.5Z" />,
  replay: (
    <>
      <path d="M4.6 6.6A6.7 6.7 0 1 1 3.3 11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M2 1.6V8.6H9Z" />
    </>
  ),
};

// `children` draws one frame: ({ t, still }) => <svg/>, t in seconds from 0 to 16.
export function ClipPlayer({ label, children }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const still = useSyncExternalStore(onReducedChange, () => reduced().matches);
  const root = useRef(null);
  const run = useRef({ t: 0, last: 0, frame: 0, held: false }).current;

  function seek(next) {
    run.t = next;
    setT(next);
  }
  function stop() {
    cancelAnimationFrame(run.frame);
    run.held = false;
    setPlaying(false);
  }
  function tick(now) {
    // The cap keeps a hidden tab from skipping ahead when it comes back.
    const passed = run.last ? Math.min((now - run.last) / 1000, 0.1) : 0;
    run.last = now;
    if (!run.held) {
      const end = run.t < GUESS ? GUESS : LENGTH;
      seek(Math.min(run.t + passed, end));
      if (run.t === end) return stop();
    }
    run.frame = requestAnimationFrame(tick);
  }
  function toggle() {
    if (playing) return stop();
    if (run.t === LENGTH) seek(0);
    run.last = 0;
    setPlaying(true);
    run.frame = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const slide = root.current.closest('.slide');
    const rewind = () => {
      stop();
      seek(0);
    };
    slide?.addEventListener('slideleave', rewind);
    return () => {
      slide?.removeEventListener('slideleave', rewind);
      cancelAnimationFrame(run.frame);
    };
  }, []);

  const [icon, action] = playing ? ['pause', 'หยุด']
    : t === 0 ? ['play', 'เล่น']
    : t === GUESS ? ['play', 'ดูเฉลย']
    : t === LENGTH ? ['replay', 'เล่นใหม่']
    : ['play', 'เล่นต่อ'];

  return (
    <div className="clip-player" role="group" aria-label={label} ref={root}>
      <div className="clip-picture" onClick={toggle}>{children({ t, still })}</div>
      <div className="clip-bar">
        <button type="button" onClick={toggle}>
          <svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">{ICONS[icon]}</svg>
          {action}
        </button>
        <input
          type="range"
          min="0"
          max={LENGTH}
          // Free movement while playing; when stopped, steps let a drag land exactly on 7.
          step={playing ? 'any' : 0.25}
          value={t}
          aria-label="เลื่อนเวลาในคลิป"
          aria-valuetext={`วินาทีที่ ${Math.floor(t)} จาก ${LENGTH} วินาที`}
          style={{ '--at': t / LENGTH, '--guess': GUESS / LENGTH }}
          onChange={(e) => seek(e.target.valueAsNumber)}
          // Time waits while the thumb is held, so a drag cannot run into the stop at 7.
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            run.held = true;
          }}
          onLostPointerCapture={() => { run.held = false; }}
        />
        <span className="clip-time">{clock(t)} / {clock(LENGTH)}</span>
      </div>
    </div>
  );
}
