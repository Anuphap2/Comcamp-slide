export const meta = { act: 'บทที่ 1 · อ่านโค้ด Arduino เป็นใน 2 นาที' };
export default function SketchLogic() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          บทที่ 1 · อ่านโค้ด Arduino เป็นใน 2 นาที
        </span>
        <span className="time-tag">3 นาที</span>
      </div>
      <h1 id="heading-sketch-logic">โค้ด Arduino มีแค่ 2 กล่อง: ตั้งค่าครั้งเดียว กับ ทำวนซ้ำ</h1>
      <div className="body">
        <div className="grid-2">
          <div style={{ display: 'grid', gap: '0.75cqw' }}>
            <div className="card card-accent">
              <h2>
                กล่อง 1 · <code>void setup()</code> ทำครั้งเดียวตอนเปิดไฟ
              </h2>
              <pre className="snippet" style={{ marginTop: '0.4em', fontSize: '0.77em' }}>
                <span className="fn">{'pinMode'}</span>
                {'('}
                <span className="num">{'2'}</span>
                {', INPUT_PULLUP); '}
                <span className="cm">{'// บอกบอร์ด: ขา 2 รับปุ่มกด'}</span>
                {'\n'}
                <span className="fn">{'pinMode'}</span>
                {'('}
                <span className="num">{'8'}</span>
                {', OUTPUT);       '}
                <span className="cm">{'// บอกบอร์ด: ขา 8 สั่งหลอดไฟ'}</span>
                {'\n'}
              </pre>
            </div>
            <div className="card card-amber">
              <h2>
                กล่อง 2 · <code>void loop()</code> ทำวนซ้ำไม่หยุด
              </h2>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45em',
                  marginTop: '0.45em',
                  fontSize: '0.84em',
                  fontWeight: '700',
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    background: 'var(--teal-soft)',
                    color: 'var(--teal-dark)',
                    padding: '0.28em 0.62em',
                    borderRadius: '7px',
                  }}
                >
                  1. อ่านปุ่ม D2
                </span>
                <span>→</span>
                <span
                  style={{
                    background: 'var(--amber-soft)',
                    color: '#9a3412',
                    padding: '0.28em 0.62em',
                    borderRadius: '7px',
                  }}
                >
                  2. เช็ก if / else
                </span>
                <span>→</span>
                <span
                  style={{
                    background: 'var(--emerald-soft)',
                    color: '#065f46',
                    padding: '0.28em 0.62em',
                    borderRadius: '7px',
                  }}
                >
                  3. สั่งไฟ D8
                </span>
                <span>↻ วนใหม่!</span>
              </div>
            </div>
            <div className="callout">
              <div>
                <strong>คำศัพท์แค่ 2 คำในโค้ด:</strong> <code>HIGH</code> = ระดับสูง · <code>LOW</code> = ระดับต่ำ
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: '0.75cqw' }}>
            <div className="card">
              <h2>
                แปลคำสั่ง <code>if / else</code> เป็นภาษาคน
              </h2>
              <pre className="snippet" style={{ marginTop: '0.4em', fontSize: '0.77em' }}>
                <span className="cm">{'// ถ้าปุ่มที่ขา 2 ถูกกดอยู่ (อ่านได้ LOW)'}</span>
                {'\n'}
                <span className="kw">{'if'}</span>
                {' ('}
                <span className="fn">{'digitalRead'}</span>
                {'('}
                <span className="num">{'2'}</span>
                {') == LOW) {\n  '}
                <span className="fn">{'digitalWrite'}</span>
                {'('}
                <span className="num">{'8'}</span>
                {', HIGH);  '}
                <span className="cm">{'// → สั่งขา 8 เปิดไฟ!'}</span>
                {'\n} '}
                <span className="kw">{'else'}</span>
                {' {\n  '}
                <span className="fn">{'digitalWrite'}</span>
                {'('}
                <span className="num">{'8'}</span>
                {', LOW);   '}
                <span className="cm">{'// → ไม่งั้นสั่งขา 8 ปิดไฟ'}</span>
                {'\n}'}
              </pre>
            </div>
            <div className="callout amber">
              <div>
                <strong>
                  เอ๊ะ! ทำไม "กดปุ่ม" ถึงเช็กว่า <code>== LOW</code> แทนที่จะเป็น <code>HIGH</code>?
                </strong>
                ดูเฉลยแบบเห็นภาพในหน้าถัดไป!
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
