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

// Plays by itself and loops for as long as its slide is on screen.
// `children` draws one frame: ({ t, left, still }) => <svg/>. t runs from 0 to 16 s, left is the
// share of thinking time still to go. The last frame has to match the first.
export function ClipPlayer({ label, children }) {
  const [{ t, wait }, show] = useState({ t: 0, wait: 0 });
  const [playing, setPlaying] = useState(false);
  const still = useSyncExternalStore(onReducedChange, () => reduced().matches);
  const root = useRef(null);
  const run = useRef({ t: 0, wait: 0, last: 0, frame: 0 }).current;

  function seek(next, waited = 0) {
    run.t = next;
    run.wait = waited;
    show({ t: next, wait: waited });
  }
  function stop() {
    cancelAnimationFrame(run.frame);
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
    const next = run.t + passed;
    if (run.t === ASK && run.wait < THINK) seek(ASK, run.wait + passed);
    else if (run.t < ASK && next >= ASK) seek(ASK);
    else seek(next % LENGTH);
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

  // `wait` only counts while the clock stands at 7. Past it, the thinking time has been used up.
  const waited = t > ASK ? THINK + t - ASK : wait;
  const left = 1 - Math.min(waited / (THINK + ANSWER - ASK), 1);

  return (
    <div className="clip-player" ref={root}>
      <button
        className="clip-picture"
        type="button"
        aria-label={`${playing ? 'หยุดคลิป' : 'เล่นคลิป'}: ${label}`}
        onClick={playing ? stop : play}
      >
        {children({ t, left, still })}
      </button>
    </div>
  );
}
