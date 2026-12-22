export const meta = { act: 'บทที่ 1 · เฉลยปริศนาปุ่มกด' };
export default function Digital() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 1 · เฉลยปริศนาปุ่มกด
        </span>
        <span className="time-tag">3 นาที</span>
      </div>
      <h1 id="heading-digital">ทำไมกดปุ่มแล้วบอร์ดอ่านได้ LOW? (INPUT_PULLUP)</h1>
      <div className="body">
        <div className="grid-2-wide pullup-stage" data-pressed="false">
          <div className="diagram-box" id="pullup-sim">
            <svg
              viewBox="0 0 540 410"
              role="img"
              aria-label="ในชิป Uno มีตัวต้านทานดึงขา D2 ขึ้นหา 5V ปล่อยปุ่มอ่านได้ HIGH พอกดปุ่ม ขา D2 ต่อถึง GND อ่านได้ LOW"
            >
              <rect className="pu-tile" width="540" height="410" rx="22" />
              <rect className="pu-chip" x="16" y="16" width="508" height="236" rx="16" />
              <text className="pu-label" x="504" y="46" textAnchor="end">ในชิป Uno</text>
              {/* One wire from 5V to GND. .pu-level is the part joined to D2: it takes the colour of the side D2 is on. */}
              <path className="pu-5v" d="M150 64V84" />
              <path className="pu-resistor" d="M150 82V88L136 94L164 105L136 116L164 127L150 133V140" />
              <path className="pu-level" d="M150 138V296M150 184H296" />
              <path className="pu-0v" d="M150 342V366" />
              <rect className="pu-rail" x="106" y="32" width="88" height="34" rx="10" />
              <text className="pu-rail-text" x="150" y="55.5" textAnchor="middle">5V</text>
              <text className="pu-label" x="182" y="105">ตัวต้านทาน</text>
              <text className="pu-label" x="182" y="128">ดึงขึ้นหา 5V</text>
              <circle className="pu-node" cx="150" cy="184" r="7" />
              <rect className="pu-read" x="296" y="128" width="208" height="104" rx="16" />
              <text className="pu-read-label" x="400" y="160" textAnchor="middle">digitalRead(2)</text>
              <text id="pu-d2-text" className="pu-read-value" x="400" y="205" textAnchor="middle">HIGH (1)</text>
              <rect className="pu-pin" x="137" y="239" width="26" height="26" rx="5" />
              <text className="pu-pin-text" x="122" y="240" textAnchor="end">ขา D2</text>
              {/* Push button: the bar joins the two contacts when the cap moves in. */}
              <circle className="pu-contact" cx="150" cy="296" r="6.5" />
              <circle className="pu-contact" cx="150" cy="342" r="6.5" />
              <g className="pu-plunger">
                <path className="pu-stem" d="M84 319H122" />
                <path className="pu-bar" d="M122 294V344" />
                <rect className="pu-cap" x="56" y="297" width="30" height="44" rx="9" />
              </g>
              <text id="pu-sw-label" className="pu-sw-text" x="182" y="314">ปล่อยปุ่ม</text>
              <text id="pu-sw-sub" className="pu-label" x="182" y="339">ทางลง GND ขาดอยู่</text>
              <rect className="pu-gnd" x="106" y="364" width="88" height="34" rx="10" />
              <text className="pu-gnd-text" x="150" y="387.5" textAnchor="middle">GND</text>
            </svg>
          </div>
          <div className="pullup-side">
            <h2 id="pu-state-title">{"ตอนนี้:\nปล่อยปุ่ม → อ่านได้ HIGH"}</h2>
            <button type="button" className="pu-button" id="pu-toggle-btn">
              ลองกดปุ่ม
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
