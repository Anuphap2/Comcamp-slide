import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import './styles/clip-player.css';

const LENGTH = 16;
// Every clip asks its question at 7 s and answers at 8 s. The clock stands at 7 for THINK seconds.
const ASK = 7;
const ANSWER = 8;
const THINK = 4;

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
};

// Plays by itself and loops for as long as its slide is on screen.
// `children` draws one frame: ({ t, left, still }) => <svg/>. t runs from 0 to 16 s, left is the
// share of thinking time still to go. The last frame has to match the first.
export function ClipPlayer({ label, children }) {
  const [{ t, wait }, show] = useState({ t: 0, wait: 0 });
  const [playing, setPlaying] = useState(false);
  const still = useSyncExternalStore(onReducedChange, () => reduced().matches);
  const root = useRef(null);
  const run = useRef({ t: 0, wait: 0, last: 0, frame: 0, held: false }).current;

  function seek(next, waited = 0) {
    run.t = next;
    run.wait = waited;
    show({ t: next, wait: waited });
  }
  function stop() {
    cancelAnimationFrame(run.frame);
    run.held = false;
    setPlaying(false);
  }
  function play() {
    cancelAnimationFrame(run.frame);
    run.last = 0;
    setPlaying(true);
    run.frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    // The cap keeps a hidden tab from skipping ahead when it comes back.
    const passed = run.last ? Math.min((now - run.last) / 1000, 0.1) : 0;
    run.last = now;
    if (!run.held) {
      const next = run.t + passed;
      if (run.t === ASK && run.wait < THINK) seek(ASK, run.wait + passed);
      else if (run.t < ASK && next >= ASK) seek(ASK);
      else seek(next % LENGTH);
    }
    run.frame = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const slide = root.current.closest('.slide');
    const enter = () => {
      seek(0);
      if (!reduced().matches) play();
    };
    const leave = () => {
      stop();
      seek(0);
    };
    slide.addEventListener('slideenter', enter);
    slide.addEventListener('slideleave', leave);
    if (!slide.hidden) enter();
    return () => {
      slide.removeEventListener('slideenter', enter);
      slide.removeEventListener('slideleave', leave);
      cancelAnimationFrame(run.frame);
    };
  }, []);

  const toggle = playing ? stop : play;
  const waited = wait + Math.min(Math.max(t - ASK, 0), ANSWER - ASK);
  const left = 1 - Math.min(waited / (THINK + ANSWER - ASK), 1);

  return (
    <div className="clip-player" role="group" aria-label={label} ref={root}>
      <div className="clip-picture" onClick={toggle}>{children({ t, left, still })}</div>
      <div className="clip-bar">
        <button type="button" onClick={toggle} data-playing={playing}>
          <svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">{ICONS[playing ? 'pause' : 'play']}</svg>
          {playing ? 'หยุด' : t === 0 ? 'เล่น' : 'เล่นต่อ'}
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
          style={{ '--at': t / LENGTH, '--ask': ASK / LENGTH }}
          onChange={(e) => seek(e.target.valueAsNumber)}
          // Time waits while the thumb is held.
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
