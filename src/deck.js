import { slides } from './lessons.js';
import { lessonParts } from './lessonParts.js';
import { createPresenter } from './presenter.js';
import { codeModal, openCodeModal, closeCodeModal, escapeHtml, hasSketch } from './code.js';
import { publishSlide, getSession } from './live/sync.js';
import { createQrOverlay } from './live/qr.js';
import { createAudienceTracker } from './live/audience.js';
import { landTurn, turnPage } from './pageTurn.js';

// 2. Slide engine, HUD, Presenter Mode & Slide Map

const progressBar = document.getElementById('deck-progress-bar');
const state = { index: 0, lastSlideChange: Date.now() };
let shown; // the slide on screen
let rehearsal;
const audience = createAudienceTracker({ slides, state, showSlide });
const { scriptDrawer, toggleScriptDrawer, openPresenterPopup, refreshPresenter } = createPresenter({
  state,
  showSlide,
  handleKeys,
  toggleMap: () => (mapModal.hidden ? openMapModal() : closeMapModal()),
  audience,
});
const qrOverlay = createQrOverlay({ onOpenAudience: () => audience.open() });

function showSlide(target, updateAddress = true) {
  landTurn();
  const next = Math.min(slides.length - 1, Math.max(0, target));
  if (slides[next] === shown) return;
  clearTimeout(rehearsal);
  const distance = next - state.index;
  if (distance) state.lastSlideChange = Date.now();
  state.index = next;
  if (updateAddress) history.replaceState(null, '', '#' + slides[next].id);
  turnPage(shown, slides[next], distance, arrive);
}

// Puts slide state.index on screen and tells everyone who follows the deck.
function arrive() {
  if (shown) {
    shown.dispatchEvent(new Event('slideleave'));
    shown.hidden = true;
    shown.classList.remove('scene-on');
  }
  const slide = (shown = slides[state.index]);
  slide.hidden = false;
  slide.classList.add('scene-on');
  slide.dispatchEvent(new Event('slideenter'));
  window.scrollTo(0, 0);
  if (progressBar) progressBar.style.width = ((state.index + 1) / slides.length) * 100 + '%';
  const hudCodeBtn = document.getElementById('hud-code-btn');
  if (hudCodeBtn) {
    const cf = slide.dataset.codeFile || '';
    hudCodeBtn.hidden = !cf;
    hudCodeBtn.dataset.openCode = cf;
  }
  refreshPresenter();
  publishSlide(state);
  audience.notify();
  rehearsal = setTimeout(rehearse, 1000, slides[state.index + 1]);
}

// The first layout of a page takes long enough to hold up a turn, so the next page has it unseen,
// once this one is still.
function rehearse(slide) {
  if (!slide) return;
  slide.hidden = false;
  slide.getBoundingClientRect();
  slide.hidden = true;
}

function fromHash() {
  const target = slides.findIndex((item) => location.hash === '#' + item.id);
  showSlide(target < 0 ? 0 : target, false);
}

// 4. Slide Map Drawer (G) — grouped by Day / LAB with direct slide-number jump
const mapModal = document.getElementById('map-modal');
const mapGrid = document.getElementById('map-grid');
const mapTabs = document.getElementById('map-tabs');
const mapJumpForm = document.getElementById('map-jump-form');
const mapJumpInput = document.getElementById('map-jump-input');

function groupSlides() {
  const used = new Set();
  const groups = [];
  lessonParts.forEach(([label, ids]) => {
    const idSet = new Set(ids);
    const items = slides
      .map((s, idx) => ({ s, idx }))
      .filter(({ s }) => idSet.has(s.id));
    if (items.length) {
      items.forEach(({ idx }) => used.add(idx));
      groups.push({ label, items });
    }
  });
  const rest = slides.map((s, idx) => ({ s, idx })).filter(({ idx }) => !used.has(idx));
  if (rest.length) groups.push({ label: 'สไลด์เพิ่มเติม', items: rest });
  return groups;
}

