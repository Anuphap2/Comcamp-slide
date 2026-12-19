import { useEffect, useRef, useState } from 'react';
import { databaseURL } from '../live/firebase-config.js';
import { content } from './content/index.js';
import { WiringPlayer } from './WiringPlayer.jsx';
import { Fallback } from './Fallback.jsx';
import { Icon } from './icons.jsx';

const BASE_BACKOFF = 1000;
const MAX_BACKOFF = 15000;
const SWIPE_MIN = 48;
const CID_STORAGE = 'companion.cid';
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

function usePresenceReporter({ base, sid, cid, index, enabled }) {
  const latestRef = useRef(null);
  latestRef.current = { base, sid, cid, index, enabled };

  const sendNow = () => {
    const cur = latestRef.current;
    if (!cur || !cur.enabled || !cur.base || !cur.sid || !cur.cid) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    const payload = {
      i: Math.max(0, Math.min(200, Math.trunc(Number(cur.index) || 0))),
      t: Date.now(),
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
  }, [enabled, base, sid, cid, index]);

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

function NoticeScreen({ icon, title, message }) {
  return (
    <div className="cmp-notice">
      <div className="cmp-notice-body">
        <span className="cmp-notice-icon">
          <Icon name={icon} />
        </span>
        <h1>{title}</h1>
        {message ? <p>{message}</p> : null}
      </div>
    </div>
  );
}

// M3 Expressive loading indicator: a shape that morphs through soft polygons.
function blobPath(lobes, depth, turn) {
  const points = 72;
  let d = '';
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const r = 18 * (1 + depth * Math.cos(lobes * (a + turn)));
    d += `${i ? 'L' : 'M'}${(24 + r * Math.cos(a)).toFixed(2)} ${(24 + r * Math.sin(a)).toFixed(2)}`;
  }
  return d + 'Z';
}
const LOADING_SHAPES = [
  blobPath(9, 0.08, 0),
  blobPath(5, 0.14, 0.3),
  blobPath(4, 0.17, 0),
  blobPath(8, 0.07, 0.2),
  blobPath(2, 0.12, 0),
];
const LOADING_VALUES = [...LOADING_SHAPES, LOADING_SHAPES[0]].join(';');

function LoadingIndicator() {
  const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <span className="cmp-loading" role="progressbar" aria-label="กำลังรอ">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d={LOADING_SHAPES[0]}>
          {still ? null : (
          <animate
            attributeName="d"
            dur="4.2s"
            repeatCount="indefinite"
            values={LOADING_VALUES}
            calcMode="spline"
            keyTimes="0;0.2;0.4;0.6;0.8;1"
            keySplines="0.42 0 0.2 1;0.42 0 0.2 1;0.42 0 0.2 1;0.42 0 0.2 1;0.42 0 0.2 1"
          />
          )}
        </path>
      </svg>
    </span>
  );
}

// Lesson progress. Waves while the phone follows the presenter, goes flat when rewound.
function LessonProgress({ value, presenter, total, live }) {
  if (!total) return <div className="cmp-progress" aria-hidden="true" />;
  const pct = ((value + 1) / total) * 100;
  const presenterPct = ((presenter + 1) / total) * 100;
  return (
    <div
      className={`cmp-progress${live ? ' is-live' : ''}`}
      role="progressbar"
      aria-label="ตำแหน่งในบทเรียน"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={value + 1}
    >
      <span className="cmp-progress-active" style={{ width: `${pct}%` }} />
      <span className="cmp-progress-track" style={{ left: `calc(${pct}% + 6px)` }} />
      {presenter > value ? (
        <span className="cmp-progress-presenter" style={{ left: `${presenterPct}%` }} />
      ) : null}
    </div>
  );
}

