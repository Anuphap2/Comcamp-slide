import { RoomSequence } from './RoomSequence.jsx';
import { useContext } from 'react';
import { Playback } from './Playback.jsx';
import { RoomArt } from './SmartRoom.jsx';
import { Predict } from './HubSlides.jsx';
import { AgendaLines, KeepTerms, Visual } from './SlideText.jsx';
import { thaiKeep, thaiTree } from './thaiWrap.js';
import { ComcampMark } from './ComcampMark.jsx';
import './styles/workshop.css';

export function Cover() {
  return (
    <>
      <div className="intro-label">Arduino & IoT　·　CS MJU</div>
      <div className="intro-stage">
        <ComcampMark className="cover-mark" />
        <h1 id="heading-welcome">Sense. Decide. <span>Act.</span></h1>
        <div className="intro-explain">
          <p>
            {thaiKeep('จะเกิดอะไรขึ้นถ้าของธรรมดาบนโต๊ะ')}
            <br />
            {thaiKeep('เริ่มรับรู้ ตัดสินใจ')}
            <br />
            {thaiKeep('และตอบสนองเองได้?')}
          </p>
          <p className="cover-topic">{thaiKeep('5–7 ก.พ. 2570 · 3 วัน 2 คืน')}</p>
          <nav>
            <button id="welcome-start-btn">{thaiKeep('เริ่มบทเรียน →')}</button>
          </nav>
        </div>
        <figure>
          <RoomArt />
        </figure>
      </div>
      <p className="cover-credit">
        <span className="nw">{thaiKeep('ค่ายยุวชนคอมพิวเตอร์ ครั้งที่ 25')}</span> ·{' '}
        <span className="nw">{thaiKeep('สาขาวิทยาการคอมพิวเตอร์')}</span>{' '}
        <span className="nw">{thaiKeep('มหาวิทยาลัยแม่โจ้')}</span>
      </p>
    </>
  );
}

function BellSignal() {
  return (
    <svg
      viewBox="0 0 480 122"
      role="img"
      aria-label="ปล่อยปุ่มได้ HIGH กดค้างสามวินาทีได้ LOW หลายรอบ แล้วกลับเป็น HIGH เมื่อปล่อย"
    >
      <g fill="#0e2037" fontSize="21" textAnchor="middle" fontWeight="600">
        <text x="61" y="24">
          ปล่อย
        </text>
        <text x="240" y="24">
          กดค้าง 3 วินาที
        </text>
        <text x="419" y="24">
          ปล่อย
        </text>
      </g>
      <path d="M14 43H108V77H372V43H466" fill="none" stroke="#00685e" strokeWidth="5" />
      {[150, 240, 330].map((x) => (
        <g key={x}>
          <circle cx={x} cy="77" r="6" fill="#a3360c" />
          <text x={x} y="108" textAnchor="middle" fontSize="20" fill="#a3360c" fontWeight="600">
            LOW
          </text>
        </g>
      ))}
    </svg>
  );
}

function Sequence({ steps, agenda = false }) {
  const Description = agenda ? AgendaLines : KeepTerms;
  return (
    <ol className="sequence">
      {steps.map(([head, text]) => (
        <li key={head}>
          <h2>{thaiKeep(head.replace(/^\d+ · /, ''))}</h2>
          <p><Description>{thaiKeep(text)}</Description></p>
        </li>
      ))}
    </ol>
  );
}

// Short action cues beside a diagram (same pattern as the foundation pages).
// A cue is a string or { text }, { caution } for a safety cue, or { node } for custom content.
// `keep` on a cue lets it travel to the next page (data-keep, see pageTurn.js).
export function Cues({ cues, check, warn, numbered, source }) {
  const items = [...cues];
  if (check) items.push(warn ? { caution: check } : { note: check });
  return (
    <div className="intro-explain">
      <ul className={'intro-cues' + (numbered ? ' numbered' : '')} role="list">
        {items.map((cue, i) =>
          cue.node ? (
            <li className="plain" key={i}>{cue.node}</li>
          ) : cue.caution ? (
            <li className="caution" data-keep={cue.keep} key={i}><KeepTerms>{thaiKeep(cue.caution)}</KeepTerms></li>
          ) : cue.note ? (
            <li className="note" key={i}><KeepTerms>{thaiKeep(cue.note)}</KeepTerms></li>
          ) : (
            <li data-keep={cue.keep} key={i}><KeepTerms>{thaiKeep(cue.text ?? cue)}</KeepTerms></li>
          ),
        )}
      </ul>
      {source}
    </div>
  );
}

export function Workshop({ id, lesson }) {
  const { act, title, view, steps, check, codeFile, cues, numbered, warn, tone, quizVisual } = lesson;
  const readyView = thaiTree(view);
  const heading = (
    <h1 id={'heading-' + id}>
      <KeepTerms>{thaiKeep(title)}</KeepTerms>
    </h1>
  );
  const hint = (
    <p className={'lesson-hint' + (tone ? ' cue' : '') + (tone === 'caution' ? ' caution' : '')}>
      <KeepTerms>{thaiKeep(check)}</KeepTerms>
    </p>
  );
  const source = codeFile && (
    <button className="code-trigger" data-open-code={codeFile}>
      เปิด {thaiKeep(codeFile)} <kbd>C</kbd>
    </button>
  );
  const quiz = view?.type === Predict;
  let body;
  const autoplay = useContext(Playback);
  if (cues) {
    return (
      <>
        <div className="intro-label">{thaiKeep(act)}</div>
        <div className="intro-stage cue-stage">
          {heading}
          <Cues cues={cues} check={check} warn={warn} numbered={numbered} source={source} />
          <figure>
            <Visual element={readyView} />
          </figure>
        </div>
      </>
    );
  }
  if (autoplay && (id === 'room-demo' || id === 'room-twin')) {
    body = (
      <>
        {heading}
        <RoomSequence mobile={id === 'room-twin'} />
        {hint}
      </>
    );
  } else if (quiz) {
    body = (
      <Predict {...readyView.props} heading={heading} hint={hint} visual={id === 'bell-hook' ? <div className="bell-signal"><BellSignal /></div> : quizVisual} />
    );
  } else if (steps && id !== 'plan') {
    body = (
      <div className={view ? 'lesson-split' : 'lesson-split text-only'}>
        <div>
          {heading}
          {hint}
          <Visual element={readyView} />
          {source}
        </div>
        <Sequence steps={steps} agenda={id === 'lab-map'} />
      </div>
    );
  } else {
    body = (
      <>
        {heading}
        {steps ? <Sequence steps={steps} agenda /> : readyView}
        <div className="lesson-end">
          {hint}
          {source}
        </div>
      </>
    );
  }
  return (
    <>
      <div className="intro-label">{thaiKeep(act)}</div>
      <div className="lesson-stage">{body}</div>
    </>
  );
}
