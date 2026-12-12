import { useState } from 'react';

const scenes = [
  { label: 'โต๊ะปกติ', question: 'ถ้าเลื่อนหนังสือมาทางซ้ายโดยไม่แตะสวิตช์ ไฟจะติดไหม?' },
  { label: 'เลื่อนหนังสือ', question: 'ดูที่หน้าต่าง ห้องยังสว่างอยู่ แล้วทำไมตัวเลขถึงลดลง?' },
  { label: 'เก็บหนังสือแล้วหรี่ไฟห้อง', question: 'ถ้าเพื่อนเห็นแค่เลข 240 เขาจะรู้ได้ไหมว่าเกิดอะไรขึ้น?' },
];

export function DeskCase() {
  const [scene, setScene] = useState(0);
  const dark = scene === 2;
  const covered = scene === 1;
  const reading = dark || covered ? 240 : 520;
  const on = reading < 400;

  return (
    <div className="desk-case">
      <div>
        <svg
          viewBox="0 0 620 348"
          role="img"
          aria-label={scenes[scene].label + (on ? ' ไฟโต๊ะติด' : ' ไฟโต๊ะดับ')}
        >
          <defs>
            <linearGradient id="desk-light" x2="0%" y2="100%">
              <stop stopColor="#fff8ae" stopOpacity=".8" />
              <stop offset="1" stopColor="#ffb634" stopOpacity=".18" />
            </linearGradient>
          </defs>
          <rect width="620" height="348" fill={dark ? '#15243f' : '#b5dce4'} />
          <g stroke={dark ? '#49617c' : '#f0fcff'} strokeWidth="9">
            <rect x="344" y="26" width="239" height="163" fill={dark ? '#243459' : '#71c6ed'} />
            <circle cx="523" cy="69" r="23" stroke="none" fill={dark ? '#c4daff' : '#ffe47d'} />
            <path
              d="M349 142l48-35 56 41 45-27 80 42v22H349Z"
              fill={dark ? '#313e68' : '#549da7'}
              stroke="none"
            />
            <path d="M463 27v158M345 110h237M328 192h270" />
          </g>
          <path d="M0 239H620V348H0Z" fill={dark ? '#57454b' : '#e6b07d'} />
          <path d="M0 320H620V348H0Z" fill={dark ? '#392f3a' : '#ae7150'} />
          <ellipse cx="119" cy="283" rx="84" ry="9" fill="#14243c" opacity=".2" />
          <g stroke="#172f47" strokeWidth="16" fill="none" strokeLinejoin="round">
            <path d="M114 260L62 116 205 50 231 82" />
            <path d="M68 266h95" strokeWidth="26" strokeLinecap="round" />
            <circle cx="62" cy="116" r="14" fill="#ffad54" strokeWidth="7" />
          </g>
          {on && <path d="M207 131L134 299H439L306 131Z" fill="url(#desk-light)" />}
          <circle cx="256" cy="129" r="21" fill={on ? '#fffbc7' : '#788b9c'} />
          <path d="M189 135l25-54q42-20 84 0l25 54Z" fill="#f67537" />
          <rect x="183" y="128" width="146" height="12" rx="6" fill="#a64123" />
          <rect x="262" y="264" width="76" height="24" rx="7" fill="#0b7179" />
          <circle cx="300" cy="264" r="13" fill="#f6cb83" stroke="#622e21" strokeWidth="3" />
          <path d="M294 258h12l-12 6h12l-12 6h12" stroke="#8f4525" fill="none" strokeWidth="2" />
          <g className="desk-book" transform={covered ? 'translate(-164 0)' : 'translate(0 0)'}>
            <rect x="390" y="254" width="194" height="43" rx="8" fill="#123560" />
            <rect x="405" y="259" width="175" height="30" rx="4" fill="#fff3db" />
            <path d="M409 271H579M409 281H579" stroke="#d6c5ac" strokeWidth="2" />
            <rect x="381" y="225" width="185" height="34" rx="6" fill="#137975" />
            <rect x="384" y="231" width="168" height="21" fill="#fff8ea" />
            <path d="M521 238v36l-9-8-9 8v-36Z" fill="#f66845" />
          </g>
          <path d="M300 320v-24" stroke="#1b334d" strokeWidth="2" />
          <text
            x="300"
            y="340"
            fontFamily="var(--plain)"
            fontSize="18"
            fontWeight="600"
            textAnchor="middle"
            fill="white"
          >
            จุดวัดแสง
          </text>
        </svg>
        <div className="desk-controls">
          {scenes.map(({ label }, i) => (
            <button key={label} aria-pressed={scene === i} onClick={() => setScene(i)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="desk-report">
        <p>กติกาของโคมไฟ</p>
        <h2>ถ้าอ่านค่าได้ต่ำกว่า 400 ให้เปิดไฟ</h2>
        <div className="desk-reading">
          <strong>{reading}</strong>
          <span>{on ? 'ไฟติด' : 'ไฟดับ'}</span>
        </div>
        <p>{scenes[scene].question}</p>
        <small>ตัวเลขจำลอง · ลองพิสูจน์ด้วยของในกล่อง</small>
      </div>
    </div>
  );
}
