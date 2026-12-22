import { followSlide } from '../Playback.jsx';
// Uno Callouts
const unoLegend = document.getElementById('uno-legend'),
  unoSvg = document.getElementById('uno-photo-svg');
if (unoLegend && unoSvg) {
  const actPin = (n) => {
    unoLegend
      .querySelectorAll('li')
      .forEach((li) => li.classList.toggle('active', li.dataset.pinCallout === n));
    unoSvg
      .querySelectorAll('.callout-grp')
      .forEach((g) => g.classList.toggle('active', g.dataset.pinCallout === n));
  };
  unoLegend.addEventListener('click', (e) => {
    const li = e.target.closest('[data-pin-callout]');
    if (li) actPin(li.dataset.pinCallout);
  });
  unoSvg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-pin-callout]');
    if (g) actPin(g.dataset.pinCallout);
  });
}

// Generic Reveal Bars
document.querySelectorAll('[data-reveal]').forEach((bar) => {
  const btn = bar.querySelector('[data-reveal-btn]');
  if (btn)
    btn.addEventListener('click', () => {
      btn.textContent = bar.classList.toggle('shown') ? 'ซ่อน' : 'เฉลย';
    });
});

// IPO Signal Pulse (with visual button press, chip decision, glowing LED & sound waves)
const ipoBtn = document.getElementById('ipo-trigger-btn');
if (ipoBtn) {
  let timers = [];
  const resetIpo = () => {
    ['ipo-1', 'ipo-2', 'ipo-3'].forEach((id) =>
      document.getElementById(id)?.classList.remove('lit', 'lit-amber'),
    );
    ['ipo-arr-1', 'ipo-arr-2'].forEach((id) => document.getElementById(id)?.classList.remove('lit'));
    const cap = document.getElementById('ipo-btn-cap');
    if (cap) cap.setAttribute('y', '18');
    const cpu = document.getElementById('ipo-cpu-txt');
    if (cpu) {
      cpu.textContent = 'รอเช็ก...';
      cpu.setAttribute('fill', '#94a3b8');
    }
    const led = document.getElementById('ipo-led-dome');
    if (led) {
      led.setAttribute('fill', '#cbd5e1');
      led.setAttribute('stroke', '#64748b');
    }
    const wav = document.getElementById('ipo-sound-waves');
    if (wav) wav.setAttribute('opacity', '0');
    const s1 = document.getElementById('ipo-sub-1');
    if (s1) s1.textContent = 'รอรับสัญญาณจากนิ้วเรา';
    const s2 = document.getElementById('ipo-sub-2');
    if (s2) s2.textContent = 'ถ้ากดจริง → สั่งเปิดไฟ+เสียง';
    const s3 = document.getElementById('ipo-sub-3');
    if (s3) s3.textContent = 'ขา D8 เปิด LED · ขา D11 ร้องปี๊บ';
  };
  ipoBtn.addEventListener('click', () => {
    timers.forEach(clearTimeout);
    timers = [];
    resetIpo();
    const n1 = document.getElementById('ipo-1'),
      n2 = document.getElementById('ipo-2'),
      n3 = document.getElementById('ipo-3');
    const a1 = document.getElementById('ipo-arr-1'),
      a2 = document.getElementById('ipo-arr-2');
    n1.classList.add('lit');
    const cap = document.getElementById('ipo-btn-cap');
    if (cap) cap.setAttribute('y', '24');
    const s1 = document.getElementById('ipo-sub-1');
    if (s1) s1.textContent = 'นิ้วกดลงแล้ว! ส่งสัญญาณไปสมอง';
    timers.push(
      setTimeout(() => {
        a1.classList.add('lit');
        n2.classList.add('lit');
        const cpu = document.getElementById('ipo-cpu-txt');
        if (cpu) {
          cpu.textContent = 'กดจริง! → เปิด';
          cpu.setAttribute('fill', '#6ee7b7');
        }
        const s2 = document.getElementById('ipo-sub-2');
        if (s2) s2.textContent = 'เงื่อนไขเป็นจริง! สั่งงานออกเลย';
      }, 420),
    );
    timers.push(
      setTimeout(() => {
        a2.classList.add('lit');
        n3.classList.add('lit-amber');
        const led = document.getElementById('ipo-led-dome');
        if (led) {
          led.setAttribute('fill', '#fbbf24');
          led.setAttribute('stroke', '#d97706');
        }
        const wav = document.getElementById('ipo-sound-waves');
        if (wav) wav.setAttribute('opacity', '1');
        const s3 = document.getElementById('ipo-sub-3');
        if (s3) s3.textContent = 'ไฟ LED ติดสว่าง + ลำโพงร้องปี๊บ!';
      }, 900),
    );
    timers.push(setTimeout(resetIpo, 2800));
  });
}

