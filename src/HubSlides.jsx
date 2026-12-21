import { Cue, useFrame, useSequence } from './Playback.jsx';
import { useState } from 'react';
import { publishQuiz } from './live/sync.js';
import { KeepTerms, Syntax } from './SlideText.jsx';
import './styles/hub.css';

// Keep the teaching excerpts alongside the prediction and its explanation.
export function Walk({ code, rows }) {
  return (
    <div className="grid-2 hub-walk">
      <pre><Syntax>{code}</Syntax></pre>
      <div>
        {rows.map(([title, body]) => (
          <div key={title}>
            <strong>{title}</strong>
            <p><KeepTerms>{body}</KeepTerms></p>
          </div>
        ))}
      </div>
    </div>
  );
}
const CHOICE_ICONS = {
  lamp: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z" />
      <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
    </>
  ),
};

/* A trailing "(…)" aside wraps as one unit instead of splitting the words before it. */
function keepAside(text) {
  const m = /^(.*\S)\s+(\([^()]+\))$/.exec(text);
  return m ? (
    <>
      {m[1]} <span className="nw">{m[2]}</span>
    </>
  ) : (
    text
  );
}

export function Predict({ quizId, solution, situation, choices, heading, hint, visual, prompt = 'เลือกคำตอบบนมือถือ' }) {
  const [revealed, setRevealed] = useState(false);
  const poll = solution === 'poll';
  function toggleReveal() {
    publishQuiz(quizId, revealed ? null : solution);
    setRevealed(!revealed);
  }
  const quiz = (
    <div className="grid-2 hub-quiz">
      <div className="card card-accent">
        {heading || <h2>ชวนคิดก่อนลงมือ</h2>}
        {situation && <p><KeepTerms>{situation}</KeepTerms></p>}
        <button type="button" className="quiz-reveal" onClick={toggleReveal}>
          {revealed ? 'เปิดให้ตอบอีกครั้ง' : poll ? 'ปิดโหวต' : 'เฉลย'}
        </button>
      </div>
      <div>
        {prompt && <h2>{revealed ? 'เฉลยข้อ ' + solution : prompt}</h2>}
        {visual}
        {choices.map(([choice, , icon], i) => (
          <div className="room-net choice-item" key={choice} data-current={revealed && solution === i + 1}>
            <b>{revealed && solution === i + 1 ? '✓' : i + 1}</b>
            {icon && (
              <svg className="choice-icon" viewBox="0 0 24 24" aria-hidden="true">
                {CHOICE_ICONS[icon]}
              </svg>
            )}
            <span>{keepAside(choice)}</span>
          </div>
        ))}
      </div>
    </div>
  );
  if (!hint) return quiz;
  return (
    <>
      {quiz}
      {revealed && !prompt
        ? <p className="lesson-hint" role="status">{poll ? 'ข้อนี้ไม่มีถูกผิด' : 'คำตอบที่ถูกคือข้อ ' + solution}</p>
        : hint}
    </>
  );
}
export function WireList({ rows }) {
  const [active, show] = useSequence(rows.length);
  return (
    <div className="grid-2 hub-links">
      <div className="hub-diagram">
        <div>
          ต้นทาง <span>ปลายทาง · จับคู่ตามลำดับ</span>
        </div>
        {rows.map(([a, b], i) => (
          <div className={i === active ? 'selected' : ''} key={a}>
            {a}
            <i />
            {b}
          </div>
        ))}
      </div>
      <div>
        {rows.map(([a, b, hint], i) => (
          <Cue key={a} className="room-net" onClick={() => show(i)} aria-pressed={active === i}>
            <b>{i + 1}</b>
            {hint}
          </Cue>
        ))}
      </div>
    </div>
  );
}
