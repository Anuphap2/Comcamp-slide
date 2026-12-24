import { thaiKeep } from '../thaiWrap.js';
import { Breadboard, Buzzer, JumperWire, PushButton } from '../CircuitArt.jsx';
import { Icon } from './icons.jsx';
import { Activity } from './Activity.jsx';
import { PartCard } from './activities/kit.jsx';
import { IdeaWorkshop, PromptWorkshop } from './IdeaWorkshop.jsx';
import { PitchTimer } from './PitchTimer.jsx';
import { Snippet } from './Snippet.jsx';
import './lesson.css';

// Checklists of real parts: a picture to hold against the thing on the table.
const partArt = {
  'kit-basics': [
    <PartCard box="-15 1 270 180"><JumperWire /></PartCard>,
    <PartCard box="-112 -71 225 150"><PushButton /></PartCard>,
    <PartCard box="-112 -70 225 150"><Buzzer /></PartCard>,
    <PartCard box="-112 -75 225 150"><g transform="rotate(-90)"><Breadboard /></g></PartCard>,
  ],
};

function Tasks({ steps, art, done = [], setDone }) {
  return <div className={art ? 'lesson-list lesson-list--parts' : 'lesson-list'}>
    {steps.length > 1 && <div className="lesson-progress">
      <div role="status">
        <strong>{done.length === steps.length ? 'เช็กครบแล้ว' : 'เช็กลิสต์'}</strong>
        <span>{done.length} จาก {steps.length}</span>
      </div>
      <div className="lesson-track" aria-hidden="true">
        <span style={{ transform: `scaleX(${done.length / steps.length})` }} />
      </div>
    </div>}
    {steps.map((step, i) => <label key={i}>
      {art?.[i]}
      <input type="checkbox" checked={done.includes(i)} onChange={e => setDone(e.target.checked ? [...done, i] : done.filter(n => n !== i))} />
      {Array.isArray(step)
        ? <span><strong>{thaiKeep(step[0])}</strong>{thaiKeep(step[1])}</span>
        : <span>{thaiKeep(step)}</span>}
    </label>)}
  </div>;
}

function Choices({ choices, answer, onAnswer, result }) {
  const closed = result === 'poll' || (Number.isInteger(result) && result >= 1 && result <= choices.length);
  const message = !closed
    ? answer == null ? 'เลือกได้ 1 ข้อ' : 'เลือกข้อ ' + (answer + 1) + ' แล้ว · เปลี่ยนคำตอบได้'
    : result === 'poll' ? 'ปิดโหวตแล้ว · ข้อนี้ไม่มีถูกผิด'
    : answer == null ? 'เฉลยข้อ ' + result
    : answer + 1 === result ? 'ถูกแล้ว! คำตอบคือข้อ ' + result
    : 'เราเลือกข้อ ' + (answer + 1) + ' · คำตอบที่ถูกคือข้อ ' + result;
  return <fieldset className="lesson-choices" disabled={closed}>
    <legend aria-live="polite">{message}</legend>
    {choices.map((choice, i) => <label key={i} className={result === i + 1 ? 'correct' : ''}>
      <input type="radio" name="guess" checked={i === answer} onChange={() => onAnswer(i)} />
      <b>{i + 1}</b><span>{thaiKeep(choice)}</span><Icon name="check" />
    </label>)}
  </fieldset>;
}

function Symptoms({ symptoms }) {
  return <div className="lesson-symptoms">{symptoms.map(([name, first, rest]) =>
    <details key={name}>
      <summary>{thaiKeep(name)}<Icon name="chevronRight" /></summary>
      <p><strong>เช็กก่อน</strong>{thaiKeep(first)}</p>
      <p><strong>ยังไม่หาย</strong>{thaiKeep(rest)}</p>
    </details>
  )}</div>;
}

export function Lesson({ id, item, answer, onAnswer, result }) {
  const { prompt, warning, pairs, choices, steps, code, marks, tip, endWarning } = item;
  if (id === 'transfer') {
    return <IdeaWorkshop draft={answer?.draft} onDraft={draft => onAnswer({ ...answer, draft })}>
      <Tasks steps={steps} done={answer?.done} setDone={done => onAnswer({ ...answer, done })} />
      {tip.map(line => <p key={line} className="lesson-tip">{thaiKeep(line)}</p>)}
    </IdeaWorkshop>;
  }
  if (id === 'ai-prompting') {
    const intro = <>
      <p className="lesson-prompt">{thaiKeep(prompt)}</p>
      <p className="wp-warn"><Icon name="warning" /><span>{thaiKeep(warning)}</span></p>
    </>;
    return <PromptWorkshop intro={intro} draft={answer?.draft} onDraft={draft => onAnswer({ ...answer, draft })}>
      <Tasks steps={steps} done={answer?.done} setDone={done => onAnswer({ ...answer, done })} />
    </PromptWorkshop>;
  }
  return <article className={item.stack ? 'lesson lesson--stack' : 'lesson'}>
    <p className="lesson-prompt">{thaiKeep(prompt)}</p>
    {warning && <p className="wp-warn"><Icon name="warning" /><span>{thaiKeep(warning)}</span></p>}
    <Activity id={id} answer={answer} onAnswer={onAnswer} />
    {pairs && <dl className="lesson-data">{pairs.map(([name, text], i) =>
      <div key={i}><dt>{thaiKeep(name)}</dt><dd>{thaiKeep(text)}</dd></div>
    )}</dl>}
    {code && <Snippet code={code} marks={marks} />}
    {choices && <Choices choices={choices} answer={answer} onAnswer={onAnswer} result={result} />}
    {steps && <Tasks steps={steps} art={partArt[id]} done={answer} setDone={onAnswer} />}
    {item.pitchTimer && <PitchTimer saved={answer} onSave={onAnswer} />}
    {item.symptoms && <Symptoms symptoms={item.symptoms} />}
    {tip && <p className="lesson-tip">{thaiKeep(tip)}</p>}
    {endWarning && <p className="wp-warn"><Icon name="warning" /><span>{thaiKeep(endWarning)}</span></p>}
  </article>;
}
