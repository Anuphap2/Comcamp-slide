import { slides } from './lessons.js';
import { createPresenter } from './presenter.js';
import { codeModal, openCodeModal, closeCodeModal, escapeHtml } from './code.js';

// 2. Slide engine, HUD, Presenter Mode & Slide Map

const progressBar = document.getElementById('deck-progress-bar');
const state = { index: 0, lastSlideChange: Date.now() };
let touchStart = null;
const { scriptDrawer, toggleScriptDrawer, openPresenterPopup, refreshPresenter } = createPresenter({
  state,
  showSlide,
  handleKeys,
  toggleMap: () => (mapModal.hidden ? openMapModal() : closeMapModal()),
});

function showSlide(target, updateAddress = true) {
  const next = Math.min(slides.length - 1, Math.max(0, target));
  const active = slides[state.index];
  if (next !== state.index) {
    active.dispatchEvent(new Event('slideleave'));
    state.lastSlideChange = Date.now();
  }
  active.hidden = true;
  active.classList.remove('scene-on');
  state.index = next;
  const slide = slides[state.index];
  slide.hidden = false;
  slide.classList.remove('scene-on');
  void slide.offsetWidth;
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
  if (updateAddress) history.replaceState(null, '', '#' + slide.id);
  refreshPresenter();
}

function fromHash() {
  const target = slides.findIndex((item) => location.hash === '#' + item.id);
  showSlide(target < 0 ? 0 : target, false);
}

// 4. Slide Map Drawer (G)
const mapModal = document.getElementById('map-modal');
const mapGrid = document.getElementById('map-grid');
function openMapModal() {
  mapGrid.innerHTML = slides
    .map((s, idx) => {
      const h1El = s.querySelector('h1');
      const h1 = (h1El?.getAttribute('aria-label') || h1El?.textContent || s.id).replace(/\s+/g, ' ').trim();
      const act = (s.querySelector('.act-pill')?.textContent || s.dataset.act || '').trim();
      return `<button type="button" class="map-item${idx === state.index ? ' current' : ''}" data-jump="${idx}"><small>${idx + 1} / ${slides.length} · ${escapeHtml(act)}</small><strong>${escapeHtml(h1)}</strong></button>`;
    })
    .join('');
  mapModal.hidden = false;
}
function closeMapModal() {
  mapModal.hidden = true;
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

function handleKeys(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const key = event.key,
    code = event.code || '';
  if (key === 'Escape') {
    if (!codeModal.hidden) {
      closeCodeModal();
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
  if (event.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)) return;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(key)) {
    if (key === ' ' && event.target && event.target.tagName === 'BUTTON') return;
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
document.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length !== 1 || e.target.closest('pre,input')) return;
    touchStart = [e.touches[0].clientX, e.touches[0].clientY];
  },
  { passive: true },
);
document.addEventListener(
  'touchend',
  (e) => {
    if (!touchStart || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStart[0],
      dy = e.changedTouches[0].clientY - touchStart[1];
    touchStart = null;
    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.6) showSlide(state.index + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);
document.addEventListener(
  'touchcancel',
  () => {
    touchStart = null;
  },
  { passive: true },
);
window.addEventListener('hashchange', fromHash);
export function startDeck() {
  fromHash();
}
