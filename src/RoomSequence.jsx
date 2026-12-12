import { RoomArt } from './SmartRoom.jsx';
import { useFrame } from './Playback.jsx';
import './styles/playback.css';

const daylight = [
  ['Auto', 'ห้องยังมืด', 'ค่าแสงต่ำกว่า 370 บอร์ดจึงเปิดไฟสีส้ม'],
  ['Auto', 'แดดเริ่มส่องเข้ามา', 'เมื่อค่าแสงสูงกว่า 430 บอร์ดจะดับไฟ'],
  ['Focus', 'แสงเท่าเดิม เปลี่ยนโหมด', 'Focus ยังเปิดไฟ แต่ลดความสว่างลง'],
  ['Focus', 'ลองบังแสงที่หน้าต่าง', 'ยิ่งแสงน้อย ไฟโต๊ะยิ่งสว่างขึ้น'],
];
const phone = [
  ['Auto', 'เริ่มจากโหมดอัตโนมัติ', 'แสงน้อย บอร์ดจึงเปิดไฟสีส้ม'],
  ['Custom', 'มือถือส่งสีเขียวมิ้นต์', 'เมื่อเลือก “ใช้สีนี้” บอร์ดจะสั่งไฟ RGB ตามค่าสี'],
  ['Custom', 'เปลี่ยนเป็นสีม่วง', 'ภาพห้องบนเว็บแสดงสีที่บอร์ดสั่งไปยังหลอดไฟ'],
  ['Auto', 'กด D7 ที่บอร์ดหนึ่งครั้ง', 'จาก Custom บอร์ดวนกลับไป Auto แล้วเว็บอ่านสถานะใหม่'],
];
export function RoomSequence({ mobile }) {
  const tick = useFrame(100) % 200;
  const index = Math.floor(tick / 50);
  const [mode, title, reason] = (mobile ? phone : daylight)[index];
  const progress = Math.min(1, (tick % 50) / 30);
  const rise = Math.round((540 * (1 - Math.cos(progress * Math.PI))) / 2);
  const light = mobile ? 240 : [240, 240 + rise, 780, 780 - rise][index];
  const level = 255 - Math.floor((light * 220) / 1023);
  const rgb =
    mode === 'Focus'
      ? [level, Math.floor(level * 0.8), Math.floor(level / 2)]
      : mode === 'Custom'
        ? index === 1
          ? [60, 229, 208]
          : [163, 95, 255]
        : light > 430
          ? [0, 0, 0]
          : [255, 145, 50];
  return (
    <div className="room-demo film">
      <div className="room-stage">
        <div className="room-caption">
          <strong>{mode}</strong>
          <span>ภาพจำลอง</span>
        </div>
        <RoomArt colour={'rgb(' + rgb.join(',') + ')'} />
        <div className="room-caption">
          <b>{rgb.some(Boolean) ? 'เปิดไฟ' : 'ไฟดับ'}</b>
          <span>RGB {rgb.join(' / ')}</span>
        </div>
      </div>
      <div className="film-text">
        <div className="film-index">
          {index + 1} / 4　{mode}
        </div>
        <h2>{title}</h2>
        {mobile ? (
          <div className="film-rgb">
            {rgb.map((value, i) => (
              <div key={i}>
                {'RGB'[i]}
                <span>
                  <i style={{ width: value / 2.55 + '%' }} />
                </span>
                {value}
              </div>
            ))}
          </div>
        ) : (
          <div className="film-light">
            ค่าแสง A0　<b>{light}</b>
            <span>
              <i style={{ width: light / 10.23 + '%' }} />
            </span>
            <small>
              มืด 0 <span>1023 สว่าง</span>
            </small>
          </div>
        )}
        <p>{reason}</p>
      </div>
      <div className="film-track" aria-hidden="true">
        <i style={{ width: tick / 2 + '%' }} />
      </div>
    </div>
  );
}