// Circuit Open/Closed (Realistic LED + flowing dots)
const cktSim = document.getElementById('circuit-sim');
if (cktSim) {
  cktSim.querySelectorAll('[data-circuit-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.dataset.circuitMode === 'open';
      cktSim.querySelectorAll('[data-circuit-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('ckt-flow').style.display = open ? 'none' : '';
      document.getElementById('ckt-break').style.display = open ? '' : 'none';
      const rays = document.getElementById('ckt-led-rays');
      if (rays) rays.style.display = open ? 'none' : '';
      const okLbl = document.getElementById('ckt-ok-lbl');
      if (okLbl) okLbl.style.display = open ? 'none' : '';
      const dirLbl = document.getElementById('ckt-dir-lbl');
      if (dirLbl) {
        dirLbl.textContent = open
          ? 'วงจรขาด! กระแสไหลวนไม่ได้ → ไฟดับสนิท'
          : 'ไฟฟ้าไหลออกจาก D8 → ผ่าน 220 Ω → ผ่าน LED → วนกลับ GND';
        dirLbl.setAttribute('fill', open ? '#dc2626' : '#005f66');
      }
      const led = document.getElementById('ckt-led'),
        bulb = document.getElementById('ckt-led-bulb'),
        lbl = document.getElementById('ckt-led-label'),
        st = document.getElementById('circuit-status-text');
      led.classList.toggle('led-active', !open);
      bulb.setAttribute('fill', open ? '#e2e8f0' : '#fbbf24');
      bulb.setAttribute('stroke', open ? '#94a3b8' : '#d97706');
      lbl.textContent = open ? 'LED ดับ' : 'LED ติดสว่าง!';
      lbl.setAttribute('fill', open ? '#64748b' : '#d97706');
      st.textContent = open ? 'สาย GND หลุด · ทางกลับขาด → ไฟดับ' : 'วงจรครบ · ไฟไหลครบรอบ → LED ติด';
      st.style.color = open ? 'var(--danger)' : 'var(--emerald)';
    });
  });
}

// Breadboard Explorer
const bbExp = document.getElementById('bb-explorer'),
  bbStatus = document.getElementById('bb-status');
if (bbExp && bbStatus) {
  bbExp.addEventListener('click', (e) => {
    const hole = e.target.closest('.bb-hole');
    if (!hole) return;
    const row = hole.dataset.bbRow,
      side = hole.dataset.bbSide,
      col = hole.dataset.bbCol;
    bbExp.querySelectorAll('.bb-hole').forEach((h) => {
      h.classList.toggle('linked', h.dataset.bbRow === row && h.dataset.bbSide === side);
      h.classList.toggle('selected', h === hole);
    });
    bbStatus.textContent = `คลิกที่ ${col}${row} → เชื่อมถึงกันทั้งแถบ ${side === 'L' ? `a${row}–e${row}` : `f${row}–j${row}`} (ร่องกลางกั้นแยกจาก ${side === 'L' ? `f${row}` : `a${row}`})`;
  });
}

// Pull-Up Switch (Rubber-band analogy, NO misleading LED)
const puBtn = document.getElementById('pu-toggle-btn');
if (puBtn) {
  let pressed = false,
    turns = 0,
    titleTimer;
  const stage = puBtn.closest('.pullup-stage');
  const title = document.getElementById('pu-state-title');
  function drawButton(value) {
    if (value === pressed) return;
    pressed = value;
    // --pu-n only counts up, so the colour always runs from the node into the reading, both ways.
    stage.style.setProperty('--pu-n', ++turns);
    stage.classList.toggle('is-pressed', pressed); // class and style on an id: the presenter preview copies those
    document.getElementById('pu-sw-label').textContent = pressed ? 'กดปุ่ม' : 'ปล่อยปุ่ม';
    document.getElementById('pu-sw-sub').textContent = pressed ? 'D2 ต่อถึง GND แล้ว' : 'ทางลง GND ขาดอยู่';
    puBtn.textContent = pressed ? 'ปล่อยปุ่ม' : 'ลองกดปุ่ม';
    // The sentence changes when the reading does, not before it.
    clearTimeout(titleTimer);
    titleTimer = setTimeout(() => {
      title.textContent = pressed ? 'ตอนนี้:\nกดปุ่ม → อ่านได้ LOW' : 'ตอนนี้:\nปล่อยปุ่ม → อ่านได้ HIGH';
      title.classList.toggle('is-low', pressed);
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : pressed ? 340 : 200);
  }
  const slide = puBtn.closest('.autoplay');
  if (slide) followSlide(slide, 4500, (i) => drawButton(i % 2 === 1));
  else
    for (const el of [puBtn, document.getElementById('pu-plunger')]) {
      el.addEventListener('click', () => drawButton(!pressed));
    }
}
