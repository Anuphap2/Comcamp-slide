import { databaseURL } from './firebase-config.js';
import { getSession, isLive } from './sync.js';
import { escapeHtml } from '../code.js';

const ACTIVE_MS = 65000;
const BASE_BACKOFF = 1500;
const MAX_BACKOFF = 15000;

function apiBase() {
  return databaseURL.replace(/\/+$/, '');
}

function slideLabel(slides, idx, fallbackId) {
  const sl = slides[idx];
  if (!sl) return fallbackId || `หน้า ${idx + 1}`;
  const h1El = sl.querySelector('h1');
  return (h1El?.getAttribute('aria-label') || h1El?.textContent || sl.id).replace(/\s+/g, ' ').trim();
}

function computeSnapshot(clientsMap, slides, presenterIndex) {
  const now = Date.now();
  const active = [];
  if (clientsMap && typeof clientsMap === 'object') {
    for (const [cid, entry] of Object.entries(clientsMap)) {
      if (!entry || typeof entry !== 'object') continue;
      const ts = Number(entry.ts) || 0;
      if (now - ts > ACTIVE_MS) continue;
      const idx = Math.max(0, Math.min(Math.max(0, slides.length - 1), Math.trunc(Number(entry.index) || 0)));
      const label = (typeof entry.name === 'string' && entry.name.trim()) || `น้อง #${cid.slice(-4)}`;
      active.push({
        cid,
        label,
        index: idx,
        slideId: typeof entry.slideId === 'string' ? entry.slideId : '',
        following: Boolean(entry.following),
        behind: idx < presenterIndex,
        synced: idx === presenterIndex,
        ts,
      });
    }
  }
  active.sort((a, b) => a.index - b.index || a.label.localeCompare(b.label, 'th'));
  const groupsMap = new Map();
  for (const c of active) {
    if (!groupsMap.has(c.index)) {
      groupsMap.set(c.index, {
        index: c.index,
        title: slideLabel(slides, c.index, c.slideId),
        behind: c.index < presenterIndex,
        synced: c.index === presenterIndex,
        items: [],
      });
    }
    groupsMap.get(c.index).items.push(c);
  }
  const groups = Array.from(groupsMap.values()).sort((a, b) => a.index - b.index);
  return {
    total: active.length,
    synced: active.filter((c) => c.synced).length,
    behind: active.filter((c) => c.behind).length,
    groups,
  };
}

function renderStatsBar(snap) {
  return `<div class="aud-stats">
    <div class="aud-stat"><small>ออนไลน์</small><strong>${snap.total}</strong></div>
    <div class="aud-stat is-ok"><small>ตามทัน</small><strong>${snap.synced}</strong></div>
    <div class="aud-stat ${snap.behind ? 'is-warn' : ''}"><small>ย้อนดู / ตามไม่ทัน</small><strong>${snap.behind}</strong></div>
  </div>`;
}

function renderGroupsHtml(snap, compact) {
  if (!snap.total) {
    return `<p class="aud-empty">${compact ? 'ยังไม่มีมือถือออนไลน์' : 'ยังไม่มีมือถือเชื่อมต่อเข้ามาใน 65 วินาทีที่ผ่านมา — ให้น้องสแกน QR แล้วเปิดค้างไว้'}</p>`;
  }
  return `<div class="aud-groups">${snap.groups
    .map((g) => {
      const cls = g.behind ? 'is-behind' : g.synced ? 'is-synced' : '';
      const badge = g.behind ? 'ตามไม่ทัน' : g.synced ? 'อยู่หน้าปัจจุบัน' : 'หน้าถัดไป';
      const pills = g.items
        .map(
          (c) =>
            `<span class="aud-pill ${c.behind ? 'is-behind' : ''}">${escapeHtml(c.label)}</span>`,
        )
        .join('');
      return `<div class="aud-group ${cls}">
        <div class="aud-group-head">
          <button type="button" class="aud-jump-btn" data-aud-jump="${g.index}" title="กระโดดไปหน้านี้">
            <span class="aud-idx">หน้า ${g.index + 1}</span>
            <span class="aud-title">${escapeHtml(g.title)}</span>
          </button>
          <span class="aud-group-meta"><span class="aud-badge">${badge}</span> <strong>${g.items.length}</strong> คน</span>
        </div>
        <div class="aud-pills">${pills}</div>
      </div>`;
    })
    .join('')}</div>`;
}

