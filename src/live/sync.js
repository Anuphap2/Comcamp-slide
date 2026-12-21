import { databaseURL } from './firebase-config.js';

const KEY_STORAGE = 'live.key';
const SID_STORAGE = 'live.sid';
const ON_STORAGE = 'live.on';
const SID_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789';
const DEBOUNCE_MS = 150;

let debounceTimer = null;
let latest = null;
let warned = false;
let deckSent = false;
let seq = 0;
let status = null; // { ok, at, slideId?, error? } of the last write

export function lastStatus() {
  return status;
}

function setStatus(next) {
  status = { ...next, at: Date.now() };
  window.dispatchEvent(new Event('live-status'));
}

function apiBase() {
  return databaseURL.replace(/\/+$/, '');
}

function canPublish() {
  return Boolean(apiBase()) && isLive();
}

function randomSid() {
  let sid = '';
  for (let i = 0; i < 6; i++) sid += SID_CHARS[Math.floor(Math.random() * SID_CHARS.length)];
  return sid;
}

function captureKeyFromUrl() {
  const url = new URL(location.href);
  if (!url.searchParams.has('live')) return;
  const key = (url.searchParams.get('live') || '').trim();
  // Opening the deck with ?live=KEY is an explicit intent to broadcast.
  if (key) {
    localStorage.setItem(KEY_STORAGE, key);
    localStorage.setItem(ON_STORAGE, '1');
  }
  url.searchParams.delete('live');
  history.replaceState(null, '', url.pathname + url.search + url.hash);
}

export function getSession() {
  captureKeyFromUrl();
  let sid = localStorage.getItem(SID_STORAGE);
  if (!sid) {
    sid = randomSid();
    localStorage.setItem(SID_STORAGE, sid);
  }
  return { sid, key: localStorage.getItem(KEY_STORAGE) || '' };
}

export function isLive() {
  return localStorage.getItem(ON_STORAGE) === '1';
}

function slideElements() {
  return Array.from(document.querySelectorAll('main > section.slide'));
}

function cleanText(el) {
  return (el?.textContent || '').replace(/\s+/g, ' ').trim();
}

function slideTitle(slide) {
  const heading = slide.querySelector('#heading-' + CSS.escape(slide.id));
  return cleanText(heading) || slide.id;
}

function slideKicker(slide) {
  return cleanText(slide.querySelector('.kicker, .eyebrow'));
}

// Carry earlier reveals on every slide so rewinding and reconnecting agree.
const quizResults = {};

export function publishQuiz(id, result) {
  if (result == null) delete quizResults[id];
  else quizResults[id] = result;
  publishSlide();
}

function slideState(slide, index, total) {
  return {
    quizResults: { ...quizResults },
    slideId: slide.id,
    index,
    total,
    title: slideTitle(slide),
    kicker: slideKicker(slide),
    ts: Date.now(),
  };
}

function currentSlideState() {
  const slides = slideElements();
  if (!slides.length) return { slideId: '', index: 0, total: 0, title: '', kicker: '', ts: Date.now() };
  let index = slides.findIndex((slide) => !slide.hidden);
  if (index < 0) index = 0;
  return slideState(slides[index], index, slides.length);
}

function warnOnce(label, err) {
  if (warned) return;
  warned = true;
  console.warn(`[live] ${label} failed — will retry on next slide change.`, err);
}

// Rules require k = KEY + ':' + <something new> on every write, so a reader who
// knows the room code cannot write /state directly by inheriting the stored k.
function patchSession(body) {
  const { sid, key } = getSession();
  body.k = key + ':' + Date.now() + '-' + seq++;
  return fetch(`${apiBase()}/sessions/${sid}.json`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then(
    (res) => {
      if (!res.ok) {
        const err = new Error('HTTP ' + res.status);
        setStatus({ ok: false, error: res.status === 401 || res.status === 403 ? 'denied' : err.message });
        throw err;
      }
      setStatus({ ok: true, slideId: body.state?.slideId });
    },
    (err) => {
      setStatus({ ok: false, error: 'network' });
      throw err;
    },
  );
}

function pushSession() {
  const { key } = getSession();
  if (!key || !apiBase()) return;
  deckSent = true;
  patchSession({ deck: buildDeck(), state: currentSlideState() }).catch((err) => {
    deckSent = false;
    warnOnce('session init', err);
  });
}

export function setLive(on) {
  if (on) {
    const { key } = getSession();
    if (!key || !apiBase()) return false;
    localStorage.setItem(ON_STORAGE, '1');
    pushSession();
    return true;
  }
  localStorage.setItem(ON_STORAGE, '0');
  clearTimeout(debounceTimer);
  debounceTimer = null;
  latest = null;
  return false;
}

function buildDeck() {
  return slideElements().map((slide) => ({ id: slide.id, title: slideTitle(slide) }));
}

function flushState() {
  debounceTimer = null;
  if (!latest || !canPublish()) return;
  const payload = latest;
  latest = null;
  const withDeck = !deckSent;
  deckSent = true;
  patchSession(withDeck ? { deck: buildDeck(), state: payload } : { state: payload }).catch((err) => {
    if (withDeck) deckSent = false;
    if (!latest) latest = payload;
    warnOnce('publish', err);
  });
}

export function publishSlide(state) {
  if (!canPublish()) return;
  const slides = slideElements();
  if (!slides.length) return;
  let index =
    state && typeof state === 'object' && typeof state.index === 'number'
      ? state.index
      : typeof state === 'number'
        ? state
        : slides.findIndex((slide) => !slide.hidden);
  if (!Number.isFinite(index)) index = 0;
  index = Math.min(slides.length - 1, Math.max(0, index));
  latest = slideState(slides[index], index, slides.length);
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(flushState, DEBOUNCE_MS);
}

export function companionUrl() {
  const { sid } = getSession();
  const base = new URL(location.href);
  base.hash = '';
  base.search = '';
  return new URL('companion.html#s=' + sid, base);
}
