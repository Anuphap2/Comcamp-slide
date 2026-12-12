import classicOrder from './order.json';
import { course as queueCourse } from './queueCourse.jsx';
import { roomCourse } from './roomCourse.jsx';
import { QueueLesson } from './QueueLab.jsx';
export const classic = new URLSearchParams(location.search).has('classic');
const course = new URLSearchParams(location.search).has('queue') ? queueCourse : roomCourse;
const order = classic ? classicOrder : Object.keys(course);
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
  const lesson = classic ? null : course[id];
  const { default: Content, meta } = lesson?.title
    ? { default: QueueLesson, meta: lesson }
    : require('./slides/' + id + '.jsx');
  const mission = classic && missions[id] && (
    <div className="mission-slot">
      <Mission mission={missions[id]} slideId={id} />
    </div>
  );

  return (
    <section
      id={id}
      hidden
      className={['slide', meta.className].filter(Boolean).join(' ')}
      aria-labelledby={'heading-' + id}
      data-act={meta.act}
      data-code-file={meta.codeFile}
      data-notes={lesson?.notes ?? require('./notes/' + id + '.md')}
    >
      <div className="canvas">
        <Content id={id} lesson={lesson} mission={mission} />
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
      <Controls count={order.length} />
    </>
  );
}
