export const meta = { act: 'วันที่ 1 บ่าย · จากจอสู่ Uno จริง' };
export default function KitParts() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          วันที่ 1 บ่าย · จากจอสู่ Uno จริง
        </span>
        <span className="time-tag">5 นาที</span>
      </div>
      <h1 id="heading-kit-parts">เทียบของในกล่อง แล้วหยิบ LDR กับโมดูล RGB ก่อน</h1>
      <div className="body">
        <div className="parts-grid">
          <div className="part-card">
            <svg className="part-ico" viewBox="0 0 110 72" aria-hidden="true">
              <path
                d="M36 42 V24 A18 18 0 0 1 72 24 V42 Z"
                fill="#fb923c"
                stroke="#c2410c"
                strokeWidth="2.2"
              />
              <rect x="32" y="40" width="44" height="6" rx="2" fill="#c2410c" />
              <line x1="45" y1="46" x2="45" y2="69" stroke="#334155" strokeWidth="3.2" />
              <line x1="63" y1="46" x2="63" y2="59" stroke="#334155" strokeWidth="3.2" />
              <text x="32" y="67" fill="#dc2626" fontSize="11" fontWeight="700">
                (+)
              </text>
              <text x="71" y="61" fill="#334155" fontSize="11" fontWeight="700">
                (−)
              </text>
            </svg>
            <strong>1. หลอดไฟ · LED</strong>
            <span>
              ดูขาให้ดี: <b>ขายาว = บวก (+)</b>, ขาสั้น = ลบ (−) เสียบกลับด้านไฟจะไม่ติด
            </span>
          </div>
          <div className="part-card">
            <svg className="part-ico" viewBox="0 0 164 84" aria-hidden="true">
              {/*  220 Ohm  */}
              <text x="82" y="11" fill="#b91c1c" fontSize="10" fontWeight="700" textAnchor="middle">
                220 Ω (แดง-แดง-น้ำตาล)
              </text>
              <line x1="16" y1="27" x2="148" y2="27" stroke="#64748b" strokeWidth="3" />
              <rect
                x="44"
                y="16"
                width="76"
                height="22"
                rx="7"
                fill="#fde68a"
                stroke="#b45309"
                strokeWidth="1.8"
              />
              <rect x="56" y="17" width="6" height="20" fill="#dc2626" />
              <rect x="68" y="17" width="6" height="20" fill="#dc2626" />
              <rect x="80" y="17" width="6" height="20" fill="#78350f" />
              <rect x="102" y="17" width="5" height="20" fill="#ca8a04" />
              {/*  10k Ohm  */}
              <line x1="16" y1="57" x2="148" y2="57" stroke="#64748b" strokeWidth="3" />
              <rect
                x="44"
                y="46"
                width="76"
                height="22"
                rx="7"
                fill="#fde68a"
                stroke="#b45309"
                strokeWidth="1.8"
              />
              <rect x="56" y="47" width="6" height="20" fill="#78350f" />
              <rect x="68" y="47" width="6" height="20" fill="#111827" />
              <rect x="80" y="47" width="6" height="20" fill="#ea580c" />
              <rect x="102" y="47" width="5" height="20" fill="#ca8a04" />
              <text x="82" y="81" fill="#0f766e" fontSize="10" fontWeight="700" textAnchor="middle">
                10 kΩ (น้ำตาล-ดำ-ส้ม)
              </text>
            </svg>
            <strong>2. ตัวต้านทาน · Resistance</strong>
            <span>
              <code>220 Ω</code> ไว้กันหลอด LED ขาด · <code>10 kΩ</code> ไว้จับคู่ตัวรับแสง LDR
            </span>
          </div>
          <div className="part-card">
            <svg className="part-ico" viewBox="0 0 110 72" aria-hidden="true">
              <rect
                x="30"
                y="12"
                width="50"
                height="48"
                rx="7"
                fill="#e2e8f0"
                stroke="#475569"
                strokeWidth="2.2"
              />
              <circle cx="55" cy="36" r="14" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
              <line x1="20" y1="22" x2="30" y2="22" stroke="#475569" strokeWidth="3.5" />
              <line x1="20" y1="50" x2="30" y2="50" stroke="#475569" strokeWidth="3.5" />
              <line x1="80" y1="22" x2="90" y2="22" stroke="#475569" strokeWidth="3.5" />
              <line x1="80" y1="50" x2="90" y2="50" stroke="#475569" strokeWidth="3.5" />
            </svg>
            <strong>3. ปุ่มกด · Switches with Caps</strong>
            <span>
              เสียบ <b>คร่อมร่องกลาง</b> บน Breadboard ใช้สายแค่ 2 เส้น (ขาบอร์ด + GND)
            </span>
          </div>
          <div className="part-card">
            <svg className="part-ico" viewBox="0 0 110 72" aria-hidden="true">
              <circle cx="55" cy="34" r="26" fill="#1e293b" stroke="#475569" strokeWidth="2.5" />
              <circle cx="55" cy="34" r="8" fill="#94a3b8" />
              <text x="38" y="25" fill="#fbbf24" fontSize="14" fontWeight="700">
                +
              </text>
              <text x="55" y="69" fill="#475569" fontSize="10.5" fontWeight="700" textAnchor="middle">
                ดูเครื่องหมาย (+) บนฝา
              </text>
            </svg>
            <strong>4. Buzzer · เก็บไว้ก่อน</strong>
            <span>ตัวส่งเสียงทรงกระบอก ใช้ Piezo ในวงจรจำลอง ส่วนห้องจริงใช้สีไฟบอกสถานะ</span>
          </div>
          <div className="part-card">
            <svg className="part-ico" viewBox="0 0 110 72" aria-hidden="true">
              <line x1="46" y1="48" x2="46" y2="68" stroke="#475569" strokeWidth="3" />
              <line x1="64" y1="48" x2="64" y2="68" stroke="#475569" strokeWidth="3" />
              <circle cx="55" cy="29" r="21" fill="#fde68a" stroke="#b45309" strokeWidth="2.2" />
              <path
                d="M43 20 l24 4 -20 5 20 5 -20 5 20 3"
                fill="none"
                stroke="#b91c1c"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <strong>5. ตัวรับแสง · Photoresistance</strong>
            <span>
              บนฝากล่องมี 3 ตัว เรียกว่า <b>LDR</b> หัวแบนมีลายหยัก หยิบมาลองก่อน 1 ตัว
            </span>
          </div>
          <div className="part-card">
            <svg className="part-ico" viewBox="0 0 110 72" aria-hidden="true">
              <rect
                x="28"
                y="8"
                width="54"
                height="44"
                rx="6"
                fill="#0284c7"
                stroke="#0369a1"
                strokeWidth="2"
              />
              <g fill="#bae6fd" opacity=".75">
                <rect x="35" y="15" width="12" height="7" rx="1" />
                <rect x="52" y="15" width="12" height="7" rx="1" />
                <rect x="35" y="27" width="12" height="7" rx="1" />
                <rect x="52" y="27" width="12" height="7" rx="1" />
                <rect x="35" y="39" width="12" height="7" rx="1" />
                <rect x="52" y="39" width="12" height="7" rx="1" />
              </g>
              <line x1="40" y1="52" x2="40" y2="68" stroke="#dc2626" strokeWidth="3" />
              <line x1="55" y1="52" x2="55" y2="68" stroke="#00878f" strokeWidth="3" />
              <line x1="70" y1="52" x2="70" y2="68" stroke="#334155" strokeWidth="3" />
            </svg>
            <strong>6. วัดอากาศ · Humidity Sensor</strong>
            <span>
              ดูรุ่น <b>DHT11</b> ที่ตัวสีฟ้า แล้วเช็กขา VCC / DATA / GND บนโมดูล
            </span>
          </div>
        </div>
        <div className="callout amber">
          <div>
            <strong>เก็บ Sound Sensor, ปุ่มกด และตัวหมุน 10K ไว้ใกล้มือ ·</strong> ถอดสาย USB
            ออกจากคอมก่อนเสียบหรือย้ายสายไฟทุกครั้ง!
          </div>
        </div>
      </div>
    </>
  );
}
