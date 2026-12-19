import qrcode from 'qrcode-generator';
import { databaseURL } from './firebase-config.js';
import { companionUrl, getSession, isLive, lastStatus, setLive } from './sync.js';

const STATUS_ERRORS = {
  denied: 'ส่งไม่สำเร็จ: รหัสวิทยากรไม่ถูกต้อง เปิดใหม่ด้วย ?live=รหัสที่ถูกต้อง',
  network: 'ส่งไม่สำเร็จ: เชื่อมต่อ Firebase ไม่ได้ (เช็กเน็ต / ตัวบล็อกโฆษณา / เครือข่ายที่บล็อก firebasedatabase.app)',
};

function statusText(s) {
  if (!s) return 'กำลังส่งสไลด์ปัจจุบันไปยังมือถือทุกเครื่อง…';
  const time = new Date(s.at).toLocaleTimeString('th-TH');
  if (s.ok) return `✓ ส่งถึง Firebase แล้ว ${time}` + (s.slideId ? ` · หน้า ${s.slideId}` : '');
  return `✗ ${STATUS_ERRORS[s.error] || 'ส่งไม่สำเร็จ: ' + s.error} (${time})`;
}

function renderQrSvg(text) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  return qr.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
}

export function createQrOverlay({ onOpenAudience } = {}) {
  let lastUrl = '';

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop qr-backdrop';
  backdrop.id = 'qr-modal';
  backdrop.hidden = true;
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'QR มือถือสำหรับผู้ชม');
  backdrop.innerHTML = `
    <div class="qr-dialog">
      <div class="qr-dialog-head">
        <div class="qr-dialog-title">คู่มือบนมือถือ · สแกน QR</div>
        <button type="button" class="qr-close-btn" id="qr-close-btn">ปิด (Esc)</button>
      </div>
      <div class="qr-body">
        <div class="qr-code" id="qr-code"></div>
        <div class="qr-info">
          <div class="qr-row">
            <span>ลิงก์สำหรับมือถือ</span>
            <code class="qr-url" id="qr-url"></code>
          </div>
          <div class="qr-row">
            <span>รหัสห้อง</span>
            <strong class="qr-sid" id="qr-sid"></strong>
          </div>
          <div class="qr-note" id="qr-note" hidden></div>
          <button type="button" class="qr-live-btn" id="qr-live-btn"></button>
          <button type="button" class="qr-aud-btn" id="qr-aud-btn">ดูสถานะน้องแต่ละหน้า (A)</button>
          <p class="qr-hint" id="qr-hint"></p>
        </div>
      </div>
    </div>`;
  document.body.append(backdrop);

  const qrCodeEl = backdrop.querySelector('#qr-code');
  const urlEl = backdrop.querySelector('#qr-url');
  const sidEl = backdrop.querySelector('#qr-sid');
  const noteEl = backdrop.querySelector('#qr-note');
  const liveBtn = backdrop.querySelector('#qr-live-btn');
  const hintEl = backdrop.querySelector('#qr-hint');

  function refresh() {
    const { sid, key } = getSession();
    const url = companionUrl().href;
    if (url !== lastUrl) {
      lastUrl = url;
      qrCodeEl.innerHTML = renderQrSvg(url);
    }
    urlEl.textContent = url;
    sidEl.textContent = sid;

    const configured = Boolean(databaseURL);
    const live = isLive();

    noteEl.hidden = configured;
    noteEl.textContent = configured
      ? ''
      : 'ยังไม่ได้ตั้งค่า Firebase — ฟีเจอร์ Live จะใช้งานได้หลังจากตั้งค่า databaseURL แล้ว';

    liveBtn.disabled = !configured || (!key && !live);
    liveBtn.classList.toggle('is-on', live);
    liveBtn.textContent = live ? 'Live: เปิดอยู่ · กดเพื่อปิด' : 'Live: ปิดอยู่ · กดเพื่อเปิด';

    if (!key && !live) hintEl.textContent = 'เปิดด้วย ?live=รหัสวิทยากร';
    else if (!configured) hintEl.textContent = 'Live ปิดใช้งานชั่วคราวจนกว่าจะตั้งค่า Firebase';
    else if (live) hintEl.textContent = statusText(lastStatus());
    else hintEl.textContent = 'กดเปิด Live เพื่อให้มือถือซิงก์ตามสไลด์';
  }

  function open() {
    refresh();
    backdrop.hidden = false;
  }

  function close() {
    backdrop.hidden = true;
  }

  function isOpen() {
    return !backdrop.hidden;
  }

  function toggle() {
    if (backdrop.hidden) open();
    else close();
  }

  window.addEventListener('live-status', () => {
    if (!backdrop.hidden) refresh();
  });
  backdrop.querySelector('#qr-close-btn').addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  liveBtn.addEventListener('click', () => {
    setLive(!isLive());
    refresh();
  });
  const audBtn = backdrop.querySelector('#qr-aud-btn');
  if (audBtn && onOpenAudience) {
    audBtn.addEventListener('click', () => {
      close();
      onOpenAudience();
    });
  }

  return { element: backdrop, open, close, toggle, isOpen };
}
