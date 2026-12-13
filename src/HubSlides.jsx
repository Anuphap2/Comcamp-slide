import { Cue, useFrame, useSequence } from './Playback.jsx';
import { useState } from 'react';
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
export function Predict({ situation, choices, heading, visual }) {
  const [manual, pick] = useState(null);
  const frame = useFrame(8000);
  const answer = frame === null ? manual : (frame % (choices.length + 1)) - 1;
  const showing = answer !== null && answer >= 0;
  return (
    <div className="grid-2 hub-quiz">
      <div className="card card-accent">
        {heading || <h2>ลองทายก่อน</h2>}
        <p><KeepTerms>{situation}</KeepTerms></p>
        {!heading && (
          <div className="hub-answer" aria-live="polite">
            {answer === null ? 'เลือกคำตอบ แล้วลองพิสูจน์กับเพื่อน' : choices[answer][1]}
          </div>
        )}
      </div>
      <div>
        {heading && <h2>{showing ? 'ถ้าเลือกข้อ ' + (answer + 1) : 'ลองทายก่อน'}</h2>}
        {visual}
        {choices.map(([choice], i) => (
          <Cue
            className="room-net"
            key={choice}
            aria-pressed={i === answer}
            onClick={() => pick(answer === i ? null : i)}
          >
            <b>{i + 1}</b>
            {choice}
          </Cue>
        ))}
        {heading && (
          <p className="quiz-result" aria-live="polite">
            {showing && choices[answer][1]}
          </p>
        )}
      </div>
    </div>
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
