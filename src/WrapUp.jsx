import { KeepTerms } from './SlideText.jsx';
import { thaiKeep } from './thaiWrap.js';
import './styles/wrapup.css';

const keep = (text) => <KeepTerms>{thaiKeep(text)}</KeepTerms>;
// Values and words that must never break across lines.
const solid = /(R 10 kΩ|http:\/\/192\.168\.4\.1|รหัสล่าสุด)/;
const keepSolid = (text) =>
  text.split(solid).map((part, i) =>
    i % 2 ? (
      <span className="nw" key={i}>
        {part}
      </span>
    ) : (
      <KeepTerms key={i}>{thaiKeep(part)}</KeepTerms>
    ),
  );

// Pitch / Shark Tank timing: each card's width follows its share of the clock.
// stage = [time, label, seconds, tone]; rules = short data chips under the bar.
export function StageBars({ stages, rules }) {
  return (
    <div className="wu-stages">
      <ol className="wu-bars" role="list">
        {stages.map(([time, label, seconds, tone]) => {
          const [, amount, unit] = time.match(/^([\d.]+)\s+(.+)$/);
          return (
            <li key={label} className={'wu-bar wu-' + tone} style={{ flexGrow: seconds }}>
              <b>
                {amount}
                <small>{unit}</small>
              </b>
              <span>
                {label.split('|').map((part) => (
                  <span key={part}>
                    <span className="nw">{thaiKeep(part)}</span>{' '}
                  </span>
                ))}
              </span>
            </li>
          );
        })}
      </ol>
      {rules && (
        <ul className="wu-chips" role="list">
          {rules.map((rule) => (
            <li key={rule}>{keep(rule)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

const skills = [
  ['Embedded C++', ['millis()', 'State', 'Debounce']],
  ['Hardware Bus', ['I2C', 'SPI', 'PWM', '3.3V/5V']],
  ['IoT & Cloud', ['JSON API', 'IF-THEN', 'OTA']],
  ['Product Pitch', ['QC Test', 'Demo', 'Shark Tank']],
];

export function SkillTiles() {
  return (
    <ul
      className="wu-skills"
      role="list"
      aria-label="4 ทักษะจริงที่ใส่พอร์ต TCAS ได้หลังจบ ComCamp #25: Embedded C++, Hardware Bus, IoT และ OTA, และ Product Pitch"
    >
      {skills.map(([name, terms]) => (
        <li key={name}>
          <h2>{name}</h2>
          <ul role="list">
            {terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

const checks = [
  [
    'ส่งโค้ดไม่ได้',
    [
      'ดูรุ่นบอร์ดกับพอร์ตที่ขึ้นตอนเสียบสาย',
      'ลองสายข้อมูลสำรอง',
      'ปิดโปรแกรมอื่นที่ใช้พอร์ต',
      'ตรวจไลบรารี DHT ให้ครบ',
    ],
  ],
  [
    'ค่าค้างหรือสีผิด',
    [
      'ถอด USB ตรวจรางบวกกับลบ',
      'ตรวจแถวร่วม A0 และ R 10 kΩ',
      'ตรวจป้ายขา RGB และ DATA ของ DHT11 บนบอร์ดที่ใช้อยู่',
    ],
  ],
  [
    'มือถือไม่เห็นห้อง',
    [
      'Serial 115200 ดูชื่อห้องกับรหัสล่าสุด',
      'เปิด http://192.168.4.1 ผ่าน Wi-Fi บอร์ด ไม่ใช้ https',
      'ลองปิดข้อมูลมือถือชั่วคราว',
    ],
  ],
];

export function HelpCards() {
  return (
    <ol className="wu-help" role="list">
      {checks.map(([symptom, items]) => (
        <li key={symptom}>
          <h2>{keep(symptom)}</h2>
          <ul role="list">
            {items.map((item) => (
              <li key={item}>{keepSolid(item)}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
