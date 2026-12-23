import { followSlide } from '../Playback.jsx';
// Standalone Analog LDR Simulator
const ldrSlider = document.getElementById('ldr-slider');
if (ldrSlider) {
  const updateLdr = (val) => {
    const v = Number(val);
    ldrSlider.value = v;
    document.getElementById('ldr-adc-val').textContent = v;
    document.getElementById('ldr-volt-val').textContent = ((v / 1023) * 5).toFixed(2) + ' V';
    document.getElementById('ldr-bar').style.width = Math.round((v / 1023) * 100) + '%';
    document.getElementById('ldr-svg-a0').textContent = 'A0 = ' + v;
    document.getElementById('ldr-rays').setAttribute('opacity', Math.max(0.12, (v - 100) / 850).toFixed(2));
    const tag = document.getElementById('ldr-env-tag');
    if (v < 350) tag.textContent = 'มืด / มือบัง';
    else if (v < 650) tag.textContent = 'สลัว / แสงบนโต๊ะ';
    else tag.textContent = 'สว่าง / ใต้โคมไฟ';
    document
      .querySelectorAll('[data-ldr-preset]')
      .forEach((b) => b.classList.toggle('active', Number(b.dataset.ldrPreset) === v));
  };
  const slide = ldrSlider.closest('.autoplay');
  if (slide) followSlide(slide, 4000, (i) => updateLdr([240, 500, 810, 500][i % 4]));
  ldrSlider.addEventListener('input', (e) => updateLdr(e.target.value));
  document
    .querySelectorAll('[data-ldr-preset]')
    .forEach((b) => b.addEventListener('click', () => updateLdr(b.dataset.ldrPreset)));
}

// Interactive RGB PWM Square-Wave Simulator
const pwmBtns = document.querySelectorAll('[data-pwm-preset]');
if (pwmBtns.length) {
  const pwmPresets = {
    dark: {
      r: 255,
      g: 110,
      b: 15,
      bg: 'rgb(255,110,15)',
      glow: '0 0 32px rgba(255,110,15,.85)',
    },
    dim: {
      r: 0,
      g: 140,
      b: 220,
      bg: 'rgb(0,140,220)',
      glow: '0 0 28px rgba(0,140,220,.65)',
    },
    bright: { r: 0, g: 0, b: 0, bg: '#e2e8f0', glow: 'none' },
  };
  const makeWave = (val, yBase, yHigh) => {
    const startX = 82,
      period = 78,
      cycles = 4;
    if (val <= 2) return `M${startX} ${yBase} H${startX + period * cycles}`;
    if (val >= 253) return `M${startX} ${yHigh} H${startX + period * cycles}`;
    const onW = Math.max(5, Math.round((val / 255) * period));
    let d = `M${startX} ${yBase}`;
    for (let i = 0; i < cycles; i++) {
      const x0 = startX + i * period;
      d += ` V${yHigh} H${x0 + onW} V${yBase} H${x0 + period}`;
    }
    return d;
  };
  const setPwm = (key) => {
    const p = pwmPresets[key] || pwmPresets.dim;
    pwmBtns.forEach((b) => b.classList.toggle('active', b.dataset.pwmPreset === key));
    const orb = document.getElementById('rgb-mood-orb');
    orb.style.background = p.bg;
    orb.style.boxShadow = p.glow;
    document.getElementById('rgb-mood-code').textContent = `R = ${p.r} · G = ${p.g} · B = ${p.b}`;
    document.getElementById('pwm-code-r').textContent = p.r;
    document.getElementById('pwm-code-g').textContent = p.g;
    document.getElementById('pwm-code-b').textContent = p.b;
    document.getElementById('pwm-pct-r').textContent = Math.round((p.r / 255) * 100) + '%';
    document.getElementById('pwm-pct-g').textContent = Math.round((p.g / 255) * 100) + '%';
    document.getElementById('pwm-pct-b').textContent = Math.round((p.b / 255) * 100) + '%';
    document.getElementById('pwm-wave-r').setAttribute('d', makeWave(p.r, 54, 24));
    document.getElementById('pwm-wave-g').setAttribute('d', makeWave(p.g, 122, 92));
    document.getElementById('pwm-wave-b').setAttribute('d', makeWave(p.b, 190, 160));
  };
  pwmBtns.forEach((b) => b.addEventListener('click', () => setPwm(b.dataset.pwmPreset)));
  const slide = pwmBtns[0].closest('.autoplay');
  if (slide) followSlide(slide, 5000, (i) => setPwm(['dark', 'dim', 'bright'][i % 3]));
  else setPwm('dim');
}

// Threshold Quiz Cards
document
  .querySelectorAll('[data-quiz-card]')
  .forEach((c) => c.addEventListener('click', () => c.classList.toggle('revealed')));

