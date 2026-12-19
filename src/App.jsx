import { Playback } from './Playback.jsx';
import classicOrder from './order.json';
import { course as queueCourse } from './queueCourse.jsx';
import { roomCourse } from './roomCourse.jsx';
import { foundation, Foundation } from './Foundation.jsx';
import { QueueLesson } from './QueueLab.jsx';
import { Workshop, Cover } from './Workshop.jsx';
import { speakerScripts } from './speakerScripts.js';
export const classic = new URLSearchParams(location.search).has('classic');
const course = new URLSearchParams(location.search).has('queue') ? queueCourse : roomCourse;
const full = new URLSearchParams(location.search).has('guide');
const useFoundation = course === roomCourse && !classic && !full;
const options = new URLSearchParams(location.search);
const autoplay = useFoundation && options.get('auto') === '1';
const extra = new Set(
  'lab-map bell-test controller dial-wiring desk-check light-wire threshold calibrate curtain-test kit-parts desk-air climate timer silent-test ir-wire ir-scan ir-command uno-map desk-input desk-output timer-choice data-channel twin-lesson remote-hook remote-test handover room-api rule-intro rules-design rules-conflict room-fit team-brief plan'.split(
    ' ',
  ),
);
const expanded = options.get('all') === '1' || extra.has(location.hash.slice(1));
const order = classic
  ? classicOrder
  : Object.keys(course).filter((id) => !useFoundation || expanded || !extra.has(id));
if (useFoundation) {
  const start = order.indexOf('meet-board');
  order.splice(start, order.indexOf('bell-hook') - start, ...Object.keys(foundation));
}
import { Controls } from './Controls.jsx';
import { Mission } from './Mission.jsx';
import { missions } from './missions.js';

const arrows = {
  teal: '#00878f',
  amber: '#ea580c',
  red: '#dc2626',
  slate: '#334155',
  sky: '#38bdf8',
  green: '#10b981',
};

function ArrowMarkers() {
  return (
    <svg aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        {Object.entries(arrows).map(([name, color]) => (
          <marker
            key={name}
            id={'arr-' + name}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M1 1.5 L9 5 L1 8.5 Z" fill={color} />
          </marker>
        ))}
      </defs>
    </svg>
  );
}

function Slide({ id, number }) {
  const intro = useFoundation && foundation[id];
  const lesson = classic ? null : intro || course[id];
  const { default: Content, meta } = lesson?.title
    ? { default: intro ? Foundation : useFoundation ? Workshop : QueueLesson, meta: lesson }
    : require('./slides/' + id + '.jsx');
  const teaching = useFoundation && !intro;
  const Page = teaching && id === 'welcome' ? Cover : Content;
  const mission = classic && missions[id] && (
    <div className="mission-slot">
      <Mission mission={missions[id]} slideId={id} />
    </div>
  );

  return (
    <section
      id={id}
      hidden
      className={[
        'slide',
        intro && 'foundation',
        teaching && 'teaching',
        teaching && autoplay && 'autoplay',
        meta.className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-labelledby={'heading-' + id}
      data-act={meta.act}
      data-code-file={meta.codeFile}
      data-notes={
        speakerScripts[id] ||
        (teaching && lesson.time
          ? '**' + lesson.time + '** ' + lesson.notes
          : (lesson?.notes ?? require('./notes/' + id + '.md')))
      }
    >
      <div className="canvas">
        <Playback.Provider value={teaching && autoplay ? id : null}>
          <Page id={id} lesson={lesson} mission={mission} />
        </Playback.Provider>
        <p className="folio">
          {number} / {order.length}
        </p>
      </div>
    </section>
  );
}

export function App() {
  return (
    <>
      <main aria-label="สไลด์สอน ComCamp #25">
        {order.map((id, index) => (
          <Slide key={id} id={id} number={index + 1} />
        ))}
      </main>
      <ArrowMarkers />
      <Controls
        count={order.length}
        switchDeck={
          useFoundation && {
            label: expanded ? 'กลับชุดสอนหลัก' : 'เปิดชุดเต็มพร้อมบทเสริม',
            open() {
              const url = new URL(location.href);
              const current = document.querySelector('.scene-on').id;
              const index = order.indexOf(current);
              url.hash = order
                .slice(0, index + 1)
                .reverse()
                .find((id) => !extra.has(id));
              if (expanded) url.searchParams.set('all', '0');
              else url.searchParams.set('all', '1');
              location.assign(url);
            },
          }
        }
      />
    </>
  );
}
