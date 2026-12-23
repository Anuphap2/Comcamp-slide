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
  const $ = (id) => document.getElementById(id);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  // Same points as slides/hysteresis.jsx.
  const shaky = [[92, 150], [158, 78], [224, 142], [290, 86], [356, 158], [422, 70], [488, 134]];
  const steady = [[92, 38], [196, 175], [300, 130], [404, 69], [508, 130]];
  let hystMode = 'single',
    dualX = steady[0][0],
    stopTravel = () => {},
    restart,
    settled;

  const yAt = (points, x) => {
    const found = points.findIndex((p) => p[0] >= x);
    const i = found < 0 ? points.length - 1 : Math.max(1, found);
    const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  };
  const led = $('hyst-led'),
    ledTxt = $('hyst-led-txt');
  const setLed = (on) => {
    const text = on ? 'LED ติด!' : 'LED ดับ';
    if (ledTxt.textContent === text) return;
    led.classList.toggle('on', on);
    ledTxt.textContent = text;
  };

  // Move along the trace from x0 to x1. The movement is WAAPI, so the DOM (and the presenter's copy
  // of it) changes only when `onX` finds something to switch: a limit crossed or a reading passed.
  function travel({ points, x0, x1, parts, duration, delay = 0, easing = 'linear', onX, onEnd }) {
    stopTravel();
    if (still.matches || x0 === x1) {
      onX(x1);
      onEnd?.();
      return;
    }
    const inner = points.map((p) => p[0]).filter((x) => x > Math.min(x0, x1) && x < Math.max(x0, x1));
    const stops = [x0, ...(x1 < x0 ? inner.reverse() : inner), x1];
    const timing = { duration, delay, easing, fill: 'backwards' };
    const anims = parts.map(([el, frame]) =>
      el.animate(stops.map((x) => ({ ...frame(x, yAt(points, x)), offset: (x - x0) / (x1 - x0) })), timing),
    );
    let raf;
    const follow = () => {
      const p = anims[0].effect.getComputedTiming().progress;
      if (p !== null) onX(x0 + (x1 - x0) * p);
      raf = requestAnimationFrame(follow);
    };
    onX(x0);
    follow();
    stopTravel = () => {
      cancelAnimationFrame(raf);
      anims.forEach((a) => a.cancel());
      stopTravel = () => {};
    };
    anims[0].onfinish = () => {
      stopTravel();
      onX(x1);
      onEnd?.();
    };
  }

  // One limit: sweep the shaky trace; the light flips each time the marker crosses 300 (y = 118).
  const jitter = $('hyst-jitter-dot'),
    beam = $('hyst-beam');
  const showSingle = (x) => {
    const on = yAt(shaky, x) > 118;
    if (jitter.classList.contains('is-on') !== on) jitter.classList.toggle('is-on', on);
    setLed(on);
    // Base position for the presenter's copy, which does not run the animation.
    const [px, py] = shaky.findLast((p) => p[0] <= x + 0.01) ?? shaky[0];
    if (Number(jitter.getAttribute('cx')) !== px) {
      jitter.setAttribute('cx', px);
      jitter.setAttribute('cy', py);
    }
  };
  const sweep = () => {
    clearTimeout(restart);
    travel({
      points: shaky,
      x0: 92,
      x1: 488,
      duration: 3300,
      parts: [
        [jitter, (x, y) => ({ cx: `${x}px`, cy: `${y}px` })],
        [beam, (x, y) => ({ x: `${x - 1}px`, y: `${y}px`, height: `${216 - y}px` })],
      ],
      onX: showSingle,
      onEnd: () => (restart = setTimeout(() => hystMode === 'single' && sweep(), 700)),
    });
  };

  // Two limits: on below 300 (y = 160), off above 400 (y = 84), unchanged in between.
  const ring = $('hyst-active-ring'),
    seenLine = $('hyst-seen-line'),
    seenStrip = $('hyst-seen-strip');
  const [onAt, offAt] = [184.6, 378.4];
  // The LED strip ends level with the marker, so it changes colour exactly when the lamp does.
  // Only on the way to the last reading does it run on, to fill the bar.
  const stripEnd = [[92, 92], [404, 404], [508, 540]];
  const labels = [0, 1, 2].map((n) => {
    const el = $(`hyst-seen-label-${n}`);
    return [el, Number(el.getAttribute('x')) + 22]; // where the word ends
  });
  const strip = (x) => ({ clipPath: `inset(0 ${540 - yAt(stripEnd, x)}px 0 0)` });
  const showDual = (x) => {
    const y = yAt(steady, x);
    const lit = (at) => at >= onAt && at < offAt;
    steady.forEach(([px], i) => {
      const dot = $(`hyst-pt-${i}`),
        seen = px <= x + 0.01;
      if (dot.classList.contains('is-seen') === seen) return;
      dot.classList.toggle('is-seen', seen);
      dot.classList.toggle('is-on', seen && lit(px));
    });
    // A word shows only once the strip has room for all of it.
    const end = yAt(stripEnd, x);
    labels.forEach(([el, needs]) => el.classList.toggle('is-cut', end < needs));
    const rule = y >= 160 ? 0 : y <= 84 ? 2 : 1;
    [0, 1, 2].forEach((n) => {
      const li = $(`hyst-rule-${n}`);
      if (li.classList.contains('is-match') !== (n === rule)) li.classList.toggle('is-match', n === rule);
    });
    if (hystMode === 'dual') setLed(lit(x));
  };
  // `from` is where the marker is now, so a click in mid-move carries on from there.
  const selectDualStep = (i, delay = 0, from = parseFloat(getComputedStyle(ring).cx)) => {
    const x0 = from,
      [x1, y1] = steady[i];
    dualX = x1;
    document
      .querySelectorAll('#hyst-stepper .step-pill')
      .forEach((p, idx) => p.classList.toggle('active', idx === i));
    $('hyst-same').classList.remove('is-shown');
    ring.setAttribute('cx', x1);
    ring.setAttribute('cy', y1);
    seenLine.setAttribute('width', x1);
    seenStrip.style.clipPath = strip(x1).clipPath;
    travel({
      points: steady,
      x0,
      x1,
      delay,
      duration: 380 + 1.6 * Math.abs(x1 - x0),
      easing: 'cubic-bezier(0.35, 0, 0.15, 1)',
      parts: [
        [ring, (x, y) => ({ cx: `${x}px`, cy: `${y}px` })],
        [seenLine, (x) => ({ width: `${x}px` })],
        [seenStrip, strip],
      ],
      onX: showDual,
      onEnd: () => $('hyst-same').classList.toggle('is-shown', i === 4),
    });
  };

  const setMode = (mode) => {
    if (mode === hystMode) return;
    hystMode = mode;
    stopTravel();
    clearTimeout(restart);
    hystSim
      .querySelectorAll('[data-hyst-mode]')
      .forEach((b) => b.classList.toggle('active', b.dataset.hystMode === mode));
    const isDual = mode === 'dual';
    $('hyst-dual-plot').style.display = isDual ? '' : 'none';
    $('hyst-single-plot').style.display = isDual ? 'none' : '';
    $('hyst-right-single').style.display = isDual ? 'none' : 'grid';
    $('hyst-right-dual').style.display = isDual ? 'grid' : 'none';
    // The split plays once; the class goes again so later copies in the presenter do not replay it.
    const stage = hystSim.closest('.hy-stage');
    stage.classList.add('has-switched');
    clearTimeout(settled);
    settled = setTimeout(() => stage.classList.remove('has-switched'), 700);
    // The limits part first, then the reading runs from the start.
    if (isDual) selectDualStep(2, 420, steady[0][0]);
    else sweep();
  };
  hystSim
    .querySelectorAll('[data-hyst-mode]')
    .forEach((b) => b.addEventListener('click', () => setMode(b.dataset.hystMode)));
  $('hyst-goto-dual')?.addEventListener('click', () => setMode('dual'));
  document
    .querySelectorAll('#hyst-stepper .step-pill')
    .forEach((p) =>
      p.addEventListener('click', () => {
        setMode('dual');
        selectDualStep(Number(p.dataset.hstep));
      }),
    );
  const slide = hystSim.closest('.slide');
  if (slide.matches('.autoplay')) {
    $('hyst-stepper').inert = true;
    followSlide(slide, 4500, (i) => {
      const phase = i % (steady.length + 2);
      if (!phase) setMode('single');
      if (phase === 2) setMode('dual');
      if (phase >= 2) selectDualStep(phase - 2);
    });
  }
  // Badge must match the marker from the first frame (296 < 300 = on).
  showSingle(92);
  slide.addEventListener('slideenter', () => {
    if (hystMode === 'single') sweep();
  });
  slide.addEventListener('slideleave', () => {
    clearTimeout(restart);
    stopTravel();
    if (hystMode === 'dual') showDual(dualX); // left mid-move: settle on the chosen reading
  });
}
