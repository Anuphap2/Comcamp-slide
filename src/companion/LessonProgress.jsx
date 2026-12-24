import { useLayoutEffect, useRef } from 'react';
import { lessonParts } from '../lessonParts.js';

const partOf = new Map(lessonParts.flatMap(([label, ids]) => ids.map((id) => [id, label])));

// In px. Every line has round ends, and two neighbours keep GAP clear between them.
const LINE = 4;
const GAP = 4;
const MID = 10; // half the height of .cmp-progress
const CAP = LINE / 2;
const STEP = LINE + GAP; // centre to centre, from the end of one line to the start of the next
const WAVE = 40;

// The page each part of the lesson ends on. Without a slide list it is all one part.
function partEnds(deck, total) {
  const part = (page) => partOf.get(deck?.[page - 1]?.id);
  const ends = [];
  for (let page = 1; page <= total; page++) {
    if (page === total || part(page) !== part(page + 1)) ends.push(page);
  }
  return ends;
}

function wavePath(end, crest, drift) {
  const height = crest * Math.min(1, (end - CAP) / WAVE); // a short line has no room for a full wave
  const point = (x) => `${x.toFixed(2)} ${(MID + height * Math.sin(((x - drift) / WAVE) * 2 * Math.PI)).toFixed(2)}`;
  let path = `M${point(CAP)}`;
  for (let x = CAP + 2; x < end; x += 2) path += `L${point(x)}`;
  return `${path}L${point(end)}`;
}

// How far the lesson has come. Following the presenter it is a wave, which runs on when the lesson moves
// and then rests. Looking back it lies flat, and what has been taught since shows up to the presenter's mark.
export function LessonProgress({ value, presenter, total, live, deck }) {
  const box = useRef(null);
  const motion = useRef({ at: { drift: 0 }, speed: { head: 0, mark: 0, crest: 0, rise: 0, drift: 0 } });

  useLayoutEffect(() => {
    const [track, stop, taught, done, mark] = box.current.firstChild.children;
    const { at, speed } = motion.current;
    const ends = partEnds(deck, total);
    const behind = presenter > value;
    let last;
    let goal;
    let frame;
    let before;

    // The first line starts and the last one ends flush with the text above.
    const endOf = (page) => (page / total) * (last + CAP + GAP) - CAP - GAP;

    const aim = () => {
      last = box.current.clientWidth - CAP;
      const reach = (index) => (index + 1 < total ? Math.min(Math.max(endOf(index + 1), CAP), last - STEP) : last);
      const markAt = behind ? Math.max(reach(presenter), CAP + STEP) : reach(presenter);
      const head = behind ? Math.min(reach(value), markAt - STEP) : markAt;
      goal = { head, mark: markAt, crest: live ? 3 : 0, rise: behind ? 5 : 0 };
    };

    const lines = (from, to) => {
      let path = '';
      for (const page of ends) {
        const end = Math.min(endOf(page), to);
        if (end < from) continue;
        path += `M${from} ${MID}H${end}`;
        from = endOf(page) + STEP;
      }
      return path;
    };

    const draw = () => {
      const next = at.mark + STEP;
      const since = lines(at.head + STEP, at.mark - STEP);
      track.setAttribute('d', since + lines(next, last));
      stop.setAttribute('d', next < last + CAP ? `M${last} ${MID}h0` : '');
      taught.setAttribute('d', since);
      done.setAttribute('d', wavePath(at.head, at.crest, at.drift));
      mark.setAttribute('d', at.rise > 0.1 ? `M${at.mark} ${MID - at.rise}v${at.rise * 2}` : '');
    };

    const finish = () => {
      Object.assign(at, goal);
      for (const key in speed) speed[key] = 0;
      draw();
    };

    const move = (time) => {
      const seconds = before ? Math.min(time - before, 32) / 1000 : 0;
      before = time;
      at.drift += speed.drift * seconds;
      speed.drift *= 1 - 2 * seconds;
      let moving = Math.abs(speed.drift) > 2;
      for (const key in goal) {
        // M3 Expressive default spatial spring
        speed[key] += ((goal[key] - at[key]) * 380 - speed[key] * 31) * seconds;
        at[key] += speed[key] * seconds;
        moving ||= Math.abs(goal[key] - at[key]) > 0.05 || Math.abs(speed[key]) > 1;
      }
      if (!moving) return finish();
      draw();
      frame = requestAnimationFrame(move);
    };

    aim();
    if (at.head === undefined || matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
    else {
      if (live && (at.head !== goal.head || at.crest !== goal.crest)) speed.drift = goal.head < at.head ? -160 : 160;
      frame = requestAnimationFrame(move);
    }

    const refit = () => {
      if (box.current.clientWidth - CAP === last) return; // the address bar and the keyboard change only the height
      cancelAnimationFrame(frame);
      aim();
      finish();
    };
    addEventListener('resize', refit);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', refit);
    };
  }, [value, presenter, total, live, deck]);

  const part = partOf.get(deck?.[value]?.id);
  return (
    <div
      ref={box}
      className="cmp-progress"
      role="progressbar"
      aria-label="ตำแหน่งในบทเรียน"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={value + 1}
      aria-valuetext={`หน้า ${value + 1} จาก ${total}${part ? ` ช่วง${part}` : ''}`}
    >
      <svg aria-hidden="true" strokeWidth={LINE}>
        {/* track, stop, taught, done, mark */}
        <path className="cmp-progress-track" />
        <path />
        <path className="cmp-progress-taught" />
        <path />
        <path />
      </svg>
    </div>
  );
}
