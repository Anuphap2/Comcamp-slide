import { useEffect, useRef, useState } from 'react';
import { databaseURL } from '../live/firebase-config.js';
import { content } from './content/index.js';
import { WiringPlayer } from './WiringPlayer.jsx';
import { Fallback } from './Fallback.jsx';

const BASE_BACKOFF = 1000;
const MAX_BACKOFF = 15000;
const SWIPE_MIN = 48;
const CID_STORAGE = 'companion.cid';
const NAME_STORAGE = 'companion.name';
const CID_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789';
const HEARTBEAT_MS = 20000;
const PRESENCE_DEBOUNCE_MS = 400;

function getClientId() {
  try {
    let cid = localStorage.getItem(CID_STORAGE);
    if (cid && /^[a-z0-9]{4,16}$/i.test(cid)) return cid;
    cid = '';
    for (let i = 0; i < 8; i++) cid += CID_CHARS[Math.floor(Math.random() * CID_CHARS.length)];
    localStorage.setItem(CID_STORAGE, cid);
    return cid;
  } catch {
    return 't' + Math.random().toString(36).slice(2, 9);
  }
}

function readStoredName() {
  try {
    return (localStorage.getItem(NAME_STORAGE) || '').trim().slice(0, 24);
  } catch {
    return '';
  }
}

function saveStoredName(value) {
  const clean = value.trim().slice(0, 24);
  try {
    if (clean) localStorage.setItem(NAME_STORAGE, clean);
    else localStorage.removeItem(NAME_STORAGE);
  } catch {}
  return clean;
}

function usePresenceReporter({ base, sid, cid, name, index, slideId, following, enabled }) {
  const latestRef = useRef(null);
  latestRef.current = { base, sid, cid, name, index, slideId, following, enabled };

  const sendNow = () => {
    const cur = latestRef.current;
    if (!cur || !cur.enabled || !cur.base || !cur.sid || !cur.cid) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    const payload = {
      name: (cur.name || '').trim().slice(0, 24),
      index: Math.max(0, Math.min(200, Math.trunc(Number(cur.index) || 0))),
      slideId: String(cur.slideId || '').slice(0, 60),
      following: Boolean(cur.following),
      ts: Date.now(),
    };
    const url = `${cur.base}/sessions/${encodeURIComponent(cur.sid)}/clients/${encodeURIComponent(cur.cid)}.json`;
    fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});
  };

  useEffect(() => {
    if (!enabled) return undefined;
    const timer = setTimeout(sendNow, PRESENCE_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [enabled, base, sid, cid, name, index, slideId, following]);

  useEffect(() => {
    if (!enabled) return undefined;
    const interval = setInterval(sendNow, HEARTBEAT_MS);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') sendNow();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled, base, sid, cid]);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function splitPath(path) {
  if (typeof path !== 'string' || path === '' || path === '/') return [];
  return path.split('/').filter(Boolean);
}

function valueAt(root, keys) {
  let node = root;
  for (const key of keys) {
    if (node == null || typeof node !== 'object') return null;
    node = node[key];
  }
  return node;
}

function assignAt(root, keys, value) {
  if (keys.length === 0) return value;
  const [head, ...rest] = keys;
  if (Array.isArray(root)) {
    const next = root.slice();
    next[head] = assignAt(root[head], rest, value);
    return next;
  }
  const next = root && typeof root === 'object' ? { ...root } : {};
  next[head] = assignAt(root?.[head], rest, value);
  return next;
}

function mergePatch(target, patch) {
  if (Array.isArray(target)) {
    const next = target.slice();
    for (const [key, value] of Object.entries(patch)) next[key] = value;
    return next;
  }
  const base = target && typeof target === 'object' ? target : {};
  return { ...base, ...patch };
}

function applyEvent(previous, payload, isPatch) {
  const keys = splitPath(payload.path);
  if (!isPatch) return assignAt(previous, keys, payload.data);
  const data = payload.data;
  if (data == null || typeof data !== 'object' || Array.isArray(data)) {
    return assignAt(previous, keys, data);
  }
  const target = valueAt(previous, keys);
  return assignAt(previous, keys, mergePatch(target, data));
}

function useRtdbStream(url) {
  const [value, setValue] = useState(null);
  const [status, setStatus] = useState('connecting');

  useEffect(() => {
    if (!url) {
      setValue(null);
      setStatus('idle');
      return undefined;
    }

    let source = null;
    let timer = null;
    let stopped = false;
    let delay = BASE_BACKOFF;

    const connect = () => {
      if (stopped) return;
      const es = new EventSource(url);
      source = es;
      let dropped = false;

      const drop = () => {
        if (stopped || dropped) return;
        dropped = true;
        es.close();
        if (source === es) source = null;
        if (timer != null) return;
        setStatus('reconnecting');
        timer = setTimeout(() => {
          timer = null;
          connect();
        }, delay);
        delay = Math.min(delay * 2, MAX_BACKOFF);
      };

      const receive = (isPatch) => (event) => {
        if (stopped) return;
        let payload;
        try {
          payload = JSON.parse(event.data);
        } catch {
          return;
        }
        if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return;
        setValue((previous) => applyEvent(previous, payload, isPatch));
        delay = BASE_BACKOFF;
        setStatus('connected');
      };

      es.onopen = () => {
        if (stopped) return;
        delay = BASE_BACKOFF;
        setStatus('connected');
      };
      es.addEventListener('put', receive(false));
      es.addEventListener('patch', receive(true));
      es.addEventListener('keep-alive', () => {});
      es.addEventListener('cancel', drop);
      es.addEventListener('auth_revoked', drop);
      es.onerror = drop;
    };

    setValue(null);
    setStatus('connecting');
    connect();

    return () => {
      stopped = true;
      if (timer != null) clearTimeout(timer);
      if (source) source.close();
    };
  }, [url]);

  return { value, status };
}

function useWakeLock() {
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) return undefined;

    let sentinel = null;
    let disposed = false;

    const acquire = async () => {
      if (disposed || document.visibilityState !== 'visible' || (sentinel && !sentinel.released)) return;
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (disposed) {
          lock.release().catch(() => {});
          return;
        }
        sentinel = lock;
        lock.addEventListener('release', () => {
          if (sentinel === lock) sentinel = null;
        });
      } catch {
        // Browsers can deny the request (e.g. low battery); the UI keeps working.
      }
    };

    acquire();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') acquire();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disposed = true;
      document.removeEventListener('visibilitychange', onVisibility);
      if (sentinel) {
        sentinel.release().catch(() => {});
        sentinel = null;
      }
    };
  }, []);
}

