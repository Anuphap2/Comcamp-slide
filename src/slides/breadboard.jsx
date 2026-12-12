export const meta = { act: 'บทที่ 1 · แผงเสียบสาย (Breadboard)' };
export default function Breadboard() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 1 · แผงเสียบสาย (Breadboard)
        </span>
        <span className="time-tag">ลองชี้ตำแหน่ง</span>
      </div>
      <h1 id="heading-breadboard">รูบน Breadboard ถึงกันได้ยังไง? (มีแถบเหล็กซ่อนอยู่ข้างใต้)</h1>
      <div className="body">
        <div className="grid-2">
          <div style={{ display: 'grid', gap: '0.68cqw' }}>
            <h2 style={{ margin: '0' }}>ลองคลิกรูด้านล่าง เพื่อดูว่ารูไหนถึงกันบ้าง</h2>
            <div className="bb-grid" id="bb-explorer">
              <div className="bb-row">
                <span className="bb-hdr">แถว</span>
                <span className="bb-hdr">a</span>
                <span className="bb-hdr">b</span>
                <span className="bb-hdr">c</span>
                <span className="bb-hdr">d</span>
                <span className="bb-hdr">e</span>
                <span className="bb-hdr" />
                <span className="bb-hdr">f</span>
                <span className="bb-hdr">g</span>
                <span className="bb-hdr">h</span>
                <span className="bb-hdr">i</span>
                <span className="bb-hdr">j</span>
              </div>
              <div className="bb-row">
                <span className="bb-hdr">12</span>
                <button
                  aria-label="a12"
                  className="bb-hole"
                  data-bb-col="a"
                  data-bb-row="12"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="b12"
                  className="bb-hole"
                  data-bb-col="b"
                  data-bb-row="12"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="c12"
                  className="bb-hole"
                  data-bb-col="c"
                  data-bb-row="12"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="d12"
                  className="bb-hole"
                  data-bb-col="d"
                  data-bb-row="12"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="e12"
                  className="bb-hole"
                  data-bb-col="e"
                  data-bb-row="12"
                  data-bb-side="L"
                  type="button"
                />
                <div className="bb-trench" />
                <button
                  aria-label="f12"
                  className="bb-hole"
                  data-bb-col="f"
                  data-bb-row="12"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="g12"
                  className="bb-hole"
                  data-bb-col="g"
                  data-bb-row="12"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="h12"
                  className="bb-hole"
                  data-bb-col="h"
                  data-bb-row="12"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="i12"
                  className="bb-hole"
                  data-bb-col="i"
                  data-bb-row="12"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="j12"
                  className="bb-hole"
                  data-bb-col="j"
                  data-bb-row="12"
                  data-bb-side="R"
                  type="button"
                />
              </div>
              <div className="bb-row">
                <span className="bb-hdr">13</span>
                <button
                  aria-label="a13"
                  className="bb-hole linked selected"
                  data-bb-col="a"
                  data-bb-row="13"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="b13"
                  className="bb-hole linked"
                  data-bb-col="b"
                  data-bb-row="13"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="c13"
                  className="bb-hole linked"
                  data-bb-col="c"
                  data-bb-row="13"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="d13"
                  className="bb-hole linked"
                  data-bb-col="d"
                  data-bb-row="13"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="e13"
                  className="bb-hole linked"
                  data-bb-col="e"
                  data-bb-row="13"
                  data-bb-side="L"
                  type="button"
                />
                <div className="bb-trench" />
                <button
                  aria-label="f13"
                  className="bb-hole"
                  data-bb-col="f"
                  data-bb-row="13"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="g13"
                  className="bb-hole"
                  data-bb-col="g"
                  data-bb-row="13"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="h13"
                  className="bb-hole"
                  data-bb-col="h"
                  data-bb-row="13"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="i13"
                  className="bb-hole"
                  data-bb-col="i"
                  data-bb-row="13"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="j13"
                  className="bb-hole"
                  data-bb-col="j"
                  data-bb-row="13"
                  data-bb-side="R"
                  type="button"
                />
              </div>
              <div className="bb-row">
                <span className="bb-hdr">14</span>
                <button
                  aria-label="a14"
                  className="bb-hole"
                  data-bb-col="a"
                  data-bb-row="14"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="b14"
                  className="bb-hole"
                  data-bb-col="b"
                  data-bb-row="14"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="c14"
                  className="bb-hole"
                  data-bb-col="c"
                  data-bb-row="14"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="d14"
                  className="bb-hole"
                  data-bb-col="d"
                  data-bb-row="14"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="e14"
                  className="bb-hole"
                  data-bb-col="e"
                  data-bb-row="14"
                  data-bb-side="L"
                  type="button"
                />
                <div className="bb-trench" />
                <button
                  aria-label="f14"
                  className="bb-hole"
                  data-bb-col="f"
                  data-bb-row="14"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="g14"
                  className="bb-hole"
                  data-bb-col="g"
                  data-bb-row="14"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="h14"
                  className="bb-hole"
                  data-bb-col="h"
                  data-bb-row="14"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="i14"
                  className="bb-hole"
                  data-bb-col="i"
                  data-bb-row="14"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="j14"
                  className="bb-hole"
                  data-bb-col="j"
                  data-bb-row="14"
                  data-bb-side="R"
                  type="button"
                />
              </div>
              <div className="bb-row">
                <span className="bb-hdr">15</span>
                <button
                  aria-label="a15"
                  className="bb-hole"
                  data-bb-col="a"
                  data-bb-row="15"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="b15"
                  className="bb-hole"
                  data-bb-col="b"
                  data-bb-row="15"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="c15"
                  className="bb-hole"
                  data-bb-col="c"
                  data-bb-row="15"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="d15"
                  className="bb-hole"
                  data-bb-col="d"
                  data-bb-row="15"
                  data-bb-side="L"
                  type="button"
                />
                <button
                  aria-label="e15"
                  className="bb-hole"
                  data-bb-col="e"
                  data-bb-row="15"
                  data-bb-side="L"
                  type="button"
                />
                <div className="bb-trench" />
                <button
                  aria-label="f15"
                  className="bb-hole"
                  data-bb-col="f"
                  data-bb-row="15"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="g15"
                  className="bb-hole"
                  data-bb-col="g"
                  data-bb-row="15"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="h15"
                  className="bb-hole"
                  data-bb-col="h"
                  data-bb-row="15"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="i15"
                  className="bb-hole"
                  data-bb-col="i"
                  data-bb-row="15"
                  data-bb-side="R"
                  type="button"
                />
                <button
                  aria-label="j15"
                  className="bb-hole"
                  data-bb-col="j"
                  data-bb-row="15"
                  data-bb-side="R"
                  type="button"
                />
              </div>
            </div>
            <p className="bb-status" id="bb-status">
              คลิกที่ a13 → เชื่อมถึงกันทั้งแถบ a13–e13 (ไม่ข้ามร่องกลางไป f13)
            </p>
            <div className="callout">
              <div>
                <strong>จำง่าย ๆ 2 ข้อ:</strong> แถวกลาง (<code>a–e</code> / <code>f–j</code>) เชื่อมกัน
                <b>ทีละ 5 รู</b> ในเลขเดียวกัน ไม่ข้ามร่องกลาง รางไฟขอบแผงบางรุ่นแบ่งเป็นช่วง ให้ตรวจแผงจริง
              </div>
            </div>
          </div>
          <figure className="board-figure">
            <svg
              aria-label="Breadboard 400 รู ด้านหน้าและแถบโลหะด้านใต้"
              role="img"
              viewBox="0 0 1479 1089"
              xmlns="http://www.w3.org/2000/svg"
            >
              <image href="./images/breadboard.webp" height="1089" width="1479" />
            </svg>
            <figcaption>ภาพของจริง: ด้านเสียบสาย (ซ้าย) และแถบโลหะใต้รู 2 ฝั่งแยกกัน (ขวา) · Guhuru / CC0</figcaption>
          </figure>
        </div>
      </div>
    </>
  );
}
