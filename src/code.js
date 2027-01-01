import { bindCopy } from './clipboard.js';

export const codeModal = document.getElementById('code-modal');

export function getSketch(filename) {
  const name = filename.replace(/\.ino$/, '');
  return require('../sketches/' + name + '/' + name + '.ino');
}

// Archived decks still name sketches that were deleted; the bundled require throws for those.
export function hasSketch(filename) {
  try {
    return Boolean(getSketch(filename));
  } catch {
    return false;
  }
}

const codeModalTitle = document.getElementById('code-modal-title');
const codeModalBody = document.getElementById('code-modal-body');
const codeCopyBtn = document.getElementById('code-copy-btn');
let currentCodeRaw = '';

export function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function highlightCpp(code) {
  return code
    .split('\n')
    .map((line, i) => {
      let esc = escapeHtml(line),
        cm = '';
      const cmIdx = esc.indexOf('//');
      if (cmIdx >= 0 && !esc.slice(0, cmIdx).includes('http:')) {
        cm = '<span class="cm">' + esc.slice(cmIdx) + '</span>';
        esc = esc.slice(0, cmIdx);
      }
      esc = esc.replace(/(".*?")/g, '<span class="str">$1</span>');
      esc = esc.replace(
        /\b(const|int|float|bool|void|unsigned|long|char|byte|uint8_t|static|if|else|while|for|switch|case|break|return|true|false|#include|#define|#if|#elif|#else|#endif|PROGMEM|enum|String|Servo|LiquidCrystal_I2C|MFRC522|Keypad|DHT|ESP8266WebServer|ESP8266HTTPUpdateServer)\b/g,
        '<span class="kw">$1</span>',
      );
      esc = esc.replace(
        /\b(pinMode|digitalWrite|digitalRead|analogRead|analogWrite|tone|noTone|delay|delayMicroseconds|millis|map|min|constrain|isnan|Serial|WiFi|SPI|Wire|lcd|rfid|doorServo|curtainServo|keypad|climate|web|otaUpdater|chirp|printLine|moveDoor|setCurtain)\b/g,
        '<span class="fn">$1</span>',
      );
      return (
        '<div class="code-line"><span class="code-ln">' +
        (i + 1) +
        '</span><span>' +
        esc +
        cm +
        '</span></div>'
      );
    })
    .join('');
}

export function openCodeModal(filename) {
  if (!filename || !filename.endsWith('.ino')) return;
  currentCodeRaw = getSketch(filename);
  codeModalTitle.textContent = filename;
  codeModalBody.innerHTML = highlightCpp(currentCodeRaw);
  codeCopyBtn.textContent = 'คัดลอกโค้ด';
  codeModal.hidden = false;
}
export function closeCodeModal() {
  codeModal.hidden = true;
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-code]');
  if (trigger && trigger.dataset.openCode) openCodeModal(trigger.dataset.openCode);
});
document.getElementById('code-close-btn').addEventListener('click', closeCodeModal);
codeModal.addEventListener('click', (e) => {
  if (e.target === codeModal) closeCodeModal();
});
document.getElementById('code-save-btn').addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([currentCodeRaw], { type: 'text/plain;charset=utf-8' }));
  link.download = codeModalTitle.textContent;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

bindCopy(codeCopyBtn, () => currentCodeRaw, 'ใช้ปุ่มดาวน์โหลด .ino');
