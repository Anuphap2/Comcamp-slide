import { bindCopy } from '../clipboard.js';

if (document.getElementById('copy-prompt-btn'))
  bindCopy(
    document.getElementById('copy-prompt-btn'),
    () => document.getElementById('ai-prompt-text').textContent,
    'เลือกข้อความแล้วกด Ctrl+C',
  );

// Step-to-Wire Highlighter on ALL Wiring Slides
document.querySelectorAll('[data-wire-slide]').forEach((container) => {
  const svg = container.querySelector('.wiring-art'),
    items = [...container.querySelectorAll('.wire-item')];
  if (!svg || !items.length) return;
  let locked = null;
  const focus = (step) => {
    if (!step) {
      svg.classList.remove('has-focus');
      svg.querySelectorAll('.diagram-net').forEach((n) => n.classList.remove('is-focus'));
      items.forEach((i) => i.classList.remove('active'));
      return;
    }
    svg.classList.add('has-focus');
    svg
      .querySelectorAll('.diagram-net')
      .forEach((n) => n.classList.toggle('is-focus', n.dataset.step === step));
    items.forEach((i) => i.classList.toggle('active', i.dataset.step === step));
  };
  items.forEach((item) => {
    const s = item.dataset.step;
    item.addEventListener('mouseenter', () => {
      if (!locked) focus(s);
    });
    item.addEventListener('mouseleave', () => {
      if (!locked) focus(null);
    });
    item.addEventListener('click', () => {
      locked = locked === s ? null : s;
      focus(locked);
    });
  });
});
