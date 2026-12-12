export const meta = { act: 'ภาคอ้างอิง · สำหรับวิทยากรและ TA' };
export default function Plan() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill ref-pill">
          <span className="act-dot" />
          ภาคอ้างอิง · สำหรับวิทยากรและ TA
        </span>
        <span className="time-tag">ตารางรวม 3 วัน</span>
      </div>
      <h1 id="heading-plan">จาก Tinkercad สู่ต้นแบบจริง · ปิดค่ายเช้าวันที่ 3</h1>
      <div className="body">
        <table style={{ fontSize: '0.72em' }}>
          <thead>
            <tr>
              <th>ช่วงเวลา</th>
              <th>กิจกรรม / LAB</th>
              <th>บอร์ด &#38; อุปกรณ์</th>
              <th>จุดเช็กก่อนผ่าน</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Day 1 · 09.00–09.55</td>
              <td>เปิดปริศนา สร้างวงจรเป็นคู่</td>
              <td>Tinkercad Circuits</td>
              <td>ชี้ D8, D2, A0 และ GND</td>
            </tr>
            <tr>
              <td>Day 1 · 10.00–11.00</td>
              <td>LAB 1 ต่อปุ่ม เล่นเกมจับเวลา</td>
              <td>Tinkercad · ปุ่ม + LED + Piezo</td>
              <td>แยกกดก่อนกับหลังสัญญาณ</td>
            </tr>
            <tr>
              <td>Day 1 · 11.00–12.00</td>
              <td>LAB 2A ให้แสงสั่งไฟ</td>
              <td>Tinkercad · เพิ่ม LDR + 10 kΩ</td>
              <td>เก็บภาพและจด A0 สว่าง / มืด</td>
            </tr>
            <tr>
              <td>Day 1 · 13.15–14.15</td>
              <td>LAB 2B ทำโคมจริง เล่นดนตรีบนจอ</td>
              <td>Uno · LDR + RGB</td>
              <td>เทียบกับผลจำลองแล้วตั้งเกณฑ์</td>
            </tr>
            <tr>
              <td>Day 1 · 14.15–15.00</td>
              <td>LAB 3 สืบหาเกณฑ์เตือนร้อน</td>
              <td>Uno · DHT11</td>
              <td>ทดสอบสองฝั่งของเกณฑ์</td>
            </tr>
            <tr>
              <td>Day 1 · 15.00–16.00</td>
              <td>LAB 4 ปรับไฟและวัดเสียง</td>
              <td>Uno · LDR + ไมค์ + ตัวหมุน + ปุ่มกด</td>
              <td>กดแล้วดับ ทายเสียงชุดใหม่</td>
            </tr>
            <tr>
              <td>Day 2 · 08.45–09.50</td>
              <td>LAB 5 ส่งรหัสลับด้วยแสง</td>
              <td>ESP8266 · DHT11 + LDR + LED</td>
              <td>อ่านรหัสสั้นยาวจากมือถือ</td>
            </tr>
            <tr>
              <td>Day 2 · 10.00–10.55</td>
              <td>LAB 6 คุมไฟและเสียงบนเวที</td>
              <td>เพิ่มปุ่ม D6 + Buzzer D2</td>
              <td>ส่ง v1 แล้วเล่นตามคิวคู่กัน</td>
            </tr>
            <tr>
              <td>Day 2 · 11.00–11.55</td>
              <td>LAB 7 ส่ง v2 ผ่าน Wi-Fi (OTA)</td>
              <td>วงจรเดิม + คอมต่อ Wi-Fi ทีม</td>
              <td>เปิดใหม่แล้วเริ่มที่ 30%</td>
            </tr>
            <tr>
              <td>Day 2 · 13.15–16.30</td>
              <td>เลือกโจทย์ไฟ เสียง เกม หรือคิดเอง</td>
              <td>ต้นแบบ + สไลด์ 5 หน้า</td>
              <td>เทียบผล ซ้อม เก็บไฟล์และคลิป</td>
            </tr>
            <tr>
              <td>Day 3 · เช้า</td>
              <td>นำเสนอ ถามตอบ สรุปและปิดค่าย</td>
              <td>สไลด์และต้นแบบที่เตรียมไว้</td>
              <td>โชว์ 2 กรณี เล่าผลก่อนและหลัง</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
