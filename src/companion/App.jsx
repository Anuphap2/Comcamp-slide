import { startTransition, useEffect, useRef, useState, ViewTransition } from 'react';
import { Lesson } from './Lesson.jsx';
import { Title } from './Title.jsx';
import { databaseURL } from '../live/firebase-config.js';
import { boards } from './boards.js';
import { content } from './content/index.js';
import { WiringPlayer } from './WiringPlayer.jsx';
import { Fallback } from './Fallback.jsx';
import { pitchMinutes } from './PitchTimer.jsx';
import { WaitingBot } from './WaitingBot.jsx';
import { Icon } from './icons.jsx';

const BASE_BACKOFF = 1000;
const MAX_BACKOFF = 15000;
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

const answersKey = (sid) => 'companion.answers.' + sid;

// Saved picks are checked against today's content, so an old or broken entry cannot crash a page.
function cleanAnswer(id, value) {
  const { choices, steps, pitchTimer } = content[id] ?? {};
  if (choices) return Number.isInteger(value) && value >= 0 && value < choices.length ? value : undefined;
  if (pitchTimer) {
    const { minutes, startedAt, spent } = value ?? {};
    const valid = pitchMinutes.includes(minutes) && Number.isFinite(spent) && spent >= 0
      && (startedAt === null || Number.isFinite(startedAt));
    return valid ? { minutes, startedAt, spent } : undefined;
  }
  // These two pages also hold typed text, so their ticks sit under `done`.
  const drafting = id === 'transfer' || id === 'ai-prompting';
  const ticks = drafting ? value?.done : value;
  if (!steps || !Array.isArray(ticks)) return undefined;
  const done = [...new Set(ticks)].filter((i) => Number.isInteger(i) && i >= 0 && i < steps.length);
  return drafting ? { done } : done;
}

function readAnswers(sid) {
  try {
    const saved = JSON.parse(localStorage.getItem(answersKey(sid))) ?? {};
    return Object.fromEntries(
      Object.entries(saved)
        .map(([id, value]) => [id, cleanAnswer(id, value)])
        .filter(([, value]) => value !== undefined),
    );
  } catch {
    return {};
  }
}

function saveAnswers(sid, answers) {
  try {
    // The idea draft is left out: that page tells students it stays in this tab only.
    localStorage.setItem(answersKey(sid), JSON.stringify(answers, (key, value) => (key === 'draft' ? undefined : value)));
  } catch {
    // Storage can be blocked or full; picks still work until the page is reloaded.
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
        delay = BASE_BACKOFF;
        // A transition, so a new page can animate in. The status goes with it, or the waiting screen would flash.
        startTransition(() => {
          setValue((previous) => applyEvent(previous, payload, isPatch));
          setStatus('connected');
        });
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

const LONG_WAIT_MS = 20000;

function Waiting({ connected }) {
  const [long, setLong] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setLong(true), LONG_WAIT_MS);
    return () => clearTimeout(timer);
  }, []);
  return (
    <section className="cmp-waiting" role="status">
      <WaitingBot connected={connected} />
      <h2>{connected ? 'รอวิทยากรเริ่มสไลด์' : 'กำลังเข้าห้อง'}</h2>
      <p>เปิดหน้านี้ไว้ได้เลย สไลด์จะเปลี่ยนตามวิทยากร</p>
      {long && <p>ถ้ารอนาน ลองสแกน QR ใหม่</p>}
    </section>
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
    label = following ? 'ตามวิทยากรอยู่' : 'ย้อนดูอยู่';
    icon = following ? 'check' : 'history';
  }
  return (
    <span className={`cmp-chip cmp-chip--${state}`} role="status" aria-live="polite">
      <Icon name={icon} className={state === 'connecting' ? 'is-spinning' : ''} />
      {label}
    </span>
  );
}