function readSid() {
  const raw = location.hash.replace(/^#/, '');
  if (!raw) return '';
  const sid = (new URLSearchParams(raw).get('s') || '').trim();
  return /^[a-z0-9]{1,32}$/i.test(sid) ? sid : '';
}

function QrIcon() {
  return (
    <svg
      className="cmp-notice-icon"
      viewBox="0 0 48 48"
      width="56"
      height="56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="6" y="6" width="14" height="14" rx="2" />
      <rect x="11" y="11" width="4" height="4" rx="0.5" fill="currentColor" stroke="none" />
      <rect x="28" y="6" width="14" height="14" rx="2" />
      <rect x="33" y="11" width="4" height="4" rx="0.5" fill="currentColor" stroke="none" />
      <rect x="6" y="28" width="14" height="14" rx="2" />
      <rect x="11" y="33" width="4" height="4" rx="0.5" fill="currentColor" stroke="none" />
      <path d="M28 28h6v6h-6zM38 28v6M28 38h10M38 38v4h-4" />
    </svg>
  );
}

function NoticeScreen({ title, message }) {
  return (
    <div className="cmp-notice">
      <div className="cmp-notice-card">
        <QrIcon />
        <h1>{title}</h1>
        {message ? <p>{message}</p> : null}
      </div>
    </div>
  );
}

const CONNECTION_LABELS = {
  connected: 'เชื่อมต่อแล้ว',
  reconnecting: 'กำลังเชื่อมต่อใหม่…',
  connecting: 'กำลังเชื่อมต่อ…',
};

function ConnectionPill({ status }) {
  const state = CONNECTION_LABELS[status] ? status : 'connecting';
  return (
    <span className={`cmp-conn cmp-conn-${state}`} role="status" aria-live="polite">
      <span className="cmp-conn-dot" aria-hidden="true" />
      {CONNECTION_LABELS[state]}
    </span>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12a8 8 0 1 0 2.4-5.7" />
      <path d="M4 4v5h5" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

function Companion({ sid }) {
  const base = databaseURL.replace(/\/+$/, '');
  const encodedSid = encodeURIComponent(sid);
  const stateStream = useRtdbStream(`${base}/sessions/${encodedSid}/state.json`);
  const deckStream = useRtdbStream(`${base}/sessions/${encodedSid}/deck.json`);
  useWakeLock();

  const live =
    stateStream.value && typeof stateStream.value === 'object' && !Array.isArray(stateStream.value)
      ? stateStream.value
      : null;
  const hasLive = Boolean(live);
  const deck = Array.isArray(deckStream.value) ? deckStream.value : null;
  const hasDeck = Boolean(deck && deck.length);
  const [manualIndex, setManualIndex] = useState(null);
  const [cid] = useState(getClientId);
  const [name, setName] = useState(readStoredName);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(readStoredName);

  const stateSlideId = typeof live?.slideId === 'string' ? live.slideId : '';
  const rawIndex = live && Number.isFinite(Number(live.index)) ? Math.trunc(Number(live.index)) : 0;
  const rawTotal = live && Number.isFinite(Number(live.total)) ? Math.max(0, Math.trunc(Number(live.total))) : 0;
  const total = hasDeck ? deck.length : rawTotal;

  let presenterIndex = 0;
  if (hasDeck) {
    const found = stateSlideId ? deck.findIndex((entry) => entry && entry.id === stateSlideId) : -1;
    presenterIndex = found >= 0 ? found : clamp(rawIndex, 0, deck.length - 1);
  } else if (total > 0) {
    presenterIndex = clamp(rawIndex, 0, total - 1);
  } else {
    presenterIndex = Math.max(0, rawIndex);
  }

  useEffect(() => {
    if (manualIndex != null && manualIndex >= presenterIndex) setManualIndex(null);
  }, [manualIndex, presenterIndex]);

  const following = manualIndex == null;
  const effectiveIndex = following ? presenterIndex : Math.min(manualIndex, presenterIndex);

  const entry = hasDeck ? deck[effectiveIndex] : null;
  const atPresenter = effectiveIndex === presenterIndex;
  const slideId =
    (entry && typeof entry.id === 'string' && entry.id) || (atPresenter ? stateSlideId : '') || '';
  usePresenceReporter({
    base,
    sid,
    cid,
    name,
    index: effectiveIndex,
    slideId,
    following,
    enabled: hasLive,
  });

  const submitName = (event) => {
    event.preventDefault();
    const saved = saveStoredName(draftName);
    setName(saved);
    setDraftName(saved);
    setEditingName(false);
  };
  const title =
    (entry && typeof entry.title === 'string' && entry.title) ||
    (atPresenter && typeof live?.title === 'string' && live.title) ||
    slideId ||
    'ComCamp #25';
  const kicker =
    (atPresenter && typeof live?.kicker === 'string' && live.kicker) ||
    (entry && typeof entry.kicker === 'string' && entry.kicker) ||
    '';
  const item = slideId ? content[slideId] : null;

  const canPrev = hasDeck && effectiveIndex > 0;
  const canNext = hasDeck && effectiveIndex < presenterIndex;
  const rewound = manualIndex != null && effectiveIndex < presenterIndex;

  const goPrev = () => {
    if (!canPrev) return;
    const target = effectiveIndex - 1;
    setManualIndex(target >= presenterIndex ? null : target);
  };

  const goNext = () => {
    if (!canNext) return;
    const target = effectiveIndex + 1;
    setManualIndex(target >= presenterIndex ? null : target);
  };

  const touchStart = useRef(null);
  const onTouchStart = (event) => {
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };
  const onTouchEnd = (event) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    if (dx < 0) goNext();
    else goPrev();
  };
  const onTouchCancel = () => {
    touchStart.current = null;
  };

  const stateStatus = stateStream.status;
  const deckStatus = deckStream.status;
  const connection =
    stateStatus === 'connected' && deckStatus === 'connected'
      ? 'connected'
      : stateStatus === 'reconnecting' || deckStatus === 'reconnecting'
        ? 'reconnecting'
        : 'connecting';

  const pageNumber = hasLive && total > 0 ? effectiveIndex + 1 : null;

  return (
    <div className={`cmp-app${rewound ? ' cmp-has-rewind' : ''}`}>
      <header className="cmp-header">
        <div className="cmp-header-inner">
          <div className="cmp-header-top">
            <span className="cmp-count">
              <strong>{pageNumber ?? '–'}</strong>
              <span className="cmp-count-sep" aria-hidden="true">
                /
              </span>
              <span>{total || '–'}</span>
            </span>
            <span className="cmp-badges">
              {hasLive && following ? <span className="cmp-live">สด</span> : null}
              <ConnectionPill status={connection} />
            </span>
          </div>
          <div className="cmp-header-title-row">
            <h1 className="cmp-title">{hasLive ? title : 'ComCamp #25'}</h1>
            <button
              type="button"
              className="cmp-name-btn"
              onClick={() => {
                setDraftName(name);
                setEditingName((prev) => !prev);
              }}
              aria-expanded={editingName}
              aria-label="ตั้งชื่อเล่นหรือทีม"
            >
              <UserIcon />
              <span>{name || 'ตั้งชื่อ'}</span>
            </button>
          </div>
          {editingName ? (
            <form className="cmp-name-form" onSubmit={submitName}>
              <input
                type="text"
                className="cmp-name-input"
                maxLength={24}
                placeholder="ชื่อเล่น หรือ ทีม (เช่น ทีม 3 · มิน)"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                autoFocus
              />
              <button type="submit" className="cmp-name-save">
                บันทึก
              </button>
            </form>
          ) : null}
        </div>
      </header>

      <main
        className="cmp-main"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchCancel}
      >
        {!hasLive ? (
          <section className="cmp-waiting" role="status">
            <span className="cmp-waiting-dot" aria-hidden="true" />
            <p>กำลังรอวิทยากรเริ่มสไลด์…</p>
          </section>
        ) : item && item.type === 'wiring' ? (
          <WiringPlayer key={slideId} item={item} />
        ) : (
          <Fallback key={slideId} title={title} kicker={kicker} index={effectiveIndex} total={total} />
        )}
      </main>

      {rewound ? (
        <div className="cmp-rewind-dock">
          <div className="cmp-rewind-inner">
            <button type="button" className="cmp-rewind-btn" onClick={() => setManualIndex(null)}>
              <ReturnIcon />
              <span>กลับไปหน้าที่วิทยากรอยู่ (หน้า {presenterIndex + 1})</span>
            </button>
          </div>
        </div>
      ) : null}

      <nav className="cmp-nav" aria-label="เปลี่ยนสไลด์">
        <div className="cmp-nav-inner">
          <button type="button" className="cmp-nav-btn" onClick={goPrev} disabled={!canPrev}>
            <ChevronLeftIcon />
            <span>ก่อนหน้า</span>
          </button>
          <button type="button" className="cmp-nav-btn cmp-nav-btn-next" onClick={goNext} disabled={!canNext}>
            <span>ถัดไป</span>
            <ChevronRightIcon />
          </button>
        </div>
      </nav>
    </div>
  );
}

export function App() {
  const [sid, setSid] = useState(readSid);

  useEffect(() => {
    const onHashChange = () => setSid(readSid());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (!sid) {
    return (
      <NoticeScreen
        title="ไม่พบรหัสห้อง"
        message="สแกน QR จากหน้าจอวิทยากรอีกครั้งเพื่อเชื่อมต่อสไลด์"
      />
    );
  }

  if (!databaseURL) {
    return <NoticeScreen title="ยังไม่ได้ตั้งค่า Firebase" message="โหมดสไลด์สดบนมือถือยังไม่พร้อมใช้งาน" />;
  }

  return <Companion key={sid} sid={sid} />;
}
