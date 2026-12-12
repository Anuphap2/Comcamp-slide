export const meta = { act: 'LAB 2A · วันที่ 1 เช้า · Tinkercad', codeFile: 'Lab02A_Sim_Light.ino' };
export default function Threshold({ lesson }) {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">
          <span className="act-dot" />
          {lesson?.smart ? 'LAB 2' : 'LAB 2A'} · วันที่ 1 เช้า · Tinkercad
        </span>
        <span className="time-tag">45 นาที</span>
      </div>
      <h1 id="heading-threshold">{lesson?.smart ? 'LAB 2' : 'LAB 2A'} · แทนปุ่มด้วยแสง ไฟจะติดที่เลขไหน?</h1>
      <div className="body">
        <div className="grid-2">
          <div className="card card-accent">
            <h2>1. เพิ่มตัวรับแสงในวงจรเดิม</h2>
            <p>
              หยุดจำลอง เก็บ LED ที่ D8 ไว้ ลากสายจาก <strong>A0</strong> ไปยังแถวที่ขา Photoresistor และ R 10 kΩ พบกัน
            </p>
          </div>
          <div className="card card-amber">
            <h2>2. เปลี่ยนโค้ดแล้วเลื่อนแสง</h2>
            <p>
              วางโค้ดใหม่ กด Start Simulation เลือกตัวรับแสง เลื่อนจากสว่างไปมืด จด A0 จาก Serial Monitor
              และสถานะไฟทั้งสองครั้ง
            </p>
          </div>
        </div>
        <svg
          role="img"
          aria-label="5V ต่อ LDR แล้วต่อ R 10 กิโลโอห์มลงกราวด์ แยกสายจากจุดร่วมเข้าขา A0"
          viewBox="0 0 980 96"
          style={{ width: '100%', maxHeight: '8cqw' }}
        >
          <rect width="980" height="96" rx="12" fill="#10233b" />
          <path d="M125 34H848" stroke="#a2c4e0" strokeWidth="4" />
          <path d="M490 34V65" stroke="#65e9cd" strokeWidth="4" />
          <circle cx="490" cy="34" r="7" fill="#65e9cd" />
          <g textAnchor="middle" fontSize="21" fontWeight="700">
            <text x="102" y="41" fill="#ffb592">
              5V
            </text>
            <rect x="216" y="14" width="192" height="40" rx="8" fill="#ffde9f" />
            <text x="312" y="41" fill="#47260a">
              Photoresistor
            </text>
            <text x="490" y="85" fill="#65e9cd">
              A0
            </text>
            <rect x="578" y="14" width="172" height="40" rx="8" fill="#ffde9f" />
            <text x="664" y="41" fill="#47260a">
              R 10 kΩ
            </text>
            <text x="884" y="41" fill="#fff">
              GND
            </text>
          </g>
        </svg>
        <div style={{ textAlign: 'center' }}>
          ถ้า <code>light &#60; 400</code> แล้วไฟติด ลองทายก่อนคลิกเฉลย
        </div>
        <div className="quiz-cards">
          <button type="button" className="quiz-card is-on" data-quiz-card="">
            <span className="q-num">390</span>
            <span className="q-hint">คลิกเพื่อเฉลย</span>
            <span className="q-ans">ไฟติด (390 &#60; 400 จริง)</span>
          </button>
          <button type="button" className="quiz-card is-off" data-quiz-card="">
            <span className="q-num">400</span>
            <span className="q-hint">คลิกเพื่อเฉลย</span>
            <span className="q-ans">ไฟดับ! (400 ไม่น้อยกว่า 400)</span>
          </button>
          <button type="button" className="quiz-card is-off" data-quiz-card="">
            <span className="q-num">410</span>
            <span className="q-hint">คลิกเพื่อเฉลย</span>
            <span className="q-ans">ไฟดับ (410 &#60; 400 เท็จ)</span>
          </button>
        </div>
        <div className="wire-actions">
          <button type="button" className="code-trigger" data-open-code="Lab02A_Sim_Light.ino">
            <span>เปิดโค้ดวัดแสง · วางใน Code → Text</span>
            <kbd>C</kbd>
          </button>
        </div>
      </div>
    </>
  );
}
