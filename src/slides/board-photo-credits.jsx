import { thaiKeep } from '../thaiWrap.js';

export const meta = { act: 'ภาคอ้างอิง · ลิขสิทธิ์และที่มาภาพ' };
export default function BoardPhotoCredits() {
  return (
    <>
      <div className="intro-label">{meta.act}</div>
      <div className="lesson-stage">
        <h1 id="heading-board-photo-credits">{thaiKeep('ที่มาของภาพอุปกรณ์จริงที่ใช้ในชุดสไลด์')}</h1>
        <ul className="credit-list" role="list">
          <li>
            <strong>Arduino Uno Rev 3</strong>
            <span>ภาพถ่ายโดย oomlout · Wikimedia Commons</span>
            <code>CC BY-SA 2.0</code>
          </li>
          <li>
            <strong>NodeMCU DEVKIT 1.0</strong>
            <span>ภาพถ่ายโดย Vowstar · Wikimedia Commons</span>
            <code>CC BY-SA 4.0</code>
          </li>
          <li>
            <strong>Breadboard 400 รู</strong>
            <span>ภาพถ่ายโดย Guhuru · Wikimedia Commons</span>
            <code>CC0 1.0</code>
          </li>
          <li>
            <strong>ภาพแถบเครื่องมือ Tinkercad Circuits</strong>
            <span>Official Guide to Tinkercad Circuits · Autodesk</span>
          </li>
        </ul>
        <p className="credit-note">
          {thaiKeep('รายละเอียดสัญญาอนุญาตฉบับเต็มอยู่ในโน้ตวิทยากร')} ({thaiKeep('กดปุ่ม')} <code>S</code>{' '}
          {thaiKeep('เพื่อเปิดอ่าน')})
        </p>
      </div>
    </>
  );
}