function renderMapCard({ s, idx }) {
  const h1El = s.querySelector('h1');
  const h1 = (h1El?.getAttribute('aria-label') || h1El?.textContent || s.id).replace(/\s+/g, ' ').trim();
  const act = (s.querySelector('.act-pill')?.textContent || s.dataset.act || '').trim();
  const kind = s.classList.contains('slide-quiz')
    ? 'quiz'
    : s.classList.contains('slide-lab')
      ? 'lab'
      : 'concept';
  const badge = kind === 'quiz' ? 'QUIZ' : kind === 'lab' ? 'LAB' : '';
  return `<button type="button" class="map-item map-kind-${kind}${idx === state.index ? ' current' : ''}" data-jump="${idx}"><small>${idx + 1} / ${slides.length}${badge ? ` · ${badge}` : ''}${act ? ` · ${escapeHtml(act)}` : ''}</small><strong>${escapeHtml(h1)}</strong></button>`;
}

function openMapModal() {
  const groups = groupSlides();
  if (mapTabs) {
    mapTabs.innerHTML = groups
      .map((g, gi) => `<button type="button" class="map-tab" data-scroll-group="mg-${gi}">${escapeHtml(g.label)} <small>${g.items[0].idx + 1}–${g.items[g.items.length - 1].idx + 1}</small></button>`)
      .join('');
  }
  mapGrid.innerHTML = groups
    .map(
      (g, gi) =>
        `<section class="map-group" id="mg-${gi}"><h3 class="map-group-title">${escapeHtml(g.label)} <span>หน้า ${g.items[0].idx + 1}–${g.items[g.items.length - 1].idx + 1}</span></h3><div class="map-grid">${g.items.map(renderMapCard).join('')}</div></section>`,
    )
    .join('');
  mapModal.hidden = false;
  if (mapJumpInput) {
    mapJumpInput.max = String(slides.length);
    mapJumpInput.value = '';
    setTimeout(() => mapJumpInput.focus(), 20);
  }
  const cur = mapGrid.querySelector('.map-item.current');
  if (cur) cur.scrollIntoView({ block: 'center' });
}
function closeMapModal() {
  mapModal.hidden = true;
}
if (mapJumpForm && mapJumpInput) {
  mapJumpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const num = Number(mapJumpInput.value);
    if (!Number.isFinite(num) || num < 1) return;
    closeMapModal();
    showSlide(Math.min(slides.length, Math.max(1, Math.round(num))) - 1);
  });
}
if (mapTabs) {
  mapTabs.addEventListener('click', (e) => {
    const t = e.target.closest('[data-scroll-group]');
    if (!t) return;
    const target = document.getElementById(t.dataset.scrollGroup);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
mapGrid.addEventListener('click', (e) => {
  const b = e.target.closest('[data-jump]');
  if (b) {
    closeMapModal();
    showSlide(Number(b.dataset.jump));
  }
});
document.getElementById('map-close-btn').addEventListener('click', closeMapModal);
mapModal.addEventListener('click', (e) => {
  if (e.target === mapModal) closeMapModal();
});
document.getElementById('hud-map-btn').addEventListener('click', openMapModal);
document.getElementById('hud-prev-btn').addEventListener('click', () => showSlide(state.index - 1));
document.getElementById('hud-next-btn').addEventListener('click', () => showSlide(state.index + 1));
document.getElementById('hud-pres-btn').addEventListener('click', () => toggleScriptDrawer());
document.getElementById('hud-fs-btn').addEventListener('click', () => toggleFullScreen());
document.getElementById('hud-qr-btn')?.addEventListener('click', () => qrOverlay.toggle());

// 5. Interactive Teaching Demos
const wStart = document.getElementById('welcome-start-btn');
if (wStart) wStart.addEventListener('click', () => showSlide(1));
const wMap = document.getElementById('welcome-map-btn');
if (wMap) wMap.addEventListener('click', openMapModal);
const wPres = document.getElementById('welcome-pres-btn');
if (wPres) wPres.addEventListener('click', openPresenterPopup);

function toggleFullScreen() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else if (document.fullscreenEnabled) document.documentElement.requestFullscreen().catch(() => {});
}

// After a mouse or touch click, give the keys back to the deck. Keyboard users keep their focus.
function releaseFocus(event) {
  const control = event.target.closest?.('.slide :is(button, a, [role="button"], input[type="range"])');
  if (control && control === document.activeElement) control.blur();
}
document.addEventListener('click', (event) => {
  if (event.detail > 0) releaseFocus(event);
});
// A slider dragged off its track ends without a click on it.
for (const type of ['pointerup', 'pointercancel']) {
  document.addEventListener(type, () => {
    const active = document.activeElement;
    if (active?.matches('.slide input[type="range"]')) active.blur();
  });
}

function handleKeys(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  landTurn(); // what the key opens must not come up under a moving page
  const key = event.key,
    code = event.code || '';
  if (key === 'Escape') {
    if (!codeModal.hidden) {
      closeCodeModal();
      return;
    }
    if (qrOverlay.isOpen()) {
      qrOverlay.close();
      return;
    }
    if (audience.isOpen()) {
      audience.close();
      return;
    }
    if (!mapModal.hidden) {
      closeMapModal();
      return;
    }
    if (scriptDrawer && !scriptDrawer.hidden) {
      toggleScriptDrawer(false);
      return;
    }
  }
  if (!codeModal.hidden || !mapModal.hidden) return;
  const target = event.target;
  if (target?.matches?.('input[type="range"]')) {
    if (/^(Arrow|Home$|End$)/.test(key)) return;
  } else if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName)) return;
  if ((key.toLowerCase() === 'q' || key === 'ๆ' || code === 'KeyQ') && !event.repeat) {
    audience.close();
    qrOverlay.toggle();
    return;
  }
  if ((key.toLowerCase() === 'a' || key === 'ฟ' || code === 'KeyA') && !event.repeat) {
    qrOverlay.close();
    audience.toggle();
    return;
  }
  if (qrOverlay.isOpen() || audience.isOpen()) return;
  if (key === ' ' || key === 'Enter') {
    if (target?.tagName === 'BUTTON') return;
    const link = target?.closest?.('a[href]');
    if (link && key === 'Enter') return;
    const control = link || target?.closest?.('[role="button"]');
    if (control) {
      event.preventDefault();
      if (!event.repeat) control.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      return;
    }
  }
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(key)) {
    event.preventDefault();
    showSlide(state.index + (key === ' ' && event.shiftKey ? -1 : 1));
  } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(key)) {
    event.preventDefault();
    showSlide(state.index - 1);
  } else if (key === 'Home' || key === 'End') {
    event.preventDefault();
    showSlide(key === 'Home' ? 0 : slides.length - 1);
  } else if ((key.toLowerCase() === 's' || code === 'KeyS') && !event.repeat) toggleScriptDrawer();
  else if ((key.toLowerCase() === 'p' || code === 'KeyP') && !event.repeat) openPresenterPopup();
  else if (
    (key.toLowerCase() === 'f' || code === 'KeyF') &&
    !event.repeat &&
    event.currentTarget === document
  )
    toggleFullScreen();
  else if ((key.toLowerCase() === 'c' || code === 'KeyC') && !event.repeat) {
    const cf = slides[state.index].dataset.codeFile;
    if (cf) openCodeModal(cf);
  } else if ((key.toLowerCase() === 'g' || code === 'KeyG') && !event.repeat) openMapModal();
}

document.addEventListener('keydown', handleKeys);
window.addEventListener('hashchange', fromHash);
function hideMissingCode() {
  for (const slide of slides) {
    if (slide.dataset.codeFile && !hasSketch(slide.dataset.codeFile)) delete slide.dataset.codeFile;
    for (const button of slide.querySelectorAll('[data-open-code]')) {
      button.hidden = !hasSketch(button.dataset.openCode);
    }
  }
}

export function startDeck() {
  hideMissingCode();
  getSession();
  fromHash();
}
