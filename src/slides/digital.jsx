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
        <div className="grid-2-wide pullup-stage" id="pu-stage">
          <div className="diagram-box" id="pullup-sim">
            <svg
              data-keep="button-circuit"
              viewBox="0 0 540 410"
              role="img"
              aria-label="ในชิป Uno มีตัวต้านทานดึงขา D2 ขึ้นหา 5V ปล่อยปุ่มอ่านได้ HIGH พอกดปุ่ม ขา D2 ต่อถึง GND อ่านได้ LOW"
            >
              <rect className="pu-tile" width="540" height="410" rx="22" />
              <clipPath id="pu-read-clip"><rect x="296" y="120" width="208" height="104" rx="16" /></clipPath>
              <clipPath id="pu-value-clip"><rect x="296" y="160" width="208" height="60" /></clipPath>
              <rect className="pu-chip" x="16" y="16" width="508" height="240" rx="16" />
              <text className="pu-label" x="504" y="46" textAnchor="end">ในชิป Uno</text>
              <text className="pu-label" x="182" y="98">ตัวต้านทาน</text>
              <text className="pu-label" x="182" y="121">ดึงขึ้นหา 5V</text>
              {/* .pu-hot is the wire while 5V holds D2; .pu-cold is drawn over it from the GND side. */}
              <path className="pu-hot" d="M150 296V190" />
              <path className="pu-cold pu-cold-up" pathLength="1" d="M150 296V190" />
              <path className="pu-0v" d="M150 342V366" />
              {/* D2 and its reading hang from the pull-up: GND pulls them down, the resistor springs them back. */}
              <g className="pu-d2">
                <path className="pu-hot" d="M150 206V134M150 172H298" />
                <path className="pu-cold pu-cold-top" pathLength="1" d="M150 206V134" />
                <path className="pu-cold pu-cold-side" pathLength="1" d="M150 172H298" />
                <circle className="pu-node" cx="150" cy="172" r="7" />
                <g clipPath="url(#pu-read-clip)">
                  <rect className="pu-read" x="296" y="120" width="208" height="104" />
                  <path className="pu-cold pu-cold-read" pathLength="1" d="M296 172H504" />
                </g>
                <text className="pu-read-label" x="400" y="152" textAnchor="middle">digitalRead(2)</text>
                <g clipPath="url(#pu-value-clip)">
                  <text className="pu-read-value pu-high" x="400" y="197" textAnchor="middle">HIGH (1)</text>
                  <text className="pu-read-value pu-low" x="400" y="197" textAnchor="middle">LOW (0)</text>
                </g>
              </g>
              <path className="pu-5v" d="M150 64V78" />
              <path className="pu-resistor" d="M150 76V82L136 89L164 101L136 113L164 125L150 131V137" />
              <rect className="pu-rail" x="106" y="32" width="88" height="34" rx="10" />
              <text className="pu-rail-text" x="150" y="55.5" textAnchor="middle">5V</text>
              <g data-keep="pin-d2" data-lift="">
                <rect className="pu-pin" x="137" y="243" width="26" height="26" rx="5" />
                <text className="pu-pin-text" x="122" y="245" textAnchor="end">ขา D2</text>
              </g>
              {/* Push button: the bar joins the two contacts when the cap moves in. */}
              <circle className="pu-contact" cx="150" cy="296" r="6.5" />
              <circle className="pu-contact" cx="150" cy="342" r="6.5" />
              <g className="pu-plunger" id="pu-plunger">
                <rect x="44" y="284" width="96" height="70" fill="transparent" />
                <g data-keep="push-button" data-lift="">
                  <path className="pu-stem" d="M84 319H122" />
                  <path className="pu-bar" d="M122 294V344" />
                </g>
                <rect data-keep="button-cap" data-lift="" className="pu-cap" x="56" y="297" width="30" height="44" rx="9" />
              </g>
              <text id="pu-sw-label" className="pu-sw-text" x="182" y="314">ปล่อยปุ่ม</text>
              <text id="pu-sw-sub" className="pu-label" x="182" y="339">ทางลง GND ขาดอยู่</text>
              <g data-keep="pin-gnd" data-lift="">
                <rect className="pu-gnd" x="106" y="364" width="88" height="34" rx="10" />
                <text className="pu-gnd-text" x="150" y="387.5" textAnchor="middle">GND</text>
              </g>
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