export function createAudienceTracker({ slides, state, showSlide }) {
  let source = null;
  let reconnectTimer = null;
  let pruneTimer = null;
  let delay = BASE_BACKOFF;
  let activeSid = '';
  let clients = {};
  let connError = '';
  const listeners = new Set();

  function notify() {
    const snap = computeSnapshot(clients, slides, state.index);
    const payload = { ...snap, error: connError, live: isLive() };
    listeners.forEach((fn) => fn(payload));
  }

  function disconnect() {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    if (source) {
      source.close();
      source = null;
    }
    activeSid = '';
  }

  function applyPut(path, data) {
    if (path === '/' || path === '') {
      clients = data && typeof data === 'object' ? data : {};
      return;
    }
    const parts = path.split('/').filter(Boolean);
    if (parts.length === 1) {
      const next = { ...clients };
      if (data == null) delete next[parts[0]];
      else next[parts[0]] = data;
      clients = next;
    } else if (parts.length === 2 && clients[parts[0]]) {
      clients = { ...clients, [parts[0]]: { ...clients[parts[0]], [parts[1]]: data } };
    }
  }

  function probePermission(url) {
    fetch(url)
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
          connError =
            'ยังอ่านรายชื่อมือถือไม่ได้ (HTTP ' +
            res.status +
            ') — นำไฟล์ database.rules.json ล่าสุดไป Publish ใน Firebase Console ก่อนใช้งาน';
          notify();
        }
      })
      .catch(() => {});
  }

  function connect() {
    const base = apiBase();
    const { sid } = getSession();
    if (!base || !sid || !listeners.size) return;
    if (source && activeSid === sid) return;
    disconnect();
    activeSid = sid;
    const url = `${base}/sessions/${encodeURIComponent(sid)}/clients.json`;

    const es = new EventSource(url);
    source = es;
    let dropped = false;

    const drop = () => {
      if (dropped) return;
      dropped = true;
      es.close();
      if (source === es) source = null;
      probePermission(url);
      if (!listeners.size || reconnectTimer) return;
      reconnectTimer = setTimeout(() => {
        reconnectTimer = null;
        connect();
      }, delay);
      delay = Math.min(delay * 2, MAX_BACKOFF);
    };

    const handle = (isPatch) => (event) => {
      let payload;
      try {
        payload = JSON.parse(event.data);
      } catch {
        return;
      }
      if (!payload || typeof payload !== 'object') return;
      connError = '';
      delay = BASE_BACKOFF;
      if (!isPatch) {
        applyPut(payload.path || '/', payload.data);
      } else if (payload.data && typeof payload.data === 'object') {
        if (payload.path === '/' || payload.path === '') {
          clients = { ...clients, ...payload.data };
        } else {
          const cid = String(payload.path).split('/').filter(Boolean)[0];
          if (cid) clients = { ...clients, [cid]: { ...(clients[cid] || {}), ...payload.data } };
        }
      }
      notify();
    };

    es.onopen = () => {
      delay = BASE_BACKOFF;
    };
    es.addEventListener('put', handle(false));
    es.addEventListener('patch', handle(true));
    es.addEventListener('keep-alive', () => {});
    es.addEventListener('cancel', drop);
    es.addEventListener('auth_revoked', drop);
    es.onerror = drop;
  }

  function subscribe(fn) {
    listeners.add(fn);
    if (!pruneTimer) pruneTimer = setInterval(notify, 15000);
    connect();
    notify();
    return () => {
      listeners.delete(fn);
      if (!listeners.size) {
        disconnect();
        if (pruneTimer) {
          clearInterval(pruneTimer);
          pruneTimer = null;
        }
      }
    };
  }

  // Modal UI (A key)
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop aud-backdrop';
  backdrop.id = 'aud-modal';
  backdrop.hidden = true;
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', 'สถานะผู้ชมบนมือถือ');
  backdrop.innerHTML = `
    <div class="aud-dialog">
      <div class="qr-dialog-head">
        <div class="qr-dialog-title">สถานะน้อง ๆ บนมือถือ (Live Audience)</div>
        <button type="button" class="qr-close-btn" id="aud-close-btn">ปิด (Esc)</button>
      </div>
      <div class="aud-body" id="aud-body"></div>
    </div>`;
  document.body.append(backdrop);
  const bodyEl = backdrop.querySelector('#aud-body');
  let modalUnsub = null;

  function renderModal(snap) {
    const errHtml = snap.error
      ? `<div class="aud-error">${escapeHtml(snap.error)}</div>`
      : '';
    const liveHint = !snap.live
      ? `<div class="aud-note">Live ยังปิดอยู่ — เปิด Live ในหน้า QR (Q) เพื่อซิงก์สไลด์กับมือถือ</div>`
      : '';
    bodyEl.innerHTML = errHtml + liveHint + renderStatsBar(snap) + renderGroupsHtml(snap, false);
  }

  function open() {
    backdrop.hidden = false;
    if (!modalUnsub) modalUnsub = subscribe(renderModal);
    else notify();
  }

  function close() {
    backdrop.hidden = true;
    if (modalUnsub) {
      modalUnsub();
      modalUnsub = null;
    }
  }

  function toggle() {
    if (backdrop.hidden) open();
    else close();
  }

  function isOpen() {
    return !backdrop.hidden;
  }

  backdrop.querySelector('#aud-close-btn').addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  bodyEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-aud-jump]');
    if (!btn) return;
    close();
    showSlide(Number(btn.dataset.audJump));
  });

  function renderPresenterHtml(snap) {
    if (snap.error) {
      return `<div class="p-aud-err">${escapeHtml(snap.error)}</div>`;
    }
    const behindGroups = snap.groups.filter((g) => g.behind);
    const listHtml = behindGroups.length
      ? behindGroups
          .map(
            (g) => `<div class="p-aud-row">
              <button type="button" class="p-aud-jump" data-aud-jump="${g.index}">หน้า ${g.index + 1}</button>
              <span class="p-aud-names">${g.items.map((c) => escapeHtml(c.label)).join(', ')}</span>
            </div>`,
          )
          .join('')
      : snap.total
        ? '<p class="p-aud-ok">ทุกคนตามทันหน้าปัจจุบันแล้ว</p>'
        : '<p class="p-aud-empty">ยังไม่มีมือถือออนไลน์</p>';
    return `<div class="p-aud-counts">
      <span>ออนไลน์ <b>${snap.total}</b></span>
      <span class="ok">ตามทัน <b>${snap.synced}</b></span>
      <span class="${snap.behind ? 'warn' : ''}">ตามไม่ทัน <b>${snap.behind}</b></span>
    </div>${listHtml}`;
  }

  return {
    open,
    close,
    toggle,
    isOpen,
    notify,
    subscribe,
    renderPresenterHtml,
  };
}
