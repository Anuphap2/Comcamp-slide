export function Controls({ count, switchDeck }) {
  return (
    <>
      <div className="deck-progress" aria-hidden="true">
        <div className="deck-progress-bar" id="deck-progress-bar" />
      </div>
      <nav className="hud-controls" aria-label="แถบควบคุมสไลด์">
        <button type="button" className="hud-btn hud-arrow" id="hud-prev-btn" title="หน้าก่อนหน้า (←)" aria-label="หน้าก่อนหน้า">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" className="hud-btn hud-arrow" id="hud-next-btn" title="หน้าถัดไป (→)" aria-label="หน้าถัดไป">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <span className="hud-sep" />
        <button type="button" className="hud-btn" id="hud-map-btn" title="ดูสารบัญทุกหน้า (G)">
          สารบัญ (G)
        </button>
        <button type="button" className="hud-btn" id="hud-qr-btn" title="QR มือถือ">
          ▦ QR (Q)
        </button>
        <button type="button" className="hud-btn" id="hud-code-btn" title="ดูโค้ดเต็มของแล็บนี้ (C)" hidden>
          โค้ดเต็ม (C)
        </button>
        <button type="button" className="hud-btn" id="hud-pres-btn" title="เปิดบทพูดในหน้านี้ (กด S หรือ ห)">
          บทพูด (S)
        </button>
        <button
          type="button"
          className="hud-btn"
          id="hud-pop-btn"
          title="เปิดหน้าต่างวิทยากรสำหรับ 2 จอ (กด P หรือ ย)"
        >
          2 จอ (P)
        </button>
        <button type="button" className="hud-btn" id="hud-fs-btn" title="เต็มจอ (F)">
          เต็มจอ (F)
        </button>
      </nav>
      <aside className="script-drawer" id="script-drawer" hidden aria-label="บทพูดสำหรับวิทยากร">
        <div className="script-drawer-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span className="script-drawer-title" id="script-drawer-title">
              บทพูดวิทยากร
            </span>
            <span className="script-drawer-clocks">
              <span className="sd-wall-clock" id="sd-wall-time">
                --:--:-- น.
              </span>
              <span id="sd-all-time">รวม 00:00</span>
              <span>·</span>
              <span id="sd-slide-time">หน้านี้ 00:00</span>
            </span>
            <span className="script-notice" id="script-notice" />
          </div>
          <div className="script-drawer-actions">
            <button type="button" className="sd-btn" id="sd-aud-btn" title="ดูจำนวนน้องแต่ละหน้าแบบเต็ม (A)">
              ผู้ชม (A)
            </button>
            <button type="button" className="sd-btn" id="sd-font-dec" title="ลดขนาดตัวอักษร">
              A−
            </button>
            <button type="button" className="sd-btn" id="sd-font-inc" title="เพิ่มขนาดตัวอักษร">
              A+
            </button>
            <button
              type="button"
              className="sd-btn sd-teal"
              id="sd-popout-btn"
              title="แยกเป็นหน้าต่างวิทยากรสำหรับต่อ 2 จอ"
            >
              แยกหน้าต่าง 2 จอ ↗
            </button>
            <button type="button" className="sd-btn" id="sd-close-btn">
              ปิด (S / Esc)
            </button>
          </div>
        </div>
        <div className="sd-aud-bar" id="sd-aud-bar" aria-live="polite" />
        <div className="script-drawer-body" id="script-drawer-body" />
      </aside>
      <div
        className="modal-backdrop"
        id="code-modal"
        hidden
        role="dialog"
        aria-modal="true"
        aria-labelledby="code-modal-title"
      >
        <div className="code-dialog">
          <div className="code-dialog-head">
            <div className="code-dialog-title" id="code-modal-title">
              Code.ino
            </div>
            <div className="code-dialog-actions">
              <button type="button" className="dlg-btn dlg-btn-filled" id="code-save-btn">
                ดาวน์โหลด .ino
              </button>
              <button type="button" className="dlg-btn dlg-btn-tonal" id="code-copy-btn">
                คัดลอกโค้ด
              </button>
              <button type="button" className="dlg-btn dlg-btn-text" id="code-close-btn">
                ปิด (Esc)
              </button>
            </div>
          </div>
          <pre className="code-dialog-body" id="code-modal-body" />
        </div>
      </div>
      <div
        className="modal-backdrop"
        id="map-modal"
        hidden
        role="dialog"
        aria-modal="true"
        aria-label="สารบัญสไลด์ทั้งหมด"
      >
        <div className="map-dialog">
          <div className="map-dialog-head">
            <div className="map-dialog-title">
              สารบัญสไลด์ (<span id="slide-count">{count}</span> หน้า)
            </div>
            <form id="map-jump-form" className="map-jump-form" autoComplete="off">
              <label htmlFor="map-jump-input">ไปหน้า</label>
              <input
                id="map-jump-input"
                type="number"
                min="1"
                max={count}
                inputMode="numeric"
                placeholder={`1–${count}`}
              />
              <button type="submit" className="map-go-btn">
                ไป ↵
              </button>
            </form>
            {switchDeck && (
              <button type="button" className="dlg-btn dlg-btn-tonal" onClick={switchDeck.open}>
                {switchDeck.label}
              </button>
            )}
            <button type="button" className="dlg-btn dlg-btn-text" id="map-close-btn">
              ปิด (Esc)
            </button>
          </div>
          <div className="map-tabs" id="map-tabs" />
          <div className="map-body" id="map-grid" />
        </div>
      </div>
    </>
  );
}
