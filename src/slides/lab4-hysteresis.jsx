export const meta = { act: 'LAB 4A · วันที่ 1 บ่าย · Arduino Uno', codeFile: 'Lab04_Light_Hysteresis.ino' };
export default function Lab4Hysteresis({ mission }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          LAB 4A · วันที่ 1 บ่าย · Arduino Uno
        </span>
        {mission}
        <span className="time-tag">15 นาที</span>
      </div>
      <h1 id="heading-lab4-hysteresis">LAB 4A · พลิกหน้ากระดาษยังไงให้ไฟนิ่ง?</h1>
      <div className="body">
        <div className="wire-layout" data-wire-slide="">
          <figure className="wire-frame">
            <svg
              aria-label="LDR และตัวต้านทาน 10 kΩ บน Uno: 5V → a12; A0 → a16; GND → a20"
              className="wiring-art"
              role="img"
              viewBox="0 0 680 382"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>LDR และตัวต้านทาน 10 kΩ บน Uno</title>
              <desc>ใช้แถวตัวอย่าง 12, 16 และ 20 ฝั่ง a–e รักษาจุดร่วมตามผัง</desc>
              <g>
                <rect className="d-uno" height="309" rx="16" width="176" x="24" y="44" />
                <rect className="d-usb" height="47" rx="6" width="34" x="14" y="166" />
                <text className="d-onboard" textAnchor="start" x="48" y="72">
                  Arduino
                </text>
                <text className="d-onmini" textAnchor="start" x="48" y="96">
                  Uno R3
                </text>
                <rect className="d-chip" height="54" rx="6" width="76" x="60" y="130" />
                <text className="d-onmicro" textAnchor="start" x="48" y="331">
                  มองหาชื่อตามสกรีน
                </text>
                <rect className="d-header" height="26" rx="4" width="50" x="149" y="95" />
                <text className="d-header" textAnchor="middle" x="173" y="114">
                  5V
                </text>
                <circle className="d-contact" cx="200" cy="108" r="5" />
                <rect className="d-header" height="26" rx="4" width="50" x="149" y="167" />
                <text className="d-header" textAnchor="middle" x="173" y="186">
                  A0
                </text>
                <circle className="d-contact" cx="200" cy="180" r="5" />
                <rect className="d-header" height="26" rx="4" width="50" x="149" y="239" />
                <text className="d-header" textAnchor="middle" x="173" y="258">
                  GND
                </text>
                <circle className="d-contact" cx="200" cy="252" r="5" />
              </g>
              <g>
                <rect className="d-bread" height="244" rx="12" width="285" x="346" y="44" />
                <text className="d-title" textAnchor="start" x="368" y="73">
                  Breadboard ฝั่ง a–e
                </text>
                <text className="d-small" textAnchor="middle" x="395" y="93">
                  a
                </text>
                <text className="d-small" textAnchor="middle" x="439" y="93">
                  b
                </text>
                <text className="d-small" textAnchor="middle" x="483" y="93">
                  c
                </text>
                <text className="d-small" textAnchor="middle" x="527" y="93">
                  d
                </text>
                <text className="d-small" textAnchor="middle" x="571" y="93">
                  e
                </text>
                <text className="d-small" textAnchor="middle" x="610" y="93">
                  แถว
                </text>
                <rect className="d-strip" height="16" rx="4" width="225" x="374" y="100" />
                <text className="d-row" textAnchor="middle" x="610" y="112">
                  12
                </text>
                <circle className="d-hole" cx="395" cy="108" r="3" />
                <circle className="d-hole" cx="439" cy="108" r="3" />
                <circle className="d-hole" cx="483" cy="108" r="3" />
                <circle className="d-hole" cx="527" cy="108" r="3" />
                <circle className="d-hole" cx="571" cy="108" r="3" />
                <text className="d-row" textAnchor="middle" x="610" y="130">
                  13
                </text>
                <circle className="d-hole" cx="395" cy="126" r="3" />
                <circle className="d-hole" cx="439" cy="126" r="3" />
                <circle className="d-hole" cx="483" cy="126" r="3" />
                <circle className="d-hole" cx="527" cy="126" r="3" />
                <circle className="d-hole" cx="571" cy="126" r="3" />
                <text className="d-row" textAnchor="middle" x="610" y="148">
                  14
                </text>
                <circle className="d-hole" cx="395" cy="144" r="3" />
                <circle className="d-hole" cx="439" cy="144" r="3" />
                <circle className="d-hole" cx="483" cy="144" r="3" />
                <circle className="d-hole" cx="527" cy="144" r="3" />
                <circle className="d-hole" cx="571" cy="144" r="3" />
                <text className="d-row" textAnchor="middle" x="610" y="166">
                  15
                </text>
                <circle className="d-hole" cx="395" cy="162" r="3" />
                <circle className="d-hole" cx="439" cy="162" r="3" />
                <circle className="d-hole" cx="483" cy="162" r="3" />
                <circle className="d-hole" cx="527" cy="162" r="3" />
                <circle className="d-hole" cx="571" cy="162" r="3" />
                <rect className="d-strip" height="16" rx="4" width="225" x="374" y="172" />
                <text className="d-row" textAnchor="middle" x="610" y="184">
                  16
                </text>
                <circle className="d-hole" cx="395" cy="180" r="3" />
                <circle className="d-hole" cx="439" cy="180" r="3" />
                <circle className="d-hole" cx="483" cy="180" r="3" />
                <circle className="d-hole" cx="527" cy="180" r="3" />
                <circle className="d-hole" cx="571" cy="180" r="3" />
                <text className="d-row" textAnchor="middle" x="610" y="202">
                  17
                </text>
                <circle className="d-hole" cx="395" cy="198" r="3" />
                <circle className="d-hole" cx="439" cy="198" r="3" />
                <circle className="d-hole" cx="483" cy="198" r="3" />
                <circle className="d-hole" cx="527" cy="198" r="3" />
                <circle className="d-hole" cx="571" cy="198" r="3" />
                <text className="d-row" textAnchor="middle" x="610" y="220">
                  18
                </text>
                <circle className="d-hole" cx="395" cy="216" r="3" />
                <circle className="d-hole" cx="439" cy="216" r="3" />
                <circle className="d-hole" cx="483" cy="216" r="3" />
                <circle className="d-hole" cx="527" cy="216" r="3" />
                <circle className="d-hole" cx="571" cy="216" r="3" />
                <text className="d-row" textAnchor="middle" x="610" y="238">
                  19
                </text>
                <circle className="d-hole" cx="395" cy="234" r="3" />
                <circle className="d-hole" cx="439" cy="234" r="3" />
                <circle className="d-hole" cx="483" cy="234" r="3" />
                <circle className="d-hole" cx="527" cy="234" r="3" />
                <circle className="d-hole" cx="571" cy="234" r="3" />
                <rect className="d-strip" height="16" rx="4" width="225" x="374" y="244" />
                <text className="d-row" textAnchor="middle" x="610" y="256">
                  20
                </text>
                <circle className="d-hole" cx="395" cy="252" r="3" />
                <circle className="d-hole" cx="439" cy="252" r="3" />
                <circle className="d-hole" cx="483" cy="252" r="3" />
                <circle className="d-hole" cx="527" cy="252" r="3" />
                <circle className="d-hole" cx="571" cy="252" r="3" />
                <text className="d-small" textAnchor="start" x="366" y="276">
                  จุดในแถวเดียวกันฝั่งนี้เชื่อมถึงกัน
                </text>
                <path className="d-lead" d="M483 108v16m0 40v16" />
                <circle className="d-ldr" cx="483" cy="144" r="20" />
                <path className="d-ldr-track" d="M474 132l14 4-10 4 11 4-10 4 11 4-13 4" />
                <text className="d-part" textAnchor="start" x="507" y="151">
                  LDR
                </text>
                <path className="d-lead" d="M571 180v14m0 44v14" />
                <rect className="d-resistor" height="44" rx="7" width="24" x="559" y="194" />
                <path d="M560 202h22" stroke="#78412e" strokeWidth="4" />
                <path d="M560 210h22" stroke="#292b23" strokeWidth="4" />
                <path d="M560 219h22" stroke="#ba601a" strokeWidth="4" />
                <path d="M561 231h20" stroke="#a58043" strokeWidth="4" />
                <text className="d-part" textAnchor="end" x="550" y="235">
                  10 kΩ
                </text>
                <circle className="d-joint" cx="483" cy="108" r="5" />
                <circle className="d-joint" cx="483" cy="180" r="5" />
                <circle className="d-joint" cx="571" cy="180" r="5" />
                <circle className="d-joint" cx="571" cy="252" r="5" />
              </g>
              <g className="diagram-net" data-step="1">
                <path className="d-wire d-power" d="M200 108H395" />
                <g className="d-power">
                  <circle className="d-badge" cx="283" cy="108" r="12" />
                  <text className="d-num" textAnchor="middle" x="283" y="113">
                    1
                  </text>
                </g>
              </g>
              <g className="diagram-net" data-step="2">
                <path className="d-wire d-data" d="M200 180H395" />
                <g className="d-data">
                  <circle className="d-badge" cx="283" cy="180" r="12" />
                  <text className="d-num" textAnchor="middle" x="283" y="185">
                    2
                  </text>
                </g>
              </g>
              <g className="diagram-net" data-step="3">
                <path className="d-wire d-ground" d="M200 252H395" />
                <g className="d-ground">
                  <circle className="d-badge" cx="283" cy="252" r="12" />
                  <text className="d-num" textAnchor="middle" x="283" y="257">
                    3
                  </text>
                </g>
              </g>
              <circle className="d-contact" cx="395" cy="108" r="5" />
              <circle className="d-contact" cx="395" cy="180" r="5" />
              <circle className="d-contact" cx="395" cy="252" r="5" />
            </svg>
            <figcaption>
              ดูไฟ <strong>L บนบอร์ด Uno</strong> · ต่อ LDR ตาม LAB 2 (A0 แถว 16)
            </figcaption>
          </figure>
          <div style={{ display: 'grid', gap: '0.7cqw' }}>
            <h2 style={{ margin: '0', color: 'var(--teal-dark)' }}>ลองพิสูจน์: เลข 340 เดียวกันต้องได้ผล 2 แบบ</h2>
            <table>
              <thead>
                <tr>
                  <th>ลำดับการบังแสง</th>
                  <th>ผลที่ต้องเห็น</th>
                  <th>ผลจริงบนโต๊ะ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>470 → 280</code> (เอามือบัง)
                  </td>
                  <td>ดับ → ติด</td>
                  <td>________</td>
                </tr>
                <tr>
                  <td>
                    <code>280 → 340</code> (ยกมือนิดเดียว)
                  </td>
                  <td style={{ color: '#c2410c', fontWeight: '700' }}>ยังติดอยู่!</td>
                  <td>________</td>
                </tr>
                <tr>
                  <td>
                    <code>420 → 340</code> (เปิดมือแล้วบังนิดเดียว)
                  </td>
                  <td style={{ color: 'var(--muted)', fontWeight: '700' }}>ดับ → ยังดับอยู่!</td>
                  <td>________</td>
                </tr>
              </tbody>
            </table>
            <div className="callout pass">
              <div>
                <strong>ลองอีกครั้ง</strong> เปิดหนังสือที่กลางโต๊ะกับริมโต๊ะ เลือกจุดที่เงารบกวน LDR น้อยกว่า จดไว้ใช้พรุ่งนี้
              </div>
            </div>
            <div className="wire-actions">
              <button type="button" className="code-trigger" data-open-code="Lab04_Light_Hysteresis.ino">
                <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>เปิดดูโค้ดเต็ม Lab04_Light_Hysteresis.ino</span>
                <kbd>C</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
