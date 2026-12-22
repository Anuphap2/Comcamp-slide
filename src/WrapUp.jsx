import { KeepTerms } from './SlideText.jsx';
import { thaiKeep } from './thaiWrap.js';
import './styles/wrapup.css';

const keep = (text) => <KeepTerms>{thaiKeep(text)}</KeepTerms>;
// Values and words that must never break across lines.
const solid = /(ราง \+\/−|R 10 kΩ|http:\/\/192\.168\.4\.1 \(ไม่ใช้ https\)|รหัสล่าสุด|กระดาษจิ๋ว|“มอก\. ComCamp”)/;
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

// Slide 61: the two-minute pitch as a clock running downward; row height = share of the time.
const beats = [
  ['0:00', 30, 'ปัญหาลูกค้าคืออะไร?'],
  ['0:30', 60, 'โชว์ของจริงสด ๆ', 'Uno + เว็บมือถือ ESP8266'],
  ['1:30', 30, 'ทำไมต้องซื้อของทีมเรา?', 'เตรียมตอบเรื่อง Wi-Fi ล่ม และกดรัว'],
];

export function PitchClock() {
  return (
    <ol className="wu-pitch" role="list">
      {beats.map(([start, seconds, title, detail], i) => (
        <li key={start} style={{ flexGrow: seconds }}>
          <span className="wu-clock">
            <time>{start}</time>
            {i === beats.length - 1 && <time>2:00</time>}
          </span>
          <div className={seconds > 30 ? 'wu-beat wu-hero' : 'wu-beat'}>
            <b>
              {seconds}
              <small>วิ</small>
            </b>
            <p>
              <strong>{keep(title)}</strong>
              {detail && <span>{keep(detail)}</span>}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Slide 62: one judge's ten notes (four = the most one team can get), then the round per team.
const round = [
  ['2 นาที', 'ขายของสด', 120],
  ['1.5 นาที', 'กรรมการซักจริง', 90],
  ['30 วิ', 'ปิดดีลสด!', 30],
];

export function SharkRound() {
  return (
    <div className="wu-shark">
      <div className="wu-money">
        <ul className="wu-notes" role="list" aria-label="แบงก์จำลอง 1,000฿ 10 ใบ ของกรรมการ 1 คน">
          {Array.from({ length: 10 }, (_, i) => (
            <li key={i} className={i < 4 ? 'wu-max' : undefined}>
              <b>1,000</b>
              <span>฿</span>
            </li>
          ))}
        </ul>
        <p className="wu-max">{keep('ทีมเดียวได้ไม่เกิน 4,000฿')}</p>
        <p>{keep('ทั้ง 10,000฿ ต้องแบ่งซื้ออย่างน้อย 3 ทีม')}</p>
      </div>
      <div className="wu-round">
        <h2>{keep('ทีมละ 4 นาที')}</h2>
        <ol role="list">
          {round.map(([time, label, seconds]) => (
            <li key={label} style={{ flexGrow: seconds }}>
              <b>{thaiKeep(time)}</b>
              <span>{keep(label)}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// Slide 63: what they learned (quiet list) beside what to collect before leaving (the tiles).
const skills = [
  ['Embedded C++', 'millis() · State · Debounce'],
  ['Hardware Bus', 'I2C · SPI · PWM · 3.3V/5V'],
  ['IoT & Cloud', 'JSON API · IF-THEN · OTA'],
  ['Product Pitch', 'QC Test · Demo · Shark Tank'],
];
const proofs = [
  ['ไฟล์ .ino', 'ที่ตัวเองแก้หรือต่อยอดจริง'],
  ['ภาพวงจร', 'พร้อมโมเดลกระดาษจิ๋ว'],
  ['คลิป 30 วิ', 'สาธิตสดของทีม'],
  ['QC 3 ตรา', 'ใบรับรอง “มอก. ComCamp”'],
];

export function PortfolioEvidence() {
  return (
    <div className="wu-port">
      <section>
        <h2>{keep('ทักษะที่ได้')}</h2>
        <dl className="wu-skills">
          {skills.map(([name, terms]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{terms}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>{keep('เก็บใส่พอร์ตก่อนกลับ')}</h2>
        <ol className="wu-proof" role="list">
          {proofs.map(([name, detail]) => (
            <li key={name}>
              <b>{thaiKeep(name)}</b>
              <span>{keepSolid(detail)}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

// Slide 64: symptom, the first thing to check, then the rest.
const checks = [
  ['ส่งโค้ดไม่ได้', 'ดูรุ่นบอร์ดกับพอร์ต', ['ลองสายข้อมูลสำรอง', 'ปิดโปรแกรมอื่นที่ใช้พอร์ต', 'ตรวจไลบรารี DHT']],
  ['ค่าค้างหรือสีผิด', 'ถอด USB แล้วตรวจราง +/−', ['แถวร่วม A0 กับ R 10 kΩ', 'ขา RGB และ DATA ของ DHT11']],
  [
    'มือถือไม่เห็นห้อง',
    'ดูชื่อห้องกับรหัสล่าสุดใน Serial 115200',
    ['ต่อ Wi-Fi บอร์ด แล้วเปิด http://192.168.4.1 (ไม่ใช้ https)', 'ลองปิดข้อมูลมือถือชั่วคราว'],
  ],
];

export function HelpTable() {
  return (
    <table className="wu-help">
      <thead>
        <tr>
          <th scope="col">{keep('อาการ')}</th>
          <th scope="col">{keep('ตรวจอันนี้ก่อน')}</th>
          <th scope="col">{keep('ยังไม่หาย ลองต่อ')}</th>
        </tr>
      </thead>
      <tbody>
        {checks.map(([symptom, first, rest]) => (
          <tr key={symptom}>
            <th scope="row">{keep(symptom)}</th>
            <td>{keepSolid(first)}</td>
            <td>
              <ul role="list">
                {rest.map((item) => (
                  <li key={item}>{keepSolid(item)}</li>
                ))}
              </ul>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
