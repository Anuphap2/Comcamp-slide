import { useState } from 'react';
import { IdeaWallVisual } from '../IdeaWallVisual.jsx';
import { copyText } from '../clipboard.js';
import { thaiKeep } from '../thaiWrap.js';
import { PickThumb } from './activities/kit.jsx';
import { Icon } from './icons.jsx';
import './idea-workshop.css';

const ideaFields = [
  ['name', 'ชื่อสินค้า', 'เช่น โต๊ะอ่านหนังสือรู้แสง'],
  ['problem', 'ใครเจอปัญหาอะไร', 'เช่น คนอ่านริมหน้าต่างเจอแดดจ้า'],
  ['uno', 'Uno ทำอะไร', 'เช่น เลื่อนม่านบังแดด'],
  ['esp', 'ESP8266 ทำอะไร', 'เช่น เปิดไฟเมื่อแสงน้อย'],
];

const promptFields = [
  ['board', 'บอร์ดที่ใช้', 'เช่น NodeMCU ESP8266'],
  ['pins', 'อุปกรณ์กับขาที่ต่อจริง', 'เช่น DHT11=D6, LDR=A0, RGB=D1/D2/D5'],
  ['goal', 'อยากให้โค้ดทำอะไร', 'เช่น เปิดไฟเมื่อแสงน้อย'],
  ['limits', 'ข้อจำกัดที่ห้ามพัง', 'เช่น ไฟ USB เส้นเดียว ไม่ใช้ delay() นาน และคง Hysteresis'],
];

function readDraft(key) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (saved && Object.values(saved).every(value => typeof value === 'string')) return saved;
  } catch {
    // Storage can be unavailable in private browsing.
  }
  return {};
}

// Typed text stays in this tab: sessionStorage here, and App.jsx drops `draft` from localStorage.
function useDraft(kind, current, onDraft) {
  const storageKey = `companion.${kind}.${location.hash}`;
  const [saved] = useState(() => readDraft(storageKey));
  const draft = current ?? saved;
  const write = (field, value) => {
    const next = { ...draft, [field]: value };
    onDraft(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // The parent still retains the draft during slide navigation.
    }
  };
  return [draft, write];
}

const filled = (fields, draft) => fields.filter(([key]) => draft[key]?.trim()).length;

function DraftForm({ fields, draft, write, text, label, multiline }) {
  const [copied, setCopied] = useState(null);
  const left = fields.length - filled(fields, draft);
  const Field = multiline ? 'textarea' : 'input';
  return <>
    <div className="idea-fields">
      {fields.map(([key, name, hint]) => <label key={key}>
        {thaiKeep(name)}
        <Field {...(multiline ? { rows: 2 } : { type: 'text' })} value={draft[key] || ''}
          placeholder={thaiKeep(hint)} autoComplete="off"
          onChange={event => { write(key, event.target.value); setCopied(null); }} />
      </label>)}
    </div>
    <button type="button" className="idea-copy pressable" disabled={left > 0}
      onClick={async () => setCopied(await copyText(text))}>
      {copied && <Icon name="check" />}
      {left > 0 ? `เหลืออีก ${left} ช่อง` : copied ? 'คัดลอกแล้ว' : label}
    </button>
    {copied === false && <label>แตะค้างเพื่อคัดลอก
      <textarea readOnly rows={multiline ? 8 : 3} value={text} />
    </label>}
  </>;
}

export function IdeaWorkshop({ draft: current, onDraft, children }) {
  const [draft, write] = useDraft('idea', current, onDraft);
  const [editing, setEditing] = useState(Object.values(draft).some(Boolean));
  const count = filled(ideaFields, draft);
  const [name, problem, uno, esp] = ideaFields.map(([key]) => draft[key]?.trim() || '');
  const entry = [name, problem, 'Uno ' + uno + ' + ESP8266 ' + esp].join(' | ');
  return <article className="lesson idea-workshop">
    <div className="idea-modes" role="group" aria-label="กิจกรรม Idea Wall">
      <button type="button" aria-pressed={!editing} onClick={() => setEditing(false)}>ดูตัวอย่าง</button>
      <button type="button" aria-pressed={editing} onClick={() => setEditing(true)}>
        ร่างของทีม {count > 0 && <small>{count}/4</small>}
      </button>
      <PickThumb value={editing} />
    </div>
    {editing ? <>
      <DraftForm fields={ideaFields} draft={draft} write={write} text={entry} label="คัดลอกไอเดียของทีม" />
      <p className="lesson-tip">{thaiKeep('ร่างนี้เก็บไว้ในแท็บนี้เท่านั้น')}</p>
      <p className="lesson-tip">{thaiKeep('อย่าลืมเขียนบนกระดานภายใน 10 นาทีเพื่อจองไอเดีย')}</p>
    </> : <>
      <p className="lesson-prompt">ลองสลับแสง ดูว่าทั้งสองบอร์ดทำงานยังไง</p>
      <IdeaWallVisual />
    </>}
    {children}
  </article>;
}

export function PromptWorkshop({ draft: current, onDraft, intro, children }) {
  const [draft, write] = useDraft('prompt', current, onDraft);
  const [board, pins, goal, limits] = promptFields.map(([key]) => draft[key]?.trim() || '');
  const text = [
    'ช่วยแก้โค้ด Arduino ของเราหนึ่งจุด',
    'บอร์ด: ' + board,
    'อุปกรณ์กับขา: ' + pins,
    'อยากให้ทำ: ' + goal,
    'ข้อจำกัด: ' + limits,
    'บอกว่าแก้บรรทัดไหน แล้วอธิบายโค้ดที่แก้ทีละบรรทัด',
    'โค้ดตอนนี้:',
    '',
  ].join('\n');
  return <article className="lesson idea-workshop prompt-workshop">
    {intro}
    <DraftForm fields={promptFields} draft={draft} write={write} text={text} label="คัดลอก Prompt" multiline />
    <p className="lesson-tip">{thaiKeep('ข้อความนี้เก็บไว้ในแท็บนี้เท่านั้น หน้านี้ไม่ส่งให้ใคร')}</p>
    <p className="lesson-tip">{thaiKeep('คัดลอกไปวางในแชต AI แล้ววางโค้ดของทีมต่อท้าย')}</p>
    {children}
  </article>;
}
