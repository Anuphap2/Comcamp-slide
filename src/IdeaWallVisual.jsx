import { useState } from 'react';
import './styles/idea-wall.css';

function ReadingDesk({ dim }) {
  return (
    <svg viewBox="0 0 400 174" aria-hidden="true" className="idea-desk">
      <rect width="400" height="174" fill="var(--iw-wall)" />
      <rect x="36" y="15" width="206" height="116" rx="6" fill="var(--iw-sky)" stroke="var(--iw-frame)" strokeWidth="7" />
      {dim ? <g fill="var(--iw-moon)">
        <path d="M161 35a18 18 0 1 0 20 21 19 19 0 0 1-20-21" />
        <path d="M108 50v8m-4-4h8m87 10v6m-3-3h6M77 65v6m-3-3h6" stroke="var(--iw-moon)" strokeWidth="2" />
      </g> : <circle cx="155" cy="52" r="13" fill="var(--iw-sun)" />}
      <path d="M40 100Q77 62 126 94T238 82V127H40Z" fill="var(--iw-hill-far)" />
      <path d="M40 111Q78 89 127 109T238 97V127H40Z" fill="var(--iw-hill-near)" />
      <path d="M139 16V129M37 83H242" stroke="var(--iw-frame)" strokeWidth="5" />
      <path d="M20 14H258" stroke="var(--iw-rod)" strokeWidth="6" strokeLinecap="round" />
      {[false, true].map(right => <g key={String(right)} transform={right ? 'translate(278 0) scale(-1 1)' : undefined}>
        <g className="idea-curtain">
          <path d="M26 14H111V129Q98 137 84 129Q70 137 55 129Q41 137 26 129Z" fill="var(--iw-curtain)" />
          <path d="M53 15V129M83 15V129" stroke="var(--iw-fold)" strokeWidth="8" opacity=".5" />
          <path d="M34 15V128M65 15V128M95 15V128" stroke="var(--iw-sheen)" strokeWidth="6" opacity=".45" />
        </g>
      </g>)}
      <path d="M0 152H400V174H0Z" fill="var(--iw-desk)" />
      <path d="M0 152H400" stroke="var(--iw-edge)" strokeWidth="8" />
      <g stroke="var(--iw-stem)" strokeWidth="3" fill="var(--iw-leaf)">
        <path d="M67 128Q67 100 40 97Q40 119 67 122M67 125Q68 95 93 92Q93 116 67 119M67 116Q50 92 66 79Q82 98 67 116" />
      </g>
      <path d="M48 122H86L81 148H53Z" fill="var(--iw-pot)" />
      <path d="M48 123H86" stroke="var(--iw-edge)" strokeWidth="6" strokeLinecap="round" />
      <path d="M335 145L360 84 307 40 284 61" fill="none" stroke="var(--iw-arm)" strokeWidth="9" strokeLinejoin="round" />
      <path d="M311 148Q335 124 359 148Z" fill="var(--iw-arm)" />
      <circle cx="360" cy="84" r="8" fill="var(--iw-shade)" />
      <g transform="rotate(28 279 69)">
        <circle cx="279" cy="81" r="12" fill="var(--iw-bulb)" />
        <path d="M249 81L266 48H292L309 81Z" fill="var(--iw-shade)" />
        <path d="M249 81H309" stroke="var(--iw-edge)" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="idea-beam">
        <path d="M248 67L136 148H296L302 96Z" fill="var(--iw-sun)" fillOpacity=".5" />
        <ellipse cx="217" cy="149" rx="94" ry="6" fill="var(--iw-sun)" opacity=".68" />
      </g>
      <path d="M151 147H274" stroke="var(--iw-spine)" strokeWidth="6" strokeLinecap="round" />
      <path d="M153 145L164 124Q192 119 212 133Q232 119 260 124L271 145Z" fill="var(--iw-page)" />
      <path d="M212 133V146M170 132L199 135M225 135L254 132" stroke="var(--iw-ink)" strokeWidth="3" />
    </svg>
  );
}

export function IdeaWallVisual() {
  const [dim, setDim] = useState(true);
  return (
    <div className="idea-example" data-dim={dim}>
      <div className="idea-sheet">
        <header><span>ตัวอย่าง</span>โต๊ะอ่านหนังสือรู้แสง</header>
        <p>อ่านหนังสือริมหน้าต่าง<br />แดดจ้าจนแสบตา พอตกเย็นก็มืดไป</p>
        <ReadingDesk dim={dim} />
        <div className="idea-light" role="group" aria-label="ลองเปลี่ยนแสง">
          <button type="button" aria-pressed={!dim} onClick={() => setDim(false)}>แดดจ้า</button>
          <button type="button" aria-pressed={dim} onClick={() => setDim(true)}>แสงน้อย</button>
        </div>
        <div className="idea-outputs" aria-live="polite" aria-atomic="true">
          <div><b>Uno</b>{dim ? 'เซอร์โวเปิดม่าน' : 'เซอร์โวเลื่อนม่านบังแดด'}</div>
          <div><b>ESP8266</b>{dim ? 'เปิดไฟอ่านหนังสือ' : 'ปิดไฟอ่านหนังสือ'}</div>
        </div>
      </div>
    </div>
  );
}
