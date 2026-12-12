export const meta = { act: 'บทที่ 1 · รู้จักบอร์ดและวงจร' };
export default function FirstLook() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 1 · รู้จักบอร์ดและวงจร
        </span>
        <span className="time-tag">Day 1 เช้า</span>
      </div>
      <h1 id="heading-first-look">หา 4 จุดนี้บน Uno ใน Tinkercad ให้เจอ</h1>
      <div className="body">
        <div className="grid-2-wide">
          <figure className="board-figure">
            <svg
              aria-label="Arduino Uno R3 ของจริง พร้อมเลขระบุ USB ขาดิจิทัล A0 และกลุ่มขาไฟ"
              id="uno-photo-svg"
              role="img"
              viewBox="0 0 1600 1052"
              xmlns="http://www.w3.org/2000/svg"
            >
              <image href="./images/uno.webp" height="1052" width="1600" />
              <g className="callout-grp active" data-pin-callout="1">
                <path className="board-call-line" d="M149 342H186" />
                <circle className="board-call-bubble" cx="111" cy="342" r="35" />
                <text className="board-call-number" x="111" y="342">
                  1
                </text>
              </g>
              <g className="callout-grp" data-pin-callout="2">
                <path className="board-call-line" d="M1094 84H962V108M1094 84H1237V108" />
                <circle className="board-call-bubble" cx="1094" cy="54" r="35" />
                <text className="board-call-number" x="1094" y="54">
                  2
                </text>
              </g>
              <g className="callout-grp" data-pin-callout="3">
                <path className="board-call-line" d="M1141 962V944H1108V928" />
                <circle className="board-call-bubble" cx="1141" cy="994" r="35" />
                <text className="board-call-number" x="1141" y="994">
                  3
                </text>
              </g>
              <g className="callout-grp" data-pin-callout="4">
                <path className="board-call-line" d="M938 959V943H908V928M938 943H941V928" />
                <circle className="board-call-bubble" cx="938" cy="993" r="35" />
                <text className="board-call-number" x="938" y="993">
                  4
                </text>
              </g>
            </svg>
            <figcaption>
              Arduino Uno R3 · ภาพถ่าย oomlout / CC BY-SA 2.0 · คลิกเลข 1–4 เพื่อเน้นตำแหน่งขา
            </figcaption>
          </figure>
          <div style={{ display: 'grid', gap: '0.78cqw' }}>
            <ol className="board-legend" id="uno-legend">
              <li className="active" data-pin-callout="1">
                <span className="board-digit">1</span>
                <div>
                  <strong>ช่องเสียบ USB (ไฟเลี้ยง + ส่งโค้ด)</strong>
                  <small>เสียบสายเดียวจากคอม ได้ทั้งไฟ 5V และส่งโปรแกรมเข้าบอร์ด</small>
                </div>
              </li>
              <li data-pin-callout="2">
                <span className="board-digit">2</span>
                <div>
                  <strong>แถวขาสัญญาณ Digital (D2–D11)</strong>
                  <small>
                    รับปุ่มกด สั่งไฟ LED/เสียง และขาที่มีเครื่องหมาย <code>~</code> ใช้หรี่ไฟได้
                  </small>
                </div>
              </li>
              <li data-pin-callout="3">
                <span className="board-digit">3</span>
                <div>
                  <strong>แถวขาวัดระดับ Analog (A0)</strong>
                  <small>
                    วัดค่าที่เป็นระดับละเอียด <code>0–1023</code> เช่น ความสว่างของแสง
                  </small>
                </div>
              </li>
              <li data-pin-callout="4">
                <span className="board-digit">4</span>
                <div>
                  <strong>กลุ่มขาไฟเลี้ยง (5V กับ GND)</strong>
                  <small>
                    <code>5V</code> จ่ายไฟให้เซนเซอร์ · <code>GND</code> คือสายขั้วลบทางกลับของไฟ
                  </small>
                </div>
              </li>
            </ol>
            <div className="reveal-bar" data-reveal="">
              <div>
                <span className="reveal-q">
                  <strong>ทายดูครับ:</strong> จะสั่งไฟติดหรือดับ ใช้ D8 หรือ A0 ในวงจรของเรา?
                </span>
                <span className="reveal-answer">→ D8 ส่งคำสั่งให้ไฟ ส่วน A0 จะวัดแสงใน LAB 2A</span>
              </div>
              <button type="button" className="btn btn-ghost" data-reveal-btn="">
                เฉลย
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
