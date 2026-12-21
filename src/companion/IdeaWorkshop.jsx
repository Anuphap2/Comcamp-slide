import { useState } from 'react';
import { IdeaWallVisual } from '../IdeaWallVisual.jsx';
import { copyText } from '../clipboard.js';
import { Icon } from './icons.jsx';
import './idea-workshop.css';

const fields = [
  ['name', 'ชื่อสินค้า', 'เช่น โต๊ะอ่านหนังสือรู้แสง'],
  ['problem', 'ใครเจอปัญหาอะไร', 'เช่น คนอ่านริมหน้าต่างเจอแดดจ้า'],
  ['uno', 'Uno ทำอะไร', 'เช่น เลื่อนม่านบังแดด'],
  ['esp', 'ESP8266 ทำอะไร', 'เช่น เปิดไฟเมื่อแสงน้อย'],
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

export function IdeaWorkshop({ draft: current, onDraft, children }) {
  const storageKey = 'companion.idea.' + location.hash;
  const [saved] = useState(() => readDraft(storageKey));
  const draft = current ?? saved;
  const [editing, setEditing] = useState(Object.values(draft).some(Boolean));
  const [copied, setCopied] = useState(null);
  const values = fields.map(([key]) => draft[key]?.trim() || '');
  const count = values.filter(Boolean).length;
  const [name, problem, uno, esp] = values;
  const entry = [name, problem, 'Uno ' + uno + ' + ESP8266 ' + esp].join(' | ');
  return <article className="lesson idea-workshop">
    <div className="idea-modes" role="group" aria-label="กิจกรรม Idea Wall">
      <button type="button" aria-pressed={!editing} onClick={() => setEditing(false)}>ดูตัวอย่าง</button>
      <button type="button" aria-pressed={editing} onClick={() => setEditing(true)}>
        ร่างของทีม {count > 0 && <small>{count}/4</small>}
      </button>
    </div>
    {editing ? <>
      <div className="idea-fields">
        {fields.map(([key, label, hint]) => <label key={key}>
          {label}
          <input type="text" value={draft[key] || ''} placeholder={hint} autoComplete="off"
            onChange={event => {
              const next = { ...draft, [key]: event.target.value };
              onDraft(next);
              try {
                sessionStorage.setItem(storageKey, JSON.stringify(next));
              } catch {
                // The parent still retains the draft during slide navigation.
              }
              setCopied(null);
            }} />
        </label>)}
      </div>
      <button type="button" className="idea-copy" disabled={count < fields.length}
        onClick={async () => setCopied(await copyText(entry))}>
        {copied && <Icon name="check" />}
        {count < fields.length ? 'เหลืออีก ' + (fields.length - count) + ' ช่อง' : copied ? 'คัดลอกแล้ว' : 'คัดลอกไอเดียของทีม'}
      </button>
      {copied === false && <label>แตะค้างเพื่อคัดลอก<textarea readOnly value={entry} /></label>}
      <p className="lesson-tip">ร่างนี้เก็บไว้ในแท็บนี้เท่านั้น อย่าลืมเขียนบนกระดานภายใน 10 นาทีเพื่อจองไอเดีย</p>
    </> : <>
      <p className="lesson-prompt">ลองสลับแสง ดูว่าทั้งสองบอร์ดทำงานยังไง</p>
      <IdeaWallVisual />
    </>}
    {children}
  </article>;
}
