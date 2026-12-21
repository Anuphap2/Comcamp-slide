import { useState } from 'react';
import './styles/idea-wall.css';

function ReadingDesk({ dim }) {
  return (
    <svg viewBox="0 0 400 174" aria-hidden="true" className="idea-desk">
      <defs>
        <linearGradient id="desk-beam" x2="0" y2="1">
          <stop stopColor="#ffe58c" stopOpacity=".88" />
          <stop offset="1" stopColor="#ffd568" stopOpacity=".22" />
        </linearGradient>
      </defs>
      <rect width="400" height="174" fill={dim ? '#263453' : '#ffe4b3'} />
      <rect x="36" y="15" width="206" height="116" rx="6" fill={dim ? '#425994' : '#93d9f4'} stroke="#fff5df" strokeWidth="7" />
      {dim ? <g fill="#fff4c3">
        <path d="M161 35a18 18 0 1 0 20 21 19 19 0 0 1-20-21" />
        <path d="M108 50v8m-4-4h8m87 10v6m-3-3h6M77 65v6m-3-3h6" stroke="#fff4c3" strokeWidth="2" />
      </g> : <circle cx="155" cy="52" r="13" fill="#ffe25e" />}
      <path d="M40 100Q77 62 126 94T238 82V127H40Z" fill={dim ? '#304475' : '#6abb92'} />
      <path d="M40 111Q78 89 127 109T238 97V127H40Z" fill={dim ? '#223159' : '#358e77'} />
      <path d="M139 16V129M37 83H242" stroke="#fff5df" strokeWidth="5" />
      <path d="M20 14H258" stroke="#543744" strokeWidth="6" strokeLinecap="round" />
      {[false, true].map(right => <g key={String(right)} transform={right ? 'translate(278 0) scale(-1 1)' : undefined}>
        <g className="idea-curtain">
          <path d="M26 14H111V129Q98 137 84 129Q70 137 55 129Q41 137 26 129Z" fill={dim ? '#3f837e' : '#008678'} />
          <path d="M53 15V129M83 15V129" stroke="#005c56" strokeWidth="8" opacity=".5" />
          <path d="M34 15V128M65 15V128M95 15V128" stroke="#81e2bb" strokeWidth="6" opacity=".45" />
        </g>
      </g>)}
      <path d="M0 152H400V174H0Z" fill="#b76747" />
      <path d="M0 152H400" stroke="#f3b77d" strokeWidth="8" />
      <g stroke="#215e4c" strokeWidth="3" fill="#51ad67">
        <path d="M67 128Q67 100 40 97Q40 119 67 122M67 125Q68 95 93 92Q93 116 67 119M67 116Q50 92 66 79Q82 98 67 116" />
      </g>
      <path d="M48 122H86L81 148H53Z" fill="#ffaf67" />
      <path d="M48 123H86" stroke="#ffcf8c" strokeWidth="6" strokeLinecap="round" />
      <path d="M335 145L360 84 307 40 284 61" fill="none" stroke="#192637" strokeWidth="9" strokeLinejoin="round" />
      <path d="M311 148Q335 124 359 148Z" fill="#192637" />
      <circle cx="360" cy="84" r="8" fill="#ef824b" />
      <g transform="rotate(28 279 69)">
        <circle cx="279" cy="81" r="12" fill={dim ? '#fff7bc' : '#fff3d8'} />
        <path d="M249 81L266 48H292L309 81Z" fill="#fa7844" />
        <path d="M249 81H309" stroke="#ffb567" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="idea-beam">
        <path d="M248 67L136 148H296L302 96Z" fill="url(#desk-beam)" />
        <ellipse cx="217" cy="149" rx="94" ry="6" fill="#ffe48a" opacity=".68" />
      </g>
      <path d="M151 147H274" stroke="#4b4478" strokeWidth="6" strokeLinecap="round" />
      <path d="M153 145L164 124Q192 119 212 133Q232 119 260 124L271 145Z" fill="#fff9dc" />
      <path d="M212 133V146M170 132L199 135M225 135L254 132" stroke="#d3ae88" strokeWidth="3" />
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