function Companion({ sid }) {
  const base = databaseURL.replace(/\/+$/, '');
  const encodedSid = encodeURIComponent(sid);
  const stateStream = useRtdbStream(`${base}/sessions/${encodedSid}/state.json`);
  const deckStream = useRtdbStream(`${base}/sessions/${encodedSid}/deck.json`);
  useWakeLock();
  // Both board photos load while the phone waits, so no page change has to wait for one.
  useEffect(() => {
    for (const { image } of Object.values(boards)) new Image().src = image;
  }, []);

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

  // Counts from the last tap, not from the page on screen, so quick taps all land.
  const step = (by) => startTransition(() => setManualIndex((index) => {
    const target = Math.max(0, (index ?? presenterIndex) + by);
    return target >= presenterIndex ? null : target;
  }));

  const stateStatus = stateStream.status;
  const deckStatus = deckStream.status;
  const connection =
    stateStatus === 'connected' && deckStatus === 'connected'
      ? 'connected'
      : stateStatus === 'reconnecting' || deckStatus === 'reconnecting'
        ? 'reconnecting'
        : 'connecting';

  const pageNumber = hasLive && total > 0 ? effectiveIndex + 1 : null;
  const [answers, setAnswers] = useState(() => readAnswers(sid));
  useEffect(() => saveAnswers(sid, answers), [sid, answers]);
  // The slide list can arrive before the presenter's place in it. That is still the waiting page.
  const pageId = hasLive ? slideId : 'waiting';
  // A page change moves the way the lesson did. No way yet: the first screen simply appears.
  const [page, setPage] = useState({ id: pageId, index: effectiveIndex });
  if (page.id !== pageId) setPage({ id: pageId, index: effectiveIndex, way: effectiveIndex < page.index ? 'back' : 'on' });

  return (
    <div className="cmp-app" data-mode={item?.type}>
      <header className="cmp-appbar">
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
        <LessonProgress
          value={effectiveIndex}
          presenter={presenterIndex}
          total={hasLive ? total : 0}
          live={hasLive && following && connection === 'connected'}
        />
      </header>

      <ViewTransition key={pageId} default="none" exit="page">
        <main className="cmp-main" data-way={page.way}>
          <div className="cmp-page">
            <h1 className="cmp-title" aria-live="polite">{hasLive ? <Title>{title}</Title> : 'ComCamp #25'}</h1>
            {!hasLive ? (
              <Waiting connected={connection === 'connected'} />
            ) : item?.type === 'wiring' ? (
              <WiringPlayer item={item} />
            ) : item ? (
              <Lesson
                id={slideId}
                item={item}
                answer={answers[slideId]}
                result={live?.quizResults?.[slideId]}
                onAnswer={value => setAnswers(previous => ({ ...previous, [slideId]: value }))}
              />
            ) : (
              <Fallback />
            )}
          </div>
        </main>
      </ViewTransition>

      <div className="cmp-dock">
        {rewound ? (
          <button
            type="button"
            className="cmp-fab"
            onClick={() => startTransition(() => setManualIndex(null))}
            aria-label={`กลับไปหน้าวิทยากร · หน้า ${presenterIndex + 1}`}
            title={`กลับไปหน้าวิทยากร · หน้า ${presenterIndex + 1}`}
          >
            <Icon name="myLocation" />
            กลับไปหน้า {presenterIndex + 1}
          </button>
        ) : null}
        <nav className="cmp-toolbar" aria-label="เปลี่ยนสไลด์">
          <button type="button" className="cmp-icon-btn" onClick={() => step(-1)} disabled={!canPrev} aria-label="สไลด์ก่อนหน้า">
            <Icon name="chevronLeft" />
          </button>
          <button
            type="button"
            className="cmp-icon-btn"
            onClick={() => step(1)}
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
        message="สแกน QR บนจอวิทยากรอีกครั้ง"
      />
    );
  }

  if (!databaseURL) {
    return <NoticeScreen icon="cloudOff" title="ยังไม่ได้ตั้งค่า Firebase" message="ตอนนี้ยังดูสไลด์บนมือถือไม่ได้" />;
  }

  return <Companion key={sid} sid={sid} />;
}
