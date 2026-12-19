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
  return (
    <div className="grid-2 hub-quiz">
      <div className="card card-accent">
        {heading || <h2>ชวนคิดก่อนลงมือ</h2>}
        <p><KeepTerms>{situation}</KeepTerms></p>
      </div>
      <div>
        <h2>ยกมือเลือกคำตอบ</h2>
        {visual}
        {choices.map(([choice], i) => (
          <div className="room-net choice-item" key={choice}>
            <b>{i + 1}</b>
            <span>{choice}</span>
          </div>
        ))}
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