// Hysteresis Live Lab (Synced Left Graph + Right Panel!)
const hystSim = document.getElementById('hyst-sim');
if (hystSim) {
  let hystMode = 'single',
    jitterIdx = 0,
    jitterDir = 1;
  const jitterPts = [
    { x: 92, y: 150, v: 296 },
    { x: 158, y: 78, v: 305 },
    { x: 224, y: 142, v: 297 },
    { x: 290, y: 86, v: 304 },
    { x: 356, y: 158, v: 295 },
    { x: 422, y: 70, v: 306 },
    { x: 488, y: 134, v: 298 },
  ];
  const dualSteps = [
    { x: 92, y: 38, on: false, rule: 2 },
    { x: 196, y: 175, on: true, rule: 0 },
    { x: 300, y: 130, on: true, rule: 1 },
    { x: 404, y: 69, on: false, rule: 2 },
    { x: 508, y: 130, on: false, rule: 1 },
  ];
  const led = document.getElementById('hyst-led'),
    ledTxt = document.getElementById('hyst-led-txt');
  const setLed = (on) => {
    led.classList.toggle('on', on);
    ledTxt.textContent = on ? 'LED ติด!' : 'LED ดับ';
  };
  const selectDualStep = (i) => {
    const s = dualSteps[i];
    document
      .querySelectorAll('#hyst-stepper .step-pill')
      .forEach((p, idx) => p.classList.toggle('active', idx === i));
    document.getElementById('hyst-active-ring').setAttribute('cx', s.x);
    document.getElementById('hyst-active-ring').setAttribute('cy', s.y);
    // Trace, dots and LED strip stop at the chosen reading, so the next answer is not given away.
    document.getElementById('hyst-seen-line').setAttribute('width', s.x);
    document.getElementById('hyst-seen-strip').style.clipPath = `inset(0 ${i === 4 ? 0 : 514 - s.x}px 0 0)`;
    dualSteps.forEach((p, idx) => {
      const dot = document.getElementById(`hyst-pt-${idx}`);
      dot.classList.toggle('is-seen', idx <= i);
      dot.classList.toggle('is-on', idx <= i && p.on);
    });
    [0, 1, 2].forEach((n) => document.getElementById(`hyst-rule-${n}`).classList.toggle('is-match', n === s.rule));
    if (hystMode === 'dual') setLed(s.on);
  };
  const setMode = (mode) => {
    hystMode = mode;
    hystSim
      .querySelectorAll('[data-hyst-mode]')
      .forEach((b) => b.classList.toggle('active', b.dataset.hystMode === mode));
    const isDual = mode === 'dual';
    document.getElementById('hyst-dual-plot').style.display = isDual ? '' : 'none';
    document.getElementById('hyst-single-plot').style.display = isDual ? 'none' : '';
    document.getElementById('hyst-right-single').style.display = isDual ? 'none' : 'grid';
    document.getElementById('hyst-right-dual').style.display = isDual ? 'grid' : 'none';
    if (isDual) selectDualStep(2);
    else setLed(jitterPts[jitterIdx].v < 300);
  };
  hystSim
    .querySelectorAll('[data-hyst-mode]')
    .forEach((b) => b.addEventListener('click', () => setMode(b.dataset.hystMode)));
  document.getElementById('hyst-goto-dual')?.addEventListener('click', () => setMode('dual'));
  document.querySelectorAll('#hyst-stepper .step-pill').forEach((p) =>
    p.addEventListener('click', () => {
      setMode('dual');
      selectDualStep(Number(p.dataset.hstep));
    }),
  );
  const slide = hystSim.closest('.slide');
  if (slide.matches('.autoplay')) {
    document.getElementById('hyst-stepper').inert = true;
    followSlide(slide, 4500, (i) => {
      const phase = i % (dualSteps.length + 2);
      if (!phase) {
        jitterIdx = 0;
        setMode('single');
      }
      if (phase === 2) setMode('dual');
      if (phase >= 2) selectDualStep(phase - 2);
    });
  }
  let timer;
  function tick() {
    if (hystMode !== 'single') return;
    // Back and forth, so the marker never jumps across the plot.
    if (!jitterPts[jitterIdx + jitterDir]) jitterDir = -jitterDir;
    jitterIdx += jitterDir;
    const pt = jitterPts[jitterIdx],
      dot = document.getElementById('hyst-jitter-dot');
    dot.setAttribute('cx', pt.x);
    dot.setAttribute('cy', pt.y);
    const on = pt.v < 300;
    dot.classList.toggle('is-on', on);
    setLed(on);
  }
  // Badge must match the highlighted point from the first frame (296 < 300 = on).
  if (hystMode === 'single') setLed(jitterPts[jitterIdx].v < 300);
  slide.addEventListener('slideenter', () => {
    clearInterval(timer);
    if (hystMode === 'single') setLed(jitterPts[jitterIdx].v < 300);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(tick, 540);
  });
  slide.addEventListener('slideleave', () => clearInterval(timer));
}
