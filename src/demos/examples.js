// Interactive 4 Everyday Smart Devices Stage
const mythList = document.getElementById('myth-list');
const mythActionBtn = document.getElementById('myth-action-btn');
if (mythList && mythActionBtn) {
  let curMyth = 1,
    m1Dark = false,
    m2Stable = false,
    m2Timer = null,
    m2Blink = false,
    m3LedOn = false;
  const mythMeta = {
    1: {
      pill: '01 / 04 · ไฟถนน & เซนเซอร์อัตโนมัติ',
      chip: 'ตอนกลางวัน · ไฟถนนปิด',
      teaser: 'เราจะสร้างระบบรับรู้ปุ่ม แสง และอุณหภูมิแบบนี้เองใน LAB 1–3',
      btn: 'ลองเปลี่ยนเป็นตอนเย็น',
    },
    2: {
      pill: '02 / 04 · แอร์ห้องนอน 25°C',
      chip: 'แบบ 1 เกณฑ์: ตัด–ต่อรัว!',
      teaser: 'เราจะเรียนรู้กติกา 2 เกณฑ์ (Hysteresis) ให้ระบบนิ่งใน LAB 4',
      btn: 'ดูวิธีแบบแอร์บ้าน (2 เกณฑ์)',
    },
    3: {
      pill: '03 / 04 · หลอดไฟ Smart Home',
      chip: 'สวิตช์ ↔ มือถือ ซิงก์ตรงกัน',
      teaser: 'เราจะทำระบบซิงก์ปุ่มจริงกับมือถือ 2 ทางใน LAB 5–6',
      btn: 'ลองกดสวิตช์ / มือถือ',
    },
    4: {
      pill: '04 / 04 · จอเช็กอากาศหลายจุด',
      chip: 'รวมข้อมูลหลายจุดขึ้นจอเดียว',
      teaser: 'ดูวิธีส่งค่าทุกโต๊ะขึ้นจอใหญ่และ Google Sheets ในภาคเสริม',
      btn: 'อัปเดตค่าจากทุกจุด',
    },
  };
  const tickAcFlicker = () => {
    if (m2Stable) return;
    m2Blink = !m2Blink;
    document.getElementById('m2-led')?.setAttribute('fill', m2Blink ? '#10b981' : '#ef4444');
    const lbl = document.getElementById('m2-ac-lbl');
    if (lbl) lbl.textContent = m2Blink ? 'แอร์ติด! (25.1°C)' : 'แอร์ตัด! (24.9°C)';
    const wind = document.getElementById('m2-wind');
    if (wind) wind.setAttribute('opacity', m2Blink ? '1' : '0.15');
  };
  const renderM2 = () => {
    clearInterval(m2Timer);
    const t = document.getElementById('m2-mode-title'),
      s = document.getElementById('m2-mode-sub'),
      h = document.getElementById('m2-mode-hint');
    if (!m2Stable) {
      if (t) {
        t.textContent = 'ถ้าใช้เกณฑ์เดียวเป๊ะ (25.0°C): 24.9°C ตัด · 25.1°C เปิดรัว!';
        t.setAttribute('fill', '#fca5a5');
      }
      if (s) s.textContent = 'คอมเพรสเซอร์กระชากติด–ดับทุกวินาที → ทั้งน่ารำคาญและพังไว';
      if (h) {
        h.textContent = 'ลองกดปุ่มด้านล่าง เพื่อดูวิธีแก้แบบแอร์บ้านจริง (2 เกณฑ์) →';
        h.setAttribute('fill', '#fbbf24');
      }
      document.getElementById('myth-status-chip').textContent = 'แบบ 1 เกณฑ์: ตัด–ต่อรัว!';
      mythActionBtn.textContent = 'ดูวิธีแบบแอร์บ้าน (2 เกณฑ์)';
      tickAcFlicker();
      m2Timer = setInterval(tickAcFlicker, 450);
    } else {
      document.getElementById('m2-led')?.setAttribute('fill', '#10b981');
      const lbl = document.getElementById('m2-ac-lbl');
      if (lbl) lbl.textContent = 'ทำงานนิ่ง (24–26°C)';
      document.getElementById('m2-wind')?.setAttribute('opacity', '1');
      if (t) {
        t.textContent = 'แบบแอร์บ้าน (2 เกณฑ์): เย็นถึง 24°C ค่อยตัด · ร้อนถึง 26°C ค่อยเปิดใหม่';
        t.setAttribute('fill', '#6ee7b7');
      }
      if (s) s.textContent = 'ช่วง 24–26°C ให้เครื่องคงสถานะเดิมไว้ → ทำงานนิ่ง เงียบ และประหยัดไฟ';
      if (h) {
        h.textContent = 'หลักการนี้เรียกว่า Hysteresis — เดี๋ยวเราเขียนเองใน LAB 4!';
        h.setAttribute('fill', '#7dd3fc');
      }
      document.getElementById('myth-status-chip').textContent = 'แบบ 2 เกณฑ์: นิ่งสนิท!';
      mythActionBtn.textContent = 'กลับไปดูแบบ 1 เกณฑ์';
    }
  };
  const selectMyth = (n) => {
    curMyth = Number(n);
    mythList
      .querySelectorAll('.myth-btn')
      .forEach((b) => b.classList.toggle('active', Number(b.dataset.myth) === curMyth));
    [1, 2, 3, 4].forEach((i) => {
      const el = document.getElementById('myth-svg-' + i);
      if (el) el.style.display = i === curMyth ? '' : 'none';
    });
    const m = mythMeta[curMyth];
    document.getElementById('myth-pill').textContent = m.pill;
    document.getElementById('myth-status-chip').textContent = m.chip;
    document.getElementById('myth-teaser').textContent = m.teaser;
    mythActionBtn.textContent = m.btn;
    clearInterval(m2Timer);
    if (curMyth === 2) {
      m2Stable = false;
      renderM2();
    }
  };
  mythList.addEventListener('click', (e) => {
    const b = e.target.closest('.myth-btn');
    if (b) selectMyth(b.dataset.myth);
  });
  mythActionBtn.addEventListener('click', () => {
    if (curMyth === 1) {
      m1Dark = !m1Dark;
      document.getElementById('m1-sky')?.setAttribute('fill', m1Dark ? '#091322' : '#1e3a5f');
      document.getElementById('m1-celestial')?.setAttribute('fill', m1Dark ? '#e2e8f0' : '#fbbf24');
      document.getElementById('m1-time-lbl').textContent = m1Dark ? 'ตอนเย็น (ฟ้ามืด)' : 'กลางวัน (สว่าง)';
      document.getElementById('m1-beam')?.setAttribute('opacity', m1Dark ? '0.95' : '0');
      document.getElementById('m1-bulb')?.setAttribute('fill', m1Dark ? '#fef08a' : '#334155');
      document.getElementById('m1-adc').textContent = m1Dark ? 'ตัวรับแสง: 210' : 'ตัวรับแสง: 820';
      document.getElementById('m1-action').textContent = m1Dark
        ? 'มืดแล้ว → เปิดไฟอัตโนมัติ!'
        : 'สว่างพอ → ปิดไฟประหยัด';
      document.getElementById('m1-action')?.setAttribute('fill', m1Dark ? '#fde68a' : '#94a3b8');
      document.getElementById('myth-status-chip').textContent = m1Dark
        ? 'ฟ้ามืดแล้ว · ไฟถนนเปิดเอง!'
        : 'ตอนกลางวัน · ไฟถนนปิด';
      mythActionBtn.textContent = m1Dark ? 'กลับเป็นกลางวัน' : 'ลองเปลี่ยนเป็นตอนเย็น';
    } else if (curMyth === 2) {
      m2Stable = !m2Stable;
      renderM2();
    } else if (curMyth === 3) {
      m3LedOn = !m3LedOn;
      document.getElementById('m3-halo')?.setAttribute('opacity', m3LedOn ? '0.42' : '0');
      const led = document.getElementById('m3-led');
      if (led) {
        led.setAttribute('fill', m3LedOn ? '#fbbf24' : '#334155');
        led.setAttribute('stroke', m3LedOn ? '#fde68a' : '#64748b');
      }
      const ll = document.getElementById('m3-light-lbl');
      if (ll) {
        ll.textContent = m3LedOn ? 'ไฟห้อง: เปิดสว่าง!' : 'ไฟห้อง: ปิดอยู่';
        ll.setAttribute('fill', m3LedOn ? '#fde68a' : '#94a3b8');
      }
      const sw = document.getElementById('m3-sw'),
        swt = document.getElementById('m3-sw-txt');
      if (sw) sw.setAttribute('fill', m3LedOn ? '#00878f' : '#1e293b');
      if (swt) {
        swt.textContent = m3LedOn ? 'ON' : 'OFF';
        swt.setAttribute('fill', m3LedOn ? '#fff' : '#7dd3fc');
      }
      const pb = document.getElementById('m3-pbtn'),
        pt = document.getElementById('m3-ptxt');
      if (pb) pb.setAttribute('fill', m3LedOn ? '#ea580c' : '#1e293b');
      if (pt) pt.textContent = m3LedOn ? 'ไฟ: เปิดอยู่' : 'ไฟ: ปิดอยู่';
      document.getElementById('myth-status-chip').textContent = m3LedOn
        ? 'สวิตช์และมือถือเปลี่ยนเป็น ON พร้อมกัน!'
        : 'ซิงก์เป็น OFF ทั้งสองฝั่ง';
    } else if (curMyth === 4) {
      [1, 2, 3, 4].forEach((i) => {
        const t = (25.5 + Math.random() * 5.2).toFixed(1);
        const el = document.getElementById('m4-t' + i);
        if (el) el.textContent = t + '°C';
        const r = document.querySelector('#m4-c' + i + ' rect');
        if (r) {
          r.setAttribute('stroke', '#10b981');
          setTimeout(() => r.setAttribute('stroke', '#223c5e'), 650);
        }
      });
      const lg = document.getElementById('m4-log');
      if (lg) {
        lg.textContent = 'อัปเดตค่าจากทั้ง 4 จุดขึ้นจอเดียว + บันทึกลง Google Sheets เรียบร้อย!';
        lg.setAttribute('fill', '#6ee7b7');
      }
      document.getElementById('myth-status-chip').textContent = 'เห็นภาพรวมทุกจุดพร้อมกัน!';
    }
  });
  const slide = mythList.closest('.slide');
  slide.addEventListener('slideleave', () => clearInterval(m2Timer));
  slide.addEventListener('slideenter', () => {
    if (curMyth === 2) renderM2();
  });
  selectMyth(1);
}
