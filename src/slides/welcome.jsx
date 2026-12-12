import { RoomArt } from '../SmartRoom.jsx';
export const meta = { act: 'ComCamp #25 · มหาวิทยาลัยแม่โจ้', className: 'welcome-slide' };
export default function Welcome({ lesson }) {
  return (
    <>
      <div className="welcome-grid">
        <div className="welcome-left">
          <div className="mju-kicker">มหาวิทยาลัยแม่โจ้</div>
          <h1
            aria-label="ยินดีต้อนรับสู่ ComCamp #25"
            id="heading-welcome"
            style={{ margin: '0', lineHeight: '0' }}
          >
            <svg aria-label="COMCAMP 25TH" className="comcamp-wordmark" role="img" viewBox="0 0 634 92">
              <g fill="#0f172a">
                <path d="M40 16 H102 L94 27 H46 L35 66 H80 L73 78 H21 C12 78 9 72 12 63 L22 29 C25 20 31 16 40 16 Z" />
                <path
                  d="M113 32 H152 C161 32 164 38 161 46 L156 64 C153 72 146 78 137 78 H98 C89 78 86 72 89 64 L94 46 C97 38 104 32 113 32 Z M116 43 L106 67 H135 L145 43 Z"
                  fillRule="evenodd"
                />
                <path d="M126 42 L129 52 L139 55 L129 58 L126 68 L123 58 L113 55 L123 52 Z" fill="#0f172a" />
                <path d="M174 32 H190 L198 55 L220 32 H237 L224 78 H210 L219 47 L199 69 H190 L183 47 L174 78 H161 Z" />
                <path d="M258 32 H298 L293 43 H262 L255 67 H286 L281 78 H243 C235 78 232 72 235 64 L240 46 C243 38 250 32 258 32 Z" />
                <path
                  d="M316 32 H346 C354 32 357 38 354 46 L345 78 H331 L335 64 H308 L304 78 H290 L300 46 C303 38 308 32 316 32 Z M312 53 H338 L341 43 H315 Z"
                  fillRule="evenodd"
                />
                <path d="M368 32 H384 L392 55 L414 32 H431 L418 78 H404 L413 47 L393 69 H384 L377 47 L368 78 H355 Z" />
                <path
                  d="M443 32 H483 C491 32 494 37 492 45 L489 55 C486 62 480 66 472 66 H447 L443 78 H430 Z M451 55 H474 L478 43 H454 Z"
                  fillRule="evenodd"
                />
                <g transform="translate(20,0)">
                  <path d="M510 18 H545 C553 18 556 24 553 32 L549 44 C547 50 541 53 534 53 H508 L504 66 H543 L539 78 H487 L494 53 C496 46 502 42 510 42 H535 L539 29 H506 Z" />
                  <path d="M558 18 H598 L594 29 H566 L562 42 H584 C592 42 595 47 592 56 L589 65 C586 73 580 78 571 78 H542 L546 66 H574 L578 53 H547 Z" />
                  <text
                    fill="#0f172a"
                    fontFamily="var(--mono)"
                    fontSize="14"
                    fontStyle="italic"
                    fontWeight="800"
                    x="597"
                    y="25"
                  >
                    TH
                  </text>
                </g>
              </g>
            </svg>
          </h1>
          <div className="welcome-sub">ยินดีต้อนรับน้อง ๆ สู่ค่าย ComCamp #25 · 5–7 ก.พ. 2570</div>
          <div className="mju-green-pill">
            <div aria-hidden="true" className="mju-pill-icon">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="8.5" r="5" />
                <path d="M8.5 13.5 L7 21 L12 18.5 L17 21 L15.5 13.5" />
              </svg>
            </div>
            <div className="mju-pill-copy">
              <strong>
                {lesson?.room ? 'Smart Living Lab · IoT & AI' : 'Modern IoT · Arduino & ESP8266'}
              </strong>
              <span>สาขาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์ มหาวิทยาลัยแม่โจ้</span>
            </div>
          </div>
          <p className="welcome-desc">
            {lesson?.room
              ? 'สร้างห้องที่รู้ว่าเมื่อไรควรเปิดไฟ เลือกบรรยากาศจากมือถือ แล้วออกแบบระบบอัตโนมัติของทีมเอง'
              : lesson
                ? 'สร้างระบบคิวร้านน้ำในโรงเรียน ลูกค้ารับบัตรผ่านมือถือ คนขายกดปุ่มจริง แล้วทุกจอเห็นเลขเดียวกัน'
                : 'แค่เลื่อนหนังสือ ไฟโต๊ะก็ติดเอง เกิดอะไรขึ้นกับโต๊ะตัวนี้? ลองสร้างโต๊ะอ่านหนังสือที่เพื่อนอยากใช้ แล้วส่งให้เพื่อนทดสอบ'}
          </p>
          <div className="welcome-meta">
            <span className="welcome-highlight">
              {lesson ? 'สร้างด้วยกัน 1 ชิ้น · คิดเองอีก 1 ชิ้น' : '7 LAB ก่อนขึ้นเวทีโชว์ของ'}
            </span>
            <span className="welcome-highlight-sub">
              {lesson?.room
                ? 'ปุ่มเรียกพี่ → จอยล็อกสี → ปรบมือสั่งไฟ → Smart Room บนโต๊ะ → โปรเจกต์ของทีม'
                : lesson
                  ? 'ทุกทีมทำระบบคิวให้เสร็จก่อนเที่ยงวันที่สอง แล้วใช้ทักษะเดิมสร้างโปรเจกต์ใหม่ช่วงบ่าย'
                  : 'Tinkercad → Uno จริง → ESP8266 + OTA → งานกลุ่ม → นำเสนอและปิดค่ายเช้าวันที่ 3'}
            </span>
          </div>
          <div className="welcome-actions">
            <button className="btn-mju-green" id="welcome-start-btn" type="button">
              เริ่มบทเรียน ↗
            </button>
            <button className="btn-mju-outline" id="welcome-map-btn" type="button">
              ดูสารบัญทั้งหมด
            </button>
            <button className="btn-mju-link" id="welcome-pres-btn" type="button">
              โหมดวิทยากร →
            </button>
          </div>
        </div>
        <div className="welcome-right">
          {lesson?.room ? (
            <div className="room-poster">
              <RoomArt />
              <p>SMART ROOM · 01</p>
            </div>
          ) : (
            <svg
              aria-label="บอร์ด NodeMCU ESP8266 และ Arduino Uno R3 ลอยอยู่บนเส้นโค้งสถาปัตยกรรม"
              className="welcome-art"
              role="img"
              viewBox="0 0 540 460"
            >
              <defs>
                <filter height="160%" id="softBlur" width="160%" x="-30%" y="-30%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
              </defs>
              <path d="M352 -80 V86 A185 185 0 0 0 185 375" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
              <g stroke="#94a3b8" strokeLinecap="round" strokeWidth="1.5">
                <line x1="472" x2="496" y1="304" y2="304" />
                <line x1="484" x2="484" y1="292" y2="316" />
              </g>
              <ellipse
                className="shadow-esp-el"
                cx="132"
                cy="364"
                fill="#0f172a"
                filter="url(#softBlur)"
                rx="54"
                ry="11"
              />
              <ellipse
                className="shadow-uno-el"
                cx="350"
                cy="402"
                fill="#0f172a"
                filter="url(#softBlur)"
                rx="108"
                ry="15"
              />
              <g className="float-esp-grp">
                <g transform="translate(132 260) rotate(-38)">
                  <rect
                    fill="#1e242b"
                    height="152"
                    rx="7"
                    stroke="#0f172a"
                    strokeWidth="2"
                    width="96"
                    x="-48"
                    y="-76"
                  />
                  <g fill="#eab308">
                    <rect height="6" rx="1" width="6" x="-43" y="-64" />
                    <rect height="6" rx="1" width="6" x="-43" y="-53" />
                    <rect height="6" rx="1" width="6" x="-43" y="-42" />
                    <rect height="6" rx="1" width="6" x="-43" y="-31" />
                    <rect height="6" rx="1" width="6" x="-43" y="-20" />
                    <rect height="6" rx="1" width="6" x="-43" y="-9" />
                    <rect height="6" rx="1" width="6" x="-43" y="2" />
                    <rect height="6" rx="1" width="6" x="-43" y="13" />
                    <rect height="6" rx="1" width="6" x="-43" y="24" />
                    <rect height="6" rx="1" width="6" x="-43" y="35" />
                    <rect height="6" rx="1" width="6" x="-43" y="46" />
                    <rect height="6" rx="1" width="6" x="-43" y="57" />
                    <rect height="6" rx="1" width="6" x="37" y="-64" />
                    <rect height="6" rx="1" width="6" x="37" y="-53" />
                    <rect height="6" rx="1" width="6" x="37" y="-42" />
                    <rect height="6" rx="1" width="6" x="37" y="-31" />
                    <rect height="6" rx="1" width="6" x="37" y="-20" />
                    <rect height="6" rx="1" width="6" x="37" y="-9" />
                    <rect height="6" rx="1" width="6" x="37" y="2" />
                    <rect height="6" rx="1" width="6" x="37" y="13" />
                    <rect height="6" rx="1" width="6" x="37" y="24" />
                    <rect height="6" rx="1" width="6" x="37" y="35" />
                    <rect height="6" rx="1" width="6" x="37" y="46" />
                    <rect height="6" rx="1" width="6" x="37" y="57" />
                  </g>
                  <rect
                    fill="#2b333d"
                    height="76"
                    rx="3"
                    stroke="#475569"
                    strokeWidth="1"
                    width="62"
                    x="-31"
                    y="-68"
                  />
                  <path
                    d="M-23 -47 V-61 H-14 V-49 H-5 V-61 H4 V-49 H13 V-61 H22 V-47"
                    fill="none"
                    stroke="#eab308"
                    strokeLinecap="square"
                    strokeWidth="2.6"
                  />
                  <rect
                    fill="#cbd5e1"
                    height="42"
                    rx="3"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    width="50"
                    x="-25"
                    y="-40"
                  />
                  <text
                    fill="#475569"
                    fontFamily="var(--mono)"
                    fontSize="9"
                    fontWeight="700"
                    textAnchor="middle"
                    x="0"
                    y="-16"
                  >
                    ESP8266
                  </text>
                  <text fill="#64748b" fontFamily="var(--mono)" fontSize="7" textAnchor="middle" x="0" y="-5">
                    Wi-Fi
                  </text>
                  <rect
                    fill="#0f172a"
                    height="26"
                    rx="2"
                    stroke="#334155"
                    strokeWidth="1"
                    width="26"
                    x="-13"
                    y="20"
                  />
                  <circle className="smd-blink" cx="18" cy="-35" fill="#38bdf8" r="3" />
                  <rect
                    fill="#94a3b8"
                    height="18"
                    rx="2"
                    stroke="#64748b"
                    strokeWidth="1.5"
                    width="32"
                    x="-16"
                    y="61"
                  />
                  <rect fill="#cbd5e1" height="9" rx="2" width="9" x="-28" y="53" />
                  <rect fill="#cbd5e1" height="9" rx="2" width="9" x="19" y="53" />
                </g>
              </g>
              <g className="float-uno-grp">
                <g transform="translate(352 246) rotate(-36)">
                  <path
                    d="M-112 -82 H102 L114 -70 V68 L102 82 H-112 Z"
                    fill="#00878f"
                    stroke="#006066"
                    strokeWidth="2.5"
                  />
                  <circle cx="-97" cy="-68" fill="#f4f6f8" r="5" stroke="#eab308" strokeWidth="2" />
                  <circle cx="96" cy="-58" fill="#f4f6f8" r="5" stroke="#eab308" strokeWidth="2" />
                  <circle cx="96" cy="58" fill="#f4f6f8" r="5" stroke="#eab308" strokeWidth="2" />
                  <circle cx="-62" cy="68" fill="#f4f6f8" r="5" stroke="#eab308" strokeWidth="2" />
                  <rect
                    fill="#cbd5e1"
                    height="44"
                    rx="4"
                    stroke="#64748b"
                    strokeWidth="2"
                    width="52"
                    x="-126"
                    y="-56"
                  />
                  <rect fill="#e2e8f0" height="32" rx="2" width="44" x="-122" y="-50" />
                  <rect
                    fill="#1e293b"
                    height="36"
                    rx="3"
                    stroke="#0f172a"
                    strokeWidth="2"
                    width="48"
                    x="-122"
                    y="28"
                  />
                  <rect fill="#0f172a" height="16" rx="2" width="136" x="-48" y="-76" />
                  <rect fill="#0f172a" height="16" rx="2" width="114" x="-26" y="60" />
                  <circle cx="-18" cy="-28" fill="none" r="11" stroke="#fff" strokeWidth="3.2" />
                  <circle cx="4" cy="-28" fill="none" r="11" stroke="#fff" strokeWidth="3.2" />
                  <text fill="#fff" fontFamily="var(--mono)" fontSize="18" fontWeight="800" x="26" y="-22">
                    UNO
                  </text>
                  <text
                    fill="#ccfbf1"
                    fontFamily="var(--mono)"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="1.5"
                    x="-28"
                    y="-4"
                  >
                    ARDUINO
                  </text>
                  <rect
                    fill="#111827"
                    height="32"
                    rx="3"
                    stroke="#334155"
                    strokeWidth="1.5"
                    width="102"
                    x="-18"
                    y="14"
                  />
                  <text
                    fill="#94a3b8"
                    fontFamily="var(--mono)"
                    fontSize="8"
                    textAnchor="middle"
                    x="34"
                    y="34"
                  >
                    ATMEGA328P
                  </text>
                  <rect
                    fill="#cbd5e1"
                    height="10"
                    rx="5"
                    stroke="#64748b"
                    strokeWidth="1.5"
                    width="22"
                    x="-56"
                    y="4"
                  />
                  <circle cx="-58" cy="40" fill="#cbd5e1" r="10" stroke="#64748b" strokeWidth="1.5" />
                  <circle cx="-35" cy="40" fill="#cbd5e1" r="10" stroke="#64748b" strokeWidth="1.5" />
                  <rect
                    fill="#e2e8f0"
                    height="14"
                    rx="3"
                    stroke="#64748b"
                    strokeWidth="1.5"
                    width="16"
                    x="-92"
                    y="-74"
                  />
                  <circle cx="-84" cy="-67" fill="#ef4444" r="4" />
                  <circle cx="80" cy="-24" fill="#22c55e" r="4" />
                  <circle className="smd-blink" cx="-44" cy="-34" fill="#fbbf24" r="4" />
                </g>
              </g>
            </svg>
          )}{' '}
        </div>
      </div>
    </>
  );
}

