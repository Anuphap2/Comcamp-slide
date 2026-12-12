export const meta = { act: 'ภาคอ้างอิง · โจทย์เสริมกลุ่มทำเสร็จไว', codeFile: 'Bonus_Sound_Relative_Level.ino' };
export default function ExtensionSound() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill ref-pill">
          <span className="act-dot" />
          ภาคอ้างอิง · โจทย์เสริมกลุ่มทำเสร็จไว
        </span>
        <span className="time-tag">Bonus</span>
      </div>
      <h1 id="heading-extension-sound">โจทย์เสริม · วัดความดังเสียงแบบเปรียบเทียบ (Sound Sensor)</h1>
      <div className="body">
        <div className="wire-layout" data-wire-slide="">
          <figure className="wire-frame">
            <svg
              aria-label="Sound Sensor ขา AO บน Uno: Uno 5V → VCC; Uno A0 → AO; Uno GND → GND"
              className="wiring-art"
              role="img"
              viewBox="0 0 680 382"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Sound Sensor ขา AO บน Uno</title>
              <desc>ใช้เฉพาะโมดูลที่ TA ตรวจแล้วว่ารองรับไฟ 5 V และ AO อยู่ในช่วงรับของ Uno</desc>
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
                <rect className="d-header" height="26" rx="4" width="50" x="149" y="91" />
                <text className="d-header" textAnchor="middle" x="173" y="110">
                  5V
                </text>
                <circle className="d-contact" cx="200" cy="104" r="5" />
                <rect className="d-header" height="26" rx="4" width="50" x="149" y="177" />
                <text className="d-header" textAnchor="middle" x="173" y="196">
                  A0
                </text>
                <circle className="d-contact" cx="200" cy="190" r="5" />
                <rect className="d-header" height="26" rx="4" width="50" x="149" y="263" />
                <text className="d-header" textAnchor="middle" x="173" y="282">
                  GND
                </text>
                <circle className="d-contact" cx="200" cy="276" r="5" />
              </g>
              <g className="diagram-net" data-step="1">
                <path className="d-wire d-power" d="M200 104H448" />
                <g className="d-power">
                  <circle className="d-badge" cx="323" cy="104" r="12" />
                  <text className="d-num" textAnchor="middle" x="323" y="109">
                    1
                  </text>
                </g>
              </g>
              <g className="diagram-net" data-step="2">
                <path className="d-wire d-data" d="M200 190H448" />
                <g className="d-data">
                  <circle className="d-badge" cx="323" cy="190" r="12" />
                  <text className="d-num" textAnchor="middle" x="323" y="195">
                    2
                  </text>
                </g>
              </g>
              <g className="diagram-net" data-step="3">
                <path className="d-wire d-ground" d="M200 276H448" />
                <g className="d-ground">
                  <circle className="d-badge" cx="323" cy="276" r="12" />
                  <text className="d-num" textAnchor="middle" x="323" y="281">
                    3
                  </text>
                </g>
              </g>
              <g>
                <rect className="d-module" height="307" rx="12" width="196" x="448" y="45" />
                <text className="d-title" textAnchor="start" x="470" y="73">
                  โมดูลเสียงย่าน AO
                </text>
                <circle className="d-mic" cx="583" cy="149" r="34" />
                <circle className="d-chip" cx="583" cy="149" r="17" />
                <circle className="d-contact" cx="583" cy="149" r="6" />
                <rect className="d-chip" height="38" rx="6" width="56" x="553" y="237" />
                <circle className="d-contact" cx="448" cy="104" r="5" />
                <text className="d-pin" textAnchor="start" x="469" y="109">
                  VCC
                </text>
                <circle className="d-contact" cx="448" cy="190" r="5" />
                <text className="d-pin" textAnchor="start" x="469" y="195">
                  AO
                </text>
                <circle className="d-contact" cx="448" cy="276" r="5" />
                <text className="d-pin" textAnchor="start" x="469" y="281">
                  GND
                </text>
                <text className="d-small" textAnchor="start" x="466" y="322">
                  ใช้ขา AO สำหรับอ่านค่าดิบ
                </text>
              </g>
            </svg>
            <figcaption>ใช้ขา AO (Analog) · บน Uno ใช้ไฟ 5V · ถ้าย้ายไป ESP8266 ให้ใช้ 3V3 เท่านั้น</figcaption>
          </figure>
          <div style={{ display: 'grid', gap: '0.65cqw' }}>
            <ul className="wire-list">
              <li className="wire-item wire-power" data-step="1" tabIndex="0">
                <span className="wire-badge">1</span>
                <div className="wire-text">
                  <strong>Uno 5V → VCC</strong>
                  <small>เช็กรุ่นโมดูลกับพี่ TA ก่อนเสียบ</small>
                </div>
              </li>
              <li className="wire-item wire-data" data-step="2" tabIndex="0">
                <span className="wire-badge">2</span>
                <div className="wire-text">
                  <strong>Uno A0 → AO</strong>
                  <small>วัดช่วงกว้างของคลื่นเสียง (ค่าสูงสุด ลบ ค่าต่ำสุด)</small>
                </div>
              </li>
              <li className="wire-item wire-ground" data-step="3" tabIndex="0">
                <span className="wire-badge">3</span>
                <div className="wire-text">
                  <strong>Uno GND → GND</strong>
                  <small>เปิด Serial Plotter แล้วลองปรบมือเทียบตอนเงียบ</small>
                </div>
              </li>
            </ul>
            <div className="callout">
              <div>
                <strong>หมายเหตุ:</strong> ค่า <code>high - low</code> ในช่วง 50 ms คือระดับความดังแบบเปรียบเทียบ
                (ไม่ได้เทียบเป็นหน่วยเดซิเบลมาตรฐาน)
              </div>
            </div>
            <div className="wire-actions">
              <button type="button" className="code-trigger" data-open-code="Bonus_Sound_Relative_Level.ino">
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
                <span>เปิดดูโค้ดเต็ม Bonus_Sound_Relative_Level.ino</span>
                <kbd>C</kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
