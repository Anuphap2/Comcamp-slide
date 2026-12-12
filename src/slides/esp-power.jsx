export const meta = { act: 'บทที่ 5 · กฎความปลอดภัยของ ESP8266' };
export default function EspPower() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 5 · กฎความปลอดภัยของ ESP8266
        </span>
        <span className="time-tag">4 นาที</span>
      </div>
      <h1 id="heading-esp-power">ย้ายจาก Uno (5V) มา NodeMCU: ใช้ไฟ 3V3 เท่านั้น!</h1>
      <div className="body">
        <div className="grid-2-left">
          <figure className="board-figure">
            <img src="./images/esp.webp" alt="ภาพถ่ายบอร์ด NodeMCU DEVKIT 1.0 รุ่น ESP8266" />
            <figcaption>NodeMCU DEVKIT 1.0 · ภาพถ่าย Vowstar / CC BY-SA 4.0</figcaption>
          </figure>
          <div style={{ display: 'grid', gap: '0.68cqw' }}>
            <table style={{ fontSize: '0.82em' }}>
              <thead>
                <tr>
                  <th>อุปกรณ์ (ต่อ 5 ขานี้ใช้ครบ 3 LAB)</th>
                  <th>Uno (รวมจำลอง)</th>
                  <th>NodeMCU (วันนี้ · 3.3V)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ไฟเลี้ยงเซนเซอร์</td>
                  <td>
                    <code>5V</code>
                  </td>
                  <td style={{ color: '#dc2626', fontWeight: '700' }}>
                    <code>3V3</code> เท่านั้น! (ห้ามเสียบ VIN/VU)
                  </td>
                </tr>
                <tr>
                  <td>DHT11 (สาย DATA)</td>
                  <td>
                    <code>D4</code>
                  </td>
                  <td style={{ color: 'var(--teal-dark)', fontWeight: '700' }}>
                    <code>D5</code>
                  </td>
                </tr>
                <tr>
                  <td>ตัวรับแสง LDR</td>
                  <td>
                    <code>A0</code>
                  </td>
                  <td style={{ color: '#dc2626', fontWeight: '700' }}>
                    <code>A0</code> (เช็กช่วงรับแรงดันก่อน)
                  </td>
                </tr>
                <tr>
                  <td>หลอด LED (หรี่ไฟได้)</td>
                  <td>
                    <code>D8</code>
                  </td>
                  <td>
                    <code>D7</code> + <code>R 220 Ω</code>
                  </td>
                </tr>
                <tr>
                  <td>ปุ่มกดจริง / ลำโพง Buzzer</td>
                  <td>
                    <code>D2 / D11</code>
                  </td>
                  <td>
                    <code>D6</code> / <code>D2</code>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="callout warn">
              <div>
                <strong>ให้ TA เช็กรุ่นก่อนต่อ</strong> ผังนี้ใช้กับบอร์ดที่ A0 รองรับ 3.3V เท่านั้น ถ้ายังไม่ทราบรุ่นให้เว้น A0 ไว้ ·
                Serial <code>115200</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
