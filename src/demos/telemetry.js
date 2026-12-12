// Keep desk 1 identical in both trials so the class must use the other readings.
const lightTrials = [
  { clear: 520, shaded: 240 },
  { clear: 466, shaded: 210 },
  { clear: 800, shaded: 370 },
  { clear: 320, shaded: 145 },
];

const readings = Array.from(document.querySelectorAll('#wall-sim .wall-card'), (card) => {
  const bar = card.querySelector('.wall-bar-fill');
  const label = card.querySelector('.wall-foot strong');
  return { card, bar, label };
});

function compareDesks(count, message) {
  readings.forEach(({ card, bar, label }, index) => {
    const { clear, shaded } = lightTrials[index];
    const level = index < count ? shaded : clear;
    bar.style.width = (level / 1023) * 100 + '%';
    label.textContent = 'A0 · ' + clear + ' → ' + level;
    card.classList.toggle('flash', index < count);
  });
  document.getElementById('wall-api-log').textContent = message;
}

function resetReadings() {
  compareDesks(0, 'จดค่า A0 เริ่มต้นของแต่ละทีม แล้วทายว่าโต๊ะไหนจะเปลี่ยนบ้าง');
}
resetReadings();
document.getElementById('wall-reset').onclick = resetReadings;
document.getElementById('wall-push-t1').onclick = () =>
  compareDesks(1, 'โต๊ะ 1 ลดจาก 520 เหลือ 240 ลองตรวจว่ามีอะไรบังจุดวัดหรือเปล่า');
document.getElementById('wall-push-all').onclick = () =>
  compareDesks(readings.length, 'โต๊ะ 1 เหลือ 240 เหมือนตอนหนังสือบัง คราวนี้ทุกโต๊ะลดลงด้วย ลองตรวจแสงในห้อง');