function StatusChip({ connection, following, hasLive }) {
  let state = connection;
  let label = connection === 'reconnecting' ? 'กำลังเชื่อมต่อใหม่' : 'กำลังเชื่อมต่อ';
  let icon = connection === 'reconnecting' ? 'cloudOff' : 'sync';
  if (connection === 'connected' && !hasLive) {
    state = 'ready';
    label = 'เชื่อมต่อแล้ว';
    icon = 'check';
  } else if (connection === 'connected') {
    state = following ? 'live' : 'rewound';
    label = following ? 'สด' : 'ย้อนดูอยู่';
    icon = following ? null : 'history';
  }
  return (
    <span className={`cmp-chip cmp-chip--${state}`} role="status" aria-live="polite">
      {icon ? <Icon name={icon} className={state === 'connecting' ? 'is-spinning' : ''} /> : <i className="cmp-live-dot" />}
      {label}
    </span>
  );
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return scrolled;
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
    index: effectiveIndex,
    enabled: hasLive,
  });
  const title =
    (entry && typeof entry.title === 'string' && entry.title) ||
    (atPresenter && typeof live?.title === 'string' && live.title) ||
    slideId ||
    'ComCamp #25';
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
  const scrolled = useScrolled();

  return (
    <div className={`cmp-app${rewound ? ' cmp-has-rewind' : ''}`}>
      <header className={`cmp-appbar${scrolled ? ' is-scrolled' : ''}`}>
        <div className="cmp-appbar-row">
          <span className="cmp-position">
            {pageNumber ? (
              <>
                หน้า <strong>{pageNumber}</strong> จาก {total}
              </>
            ) : (
              'Arduino & IoT · CS MJU'
            )}
          </span>
          <StatusChip connection={connection} following={following} hasLive={hasLive} />
        </div>
        <h1 className="cmp-title">{hasLive ? title : 'ComCamp #25'}</h1>
        <LessonProgress
          value={effectiveIndex}
          presenter={presenterIndex}
          total={hasLive ? total : 0}
          live={hasLive && following && connection === 'connected'}
        />
      </header>

      <main
        className="cmp-main"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchCancel}
      >
        {!hasLive ? (
          <section className="cmp-waiting" role="status">
            <LoadingIndicator />
            <h2>วิทยากรยังไม่เริ่มสไลด์</h2>
            <p>เปิดหน้านี้ค้างไว้ได้เลย พอวิทยากรเริ่ม หน้านี้จะเปลี่ยนตามเอง</p>
          </section>
        ) : item && item.type === 'wiring' ? (
          <WiringPlayer key={slideId} item={item} />
        ) : (
          <Fallback key={slideId} />
        )}
      </main>

      <div className="cmp-dock">
        {rewound ? (
          <button type="button" className="cmp-fab" onClick={() => setManualIndex(null)}>
            <Icon name="myLocation" />
            <span>กลับไปหน้าวิทยากร · {presenterIndex + 1}</span>
          </button>
        ) : null}
        <nav className="cmp-toolbar" aria-label="เปลี่ยนสไลด์">
          <button type="button" className="cmp-icon-btn" onClick={goPrev} disabled={!canPrev} aria-label="สไลด์ก่อนหน้า">
            <Icon name="chevronLeft" />
          </button>
          <span className="cmp-toolbar-label">สไลด์</span>
          <button
            type="button"
            className="cmp-icon-btn"
            onClick={goNext}
            disabled={!canNext}
            aria-label={canNext ? 'สไลด์ถัดไป' : 'สไลด์ถัดไป (ยังไปเกินหน้าวิทยากรไม่ได้)'}
          >
            <Icon name="chevronRight" />
          </button>
        </nav>
      </div>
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
        icon="qrScanner"
        title="ไม่พบรหัสห้อง"
        message="สแกน QR จากหน้าจอวิทยากรอีกครั้งเพื่อเชื่อมต่อสไลด์"
      />
    );
  }

  if (!databaseURL) {
    return <NoticeScreen icon="cloudOff" title="ยังไม่ได้ตั้งค่า Firebase" message="โหมดสไลด์สดบนมือถือยังไม่พร้อมใช้งาน" />;
  }

  return <Companion key={sid} sid={sid} />;
}
