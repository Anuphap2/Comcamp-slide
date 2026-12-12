export const meta = { act: 'ภาคเสริม · ส่งค่าทุกทีมขึ้นจอใหญ่' };
export default function CloudWallSim() {
  return (
    <>
      <div className="slide-head">
        <span className="act-pill">
          <span className="act-dot" />
          ภาคเสริม · ส่งค่าทุกทีมขึ้นจอใหญ่
        </span>
        <span className="time-tag">3 นาที</span>
      </div>
      <h1 id="heading-cloud-wall-sim">แสงลดลงแค่โต๊ะเดียว หรือทั้งห้องพร้อมกัน?</h1>
      <div className="body">
        <div className="wall-stage" id="wall-sim">
          <div className="wall-head">
            <div>
              <span style={{ font: '700 0.78em var(--mono)', color: '#6ee7b7' }}>
                จอจำลอง · เทียบแสง 4 โต๊ะ
              </span>
              <div style={{ fontSize: '0.75em', color: '#94a3b8' }}>ค่าแสง A0 ก่อน → หลังทดลอง</div>
            </div>
            <div style={{ display: 'flex', gap: '0.55cqw', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-amber" id="wall-push-t1">
                บังโต๊ะ 1
              </button>
              <button type="button" className="btn" id="wall-reset">
                ก่อนทดลอง
              </button>
              <button type="button" className="btn" id="wall-push-all">
                หรี่ไฟทั้งห้อง
              </button>
            </div>
          </div>
          <div className="wall-grid">
            <div className="wall-card" id="wcard-1">
              <div className="wall-team">
                <span>TEAM_01</span>
                <span className="wall-rssi" id="wrssi-1">
                  -52 dBm
                </span>
              </div>
              <div className="wall-vals">
                <span id="wt-1">28.5°C</span>
                <span id="wh-1" style={{ color: '#7dd3fc' }}>
                  60%
                </span>
              </div>
              <div className="wall-bar-track">
                <div className="wall-bar-fill" id="wbar-1" />
              </div>
              <div className="wall-foot">
                <span>จุดวัด: Desk_01</span>
                <strong id="wpct-1" style={{ color: '#fbbf24' }} />
              </div>
            </div>
            <div className="wall-card" id="wcard-2">
              <div className="wall-team">
                <span>TEAM_02</span>
                <span className="wall-rssi" id="wrssi-2">
                  -58 dBm
                </span>
              </div>
              <div className="wall-vals">
                <span id="wt-2">29.4°C</span>
                <span id="wh-2" style={{ color: '#7dd3fc' }}>
                  58%
                </span>
              </div>
              <div className="wall-bar-track">
                <div className="wall-bar-fill" id="wbar-2" />
              </div>
              <div className="wall-foot">
                <span>จุดวัด: Window</span>
                <strong id="wpct-2" style={{ color: '#fbbf24' }} />
              </div>
            </div>
            <div className="wall-card" id="wcard-3">
              <div className="wall-team">
                <span>TEAM_03</span>
                <span className="wall-rssi" id="wrssi-3">
                  -61 dBm
                </span>
              </div>
              <div className="wall-vals">
                <span id="wt-3">27.8°C</span>
                <span id="wh-3" style={{ color: '#7dd3fc' }}>
                  64%
                </span>
              </div>
              <div className="wall-bar-track">
                <div className="wall-bar-fill" id="wbar-3" />
              </div>
              <div className="wall-foot">
                <span>จุดวัด: AC_Corner</span>
                <strong id="wpct-3" style={{ color: '#fbbf24' }} />
              </div>
            </div>
            <div className="wall-card" id="wcard-4">
              <div className="wall-team">
                <span>TEAM_04</span>
                <span className="wall-rssi" id="wrssi-4">
                  -55 dBm
                </span>
              </div>
              <div className="wall-vals">
                <span id="wt-4">30.1°C</span>
                <span id="wh-4" style={{ color: '#7dd3fc' }}>
                  55%
                </span>
              </div>
              <div className="wall-bar-track">
                <div className="wall-bar-fill" id="wbar-4" />
              </div>
              <div className="wall-foot">
                <span>จุดวัด: Back_Row</span>
                <strong id="wpct-4" style={{ color: '#fbbf24' }} />
              </div>
            </div>
          </div>
          <div className="api-log" id="wall-api-log">
            จดค่าแสงของแต่ละทีมก่อนทดลอง แล้วทายว่าจะมีโต๊ะไหนเปลี่ยนบ้าง
          </div>
        </div>
        <div className="callout">
          <div>
            <strong>ถ้าโต๊ะ 1 แสงลดเท่ากันทั้งสองรอบ</strong> ข้อมูลจากอีกสามโต๊ะช่วยให้เราตั้งข้อสงสัยอะไรได้บ้าง?
          </div>
        </div>
      </div>
    </>
  );
}
