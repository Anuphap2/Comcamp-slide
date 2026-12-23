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

export function PitchClock() {
  return <div style={{flex:1, display:'grid', placeItems:'center', color:'var(--md-primary)', fontSize:'7cqw', fontWeight:700}}>
    ทีมละ 5–10 นาที
  </div>;
}

export function SharkRound() {
  return (
    <div className="wu-shark">
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'2cqw',fontSize:'1.48cqw'}}>
        <div style={{display:"grid",alignContent:"space-evenly"}}>
          <strong>Business · คุณค่าต่อผู้ใช้</strong>
          <div><b style={{color:"var(--md-primary)"}}>B1</b>　ระบุกลุ่มผู้ใช้เป้าหมาย</div>
          <div><b style={{color:"var(--md-primary)"}}>B2</b>　ยกเหตุการณ์ที่ผู้ใช้เจอปัญหา</div>
          <div><b style={{color:"var(--md-primary)"}}>B3</b>　บอกวิธีที่ผู้ใช้แก้ปัญหาอยู่เดิม</div>
          <div><b style={{color:"var(--md-primary)"}}>B4</b>　สาธิตขั้นตอนที่ลดลงหรือผลที่ดีขึ้น</div>
          <div><b style={{color:"var(--md-primary)"}}>B5</b>　บอกวิธีเข้าถึงผู้ใช้กลุ่มแรก</div>
        </div>
        <div style={{display:"grid",alignContent:"space-evenly"}}>
          <strong>Computer Science · การทำงานของระบบ</strong>
          <div><b style={{color:"var(--md-primary)"}}>C1</b>　ชี้ข้อมูลที่ระบบรับจากอุปกรณ์</div>
          <div><b style={{color:"var(--md-primary)"}}>C2</b>　อธิบายเงื่อนไขตรงกับโค้ด</div>
          <div><b style={{color:"var(--md-primary)"}}>C3</b>　สาธิต Uno ได้ผลตามที่คาด</div>
          <div><b style={{color:"var(--md-primary)"}}>C4</b>　แสดงเว็บ ESP ตรงกับสถานะจริง</div>
          <div><b style={{color:"var(--md-primary)"}}>C5</b>　ทายผลแล้วทดสอบกรณีผิดปกติได้ตรงกัน</div>
        </div>
      </div>
      <div className="wu-round">
        <h2>{keep('แต่ละทีมเลือกลำดับการนำเสนอและแบ่งเวลาได้เอง')}</h2>
      </div>
    </div>
  );
}

// Slide 63: what they learned (quiet list) beside what to collect before leaving (the tiles).
const skills = [
  ['Embedded C++', 'millis() · State · Debounce'],
  ['Hardware Bus', 'I2C · SPI · PWM · 3.3V/5V'],
  ['IoT & Cloud', 'JSON API · IF-THEN · OTA'],
  ['Product Pitch', 'QC Test · Demo · Project Demo'],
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
