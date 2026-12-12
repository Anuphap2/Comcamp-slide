// 2-Way Digital Twin Simulator (Consistent initial state + Directional Signal Bridge!)
const phoneSim = document.getElementById('phone-sim');
if (phoneSim) {
  let lightVal = 520,
    isShaded = false;
  let autoMode = true,
    ledOn = false,
    threshold = 400,
    brightness = 80,
    btnCount = 0;
  let hist = [
    510, 518, 525, 522, 515, 520, 528, 524, 519, 520, 516, 522, 526, 518, 521, 520, 519, 522, 520, 520,
  ];
  let bridgeTimer = null;
  const drawSpark = () => {
    const pts = hist
      .map((v, i) => `${Math.round((i * 260) / 19)},${Math.round(49 - (v * 43) / 1023)}`)
      .join(' ');
    const pl = document.getElementById('ph-spark-line');
    if (pl) pl.setAttribute('points', pts);
    const sl = document.getElementById('ph-spark-lbl');
    if (sl) sl.textContent = lightVal;
  };
  const flashBridge = (dir, msg) => {
    const br = document.getElementById('twin-bridge');
    const dEl = document.getElementById('tb-dir');
    const mEl = document.getElementById('sim-api-log');
    if (mEl && msg) mEl.textContent = msg;
    if (!br || !dEl) return;
    clearTimeout(bridgeTimer);
    br.classList.remove('dir-to-phone', 'dir-to-board');
    if (dir === 'to-phone') {
      br.classList.add('dir-to-phone');
      dEl.textContent = 'บอร์ด → มือถือ';
    } else if (dir === 'to-board') {
      br.classList.add('dir-to-board');
      dEl.textContent = 'มือถือ → บอร์ด';
    } else {
      dEl.textContent = 'บอร์ด ⇄ มือถือ';
    }
    if (dir) {
      bridgeTimer = setTimeout(() => {
        br.classList.remove('dir-to-phone', 'dir-to-board');
        dEl.textContent = 'บอร์ด ⇄ มือถือ';
      }, 1600);
    }
  };
  const renderPhone = (dir, msg) => {
    if (autoMode) {
      if (lightVal <= threshold - 50) ledOn = true;
      else if (lightVal >= threshold + 50) ledOn = false;
    }
    document.getElementById('sim-board-mode').textContent = autoMode
      ? 'โหมด: อัตโนมัติ (AUTO)'
      : 'โหมด: สั่งเอง (MANUAL)';
    document.getElementById('sim-board-light').textContent = 'แสง A0: ' + lightVal;
    document.getElementById('sim-board-th').textContent =
      'เปิด ≤ ' + (threshold - 50) + ' / ปิด ≥ ' + (threshold + 50);
    document.getElementById('sim-board-pwm').textContent = ledOn
      ? `ไฟ D7: เปิด ${brightness}%`
      : `ไฟ D7: ปิด (ตั้งไว้ ${brightness}%)`;
    document.getElementById('sim-hw-cnt').textContent = 'ส่งขึ้นมือถือ · กด ' + btnCount + ' ครั้ง';
    document.getElementById('ph-light-val').textContent = lightVal;
    document.getElementById('ph-btn-cnt').textContent = btnCount;
    const orb = document.getElementById('sim-led-orb'),
      halo = document.getElementById('sim-led-halo');
    const lbl = document.getElementById('sim-led-lbl'),
      wire = document.getElementById('sim-led-wire');
    const alpha = ledOn ? 0.2 + (brightness / 100) * 0.8 : 0;
    orb.setAttribute('fill', ledOn ? `rgba(251,191,36,${alpha.toFixed(2)})` : '#334155');
    orb.setAttribute('stroke', ledOn ? '#fde68a' : '#64748b');
    if (halo) halo.setAttribute('opacity', ledOn ? ((brightness / 100) * 0.48).toFixed(2) : '0');
    wire.classList.toggle('paused', !ledOn);
    lbl.textContent = ledOn ? `LED ติด ${brightness}% (D7)` : 'LED ดับอยู่ (D7)';
    lbl.setAttribute('fill', ledOn ? '#fde68a' : '#94a3b8');
    const mBtn = document.getElementById('ph-mode-btn'),
      lBtn = document.getElementById('ph-led-btn');
    mBtn.textContent = 'โหมด: ' + (autoMode ? 'AUTO' : 'MANUAL');
    mBtn.className = 'p-btn ' + (autoMode ? 'p-teal' : '');
    lBtn.textContent = 'LED: ' + (ledOn ? `เปิด ${brightness}%` : 'ปิดอยู่');
    lBtn.className = 'p-btn ' + (ledOn ? 'p-amber' : '');
    document.getElementById('ph-br-val').textContent = brightness + '%';
    document.getElementById('ph-th-val').textContent = threshold;
    drawSpark();
    if (msg) flashBridge(dir, msg);
  };
  document.getElementById('ph-mode-btn').addEventListener('click', () => {
    autoMode = !autoMode;
    renderPhone('to-board', `สลับเป็นโหมด ${autoMode ? 'AUTO (ตามแสง)' : 'MANUAL (สั่งเอง)'}`);
  });
  document.getElementById('ph-led-btn').addEventListener('click', () => {
    autoMode = false;
    ledOn = !ledOn;
    renderPhone('to-board', `สั่งจากมือถือ → ${ledOn ? 'เปิดไฟ ' + brightness + '%' : 'ปิดไฟ D7'}`);
  });
  document.getElementById('ph-br-slider').addEventListener('input', (e) => {
    brightness = Number(e.target.value);
    renderPhone('to-board', `หรี่ความสว่างหลอด D7 เป็น ${brightness}% (analogWrite)`);
  });
  document.getElementById('ph-th-slider').addEventListener('input', (e) => {
    threshold = Number(e.target.value);
    renderPhone(
      'to-board',
      autoMode
        ? 'เปิดเมื่อแสง ≤ ' + (threshold - 50) + ' · ปิดเมื่อ ≥ ' + (threshold + 50)
        : 'เลือก AUTO เพื่อให้ไฟตอบสนองต่อแสง',
    );
  });
  document.getElementById('sim-hw-btn')?.addEventListener('click', () => {
    btnCount++;
    autoMode = false;
    ledOn = !ledOn;
    renderPhone('to-phone', `กดปุ่ม D6 ครั้งที่ ${btnCount} → จอมือถืออัปเดตสถานะตามทันที!`);
  });
  document.getElementById('sim-shade-btn')?.addEventListener('click', () => {
    isShaded = !isShaded;
    lightVal = isShaded ? 210 + Math.floor(Math.random() * 45) : 510 + Math.floor(Math.random() * 45);
    hist.push(lightVal);
    hist.shift();
    document.getElementById('sim-shade-txt').textContent = isShaded ? 'เอามือออก (สว่าง)' : 'ลองเอามือบัง LDR';
    renderPhone('to-phone', `แสง A0 เปลี่ยนเป็น ${lightVal} → กราฟบนมือถืออัปเดตสด!`);
  });
  document.getElementById('ph-beep-btn').addEventListener('click', () => {
    const bo = document.getElementById('sim-buz-orb'),
      bl = document.getElementById('sim-buz-lbl');
    bo.setAttribute('stroke', '#f59e0b');
    bo.setAttribute('fill', '#7c2d12');
    bl.textContent = 'ปี๊บ! (ดังอยู่)';
    bl.setAttribute('fill', '#fbbf24');
    flashBridge('to-board', 'มือถือสั่งลำโพง Buzzer (D2) ร้องปี๊บสำเร็จ!');
    setTimeout(() => {
      bo.setAttribute('stroke', '#64748b');
      bo.setAttribute('fill', '#1e293b');
      bl.textContent = 'ลำโพงเงียบ (D2)';
      bl.setAttribute('fill', '#94a3b8');
    }, 900);
  });
  renderPhone(null, null);
}
