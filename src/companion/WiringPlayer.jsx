import { useEffect, useId, useState } from 'react';
import { boards } from './boards.js';
import './wiring.css';

const ZOOM = 1.55;
const BOARD_NAMES = { uno: 'Arduino Uno R3', esp: 'NodeMCU ESP8266' };
const FALLBACK_COLOR = '#00878f';
const LEGEND = [
  ['ไฟเลี้ยง', '#dc2626'],
  ['สัญญาณ', '#00878f'],
  ['GND', '#475569'],
];

function readDone(key, count) {
  const empty = Array.from({ length: count }, () => false);
  try {
    if (typeof localStorage === 'undefined') return empty;
    const raw = localStorage.getItem(key);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return empty;
    return empty.map((_, i) => parsed[i] === true || parsed.includes(i));
  } catch {
    return empty;
  }
}

function writeDone(key, value) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function chipSpot(px, py, W, H) {
  const dx = px <= W / 2 ? W * 0.16 : -W * 0.16;
  const dy = py <= H / 2 ? H * 0.12 : -H * 0.12;
  return {
    x: Math.min(W * 0.86, Math.max(W * 0.14, px + dx)),
    y: Math.min(H * 0.84, Math.max(H * 0.16, py + dy)),
  };
}

function wirePath(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(len * 0.16, 90);
  const cx = (a.x + b.x) / 2 - (dy / len) * bend;
  const cy = (a.y + b.y) / 2 + (dx / len) * bend;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}

export function WiringPlayer({ item }) {
  const steps = Array.isArray(item?.steps) ? item.steps : [];
  const count = steps.length;
  const slideKey = item?.id || item?.title || 'slide';
  const storageKey = `companion.wiring.${slideKey}.done`;
  const [stepIndex, setStepIndex] = useState(0);
  const [done, setDone] = useState(() => readDone(storageKey, count));
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const maskId = `wp-mask-${uid}`;

  useEffect(() => {
    setStepIndex(0);
    setDone(readDone(storageKey, count));
  }, [storageKey, count]);

  const board = boards[item?.board] || boards.uno;
  const W = board.width;
  const H = board.height;
  const boardName = BOARD_NAMES[item?.board] || BOARD_NAMES.uno;
  const index = Math.max(0, Math.min(stepIndex, count - 1));
  const step = steps[index] || null;

  if (!step) {
    return (
      <section className="wiring-player">
        <header className="wp-head">
          <h1 className="wp-title">{item?.title || 'คู่มือต่อสาย'}</h1>
          {item?.intro ? <p className="wp-intro">{item.intro}</p> : null}
        </header>
        {item?.outro ? <footer className="wp-outro">{item.outro}</footer> : null}
      </section>
    );
  }

  const pin = board.pins[step.pin] || {};
  const pinPoint = {
    x: typeof pin.x === 'number' ? pin.x : W / 2,
    y: typeof pin.y === 'number' ? pin.y : H / 2,
  };
  const color = step.color || FALLBACK_COLOR;
  const isSafety = step.from === 'USB';
  const chip = chipSpot(pinPoint.x, pinPoint.y, W, H);
  const currentPath = isSafety ? null : wirePath(chip, pinPoint);
  const pxPct = (pinPoint.x / W) * 100;
  const pyPct = (pinPoint.y / H) * 100;
  const tx = ZOOM * (50 - pxPct);
  const ty = ZOOM * (50 - pyPct);
  const doneCount = steps.reduce((n, _, i) => n + (done[i] ? 1 : 0), 0);

  const toggle = (i) => {
    setDone((prev) => {
      const next = Array.from({ length: count }, (_, k) => prev[k] === true);
      next[i] = !next[i];
      writeDone(storageKey, next);
      return next;
    });
  };

  const doneWires = steps.map((s, i) => {
    if (!done[i] || i === index || s.from === 'USB') return null;
    const p = board.pins[s.pin];
    if (!p) return null;
    const c = chipSpot(p.x, p.y, W, H);
    return (
      <path
        key={`done-${i}`}
        d={wirePath(c, p)}
        className="wp-wire wp-wire--done"
        fill="none"
        stroke={s.color || FALLBACK_COLOR}
        strokeWidth="8"
        strokeDasharray="18 12"
        strokeLinecap="round"
      />
    );
  });

  return (
    <div className="wiring-player">
      <header className="wp-head">
        <h1 className="wp-title">{item.title}</h1>
        {item.intro ? <p className="wp-intro">{item.intro}</p> : null}
      </header>

      <div className="wp-stage-wrap">
        <div className="wp-stage" style={{ aspectRatio: `${W} / ${H}` }}>
          <div
            className="wp-board"
            style={{
              transform: `translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%) scale(${ZOOM})`,
            }}
          >
            <img
              className="wp-board-img"
              src={board.image}
              width={W}
              height={H}
              alt={`ภาพบอร์ด ${boardName}`}
              draggable={false}
            />
            <svg
              className="wp-overlay"
              viewBox={`0 0 ${W} ${H}`}
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                  {currentPath ? (
                    <path
                      key={`mask-${index}`}
                      d={currentPath}
                      className="wp-mask-draw"
                      pathLength="1"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="36"
                      strokeLinecap="round"
                      strokeDasharray="1"
                      strokeDashoffset="1"
                    />
                  ) : null}
                </mask>
              </defs>
              {doneWires}
              {currentPath ? (
                <path
                  key={`wire-${index}`}
                  d={currentPath}
                  className="wp-wire wp-wire--current"
                  fill="none"
                  stroke={color}
                  strokeWidth="10"
                  strokeDasharray="18 12"
                  strokeLinecap="round"
                  mask={`url(#${maskId})`}
                />
              ) : null}
              <g key={`pin-${index}`}>
                <circle cx={pinPoint.x} cy={pinPoint.y} r="36" fill={color} opacity="0.2" />
                <circle
                  cx={pinPoint.x}
                  cy={pinPoint.y}
                  r="36"
                  fill="none"
                  stroke={color}
                  strokeWidth="8"
                />
                <circle
                  cx={pinPoint.x}
                  cy={pinPoint.y}
                  r="36"
                  className="wp-ping"
                  fill="none"
                  stroke={color}
                  strokeWidth="8"
                />
              </g>
            </svg>
            <div
              className={`wp-chip${isSafety ? ' wp-chip--safety' : ''}`}
              style={{
                left: `${((chip.x / W) * 100).toFixed(2)}%`,
                top: `${((chip.y / H) * 100).toFixed(2)}%`,
                borderColor: isSafety ? undefined : color,
              }}
            >
              <span className="wp-chip-from">{step.from}</span>
              <span className="wp-chip-to">{isSafety ? step.to : `→ ${step.to}`}</span>
            </div>
          </div>
        </div>
        <div className="wp-legend" aria-hidden="true">
          {LEGEND.map(([label, swatch]) => (
            <span className="wp-legend-item" key={label}>
              <i className="wp-swatch" style={{ background: swatch }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <section className="wp-current">
        <div className="wp-stepbar">
          <span className="wp-counter">
            ขั้น {index + 1}/{count}
          </span>
          <span className="wp-board-tag">{boardName}</span>
        </div>
        <div className="wp-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(index + 1) / count})` }} />
        </div>
        <p className="wp-step-text" aria-live="polite">
          {step.text}
        </p>
        {step.warn ? (
          <div className="wp-warn" role="alert">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3 2.5 20h19L12 3Z" fill="currentColor" opacity="0.25" />
              <path d="M12 8v5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="12" cy="16.5" r="1.3" fill="currentColor" />
            </svg>
            <span>{step.warn}</span>
          </div>
        ) : null}
        <div className="wp-nav">
          <button
            type="button"
            className="wp-btn"
            onClick={() => setStepIndex(Math.max(0, index - 1))}
            disabled={index === 0}
          >
            ก่อนหน้า
          </button>
          <button
            type="button"
            className="wp-btn wp-btn--next"
            onClick={() => setStepIndex(Math.min(count - 1, index + 1))}
            disabled={index === count - 1}
          >
            ถัดไป
          </button>
        </div>
      </section>

      <section className="wp-checklist" aria-label="เช็กลิสต์ทีละขั้น">
        <div className="wp-checklist-head">
          <h2 className="wp-checklist-title">เช็กลิสต์ทีละขั้น</h2>
          <span className="wp-check-count">
            {doneCount}/{count}
          </span>
        </div>
        <ol className="wp-steps">
          {steps.map((s, i) => {
            const checked = !!done[i];
            const current = i === index;
            return (
              <li
                key={i}
                className={`wp-step${current ? ' is-current' : ''}${checked ? ' is-done' : ''}`}
              >
                <button
                  type="button"
                  className="wp-check-btn"
                  aria-pressed={checked}
                  aria-label={`ติ๊กว่าขั้นที่ ${i + 1} เสร็จแล้ว`}
                  onClick={() => toggle(i)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="m5 12.5 4.2 4.2L19 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="wp-step-link"
                  onClick={() => setStepIndex(i)}
                  aria-current={current ? 'step' : undefined}
                >
                  <span className="wp-step-num">ขั้น {i + 1}</span>
                  <span className="wp-step-label">{s.text}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {item.outro ? <footer className="wp-outro">{item.outro}</footer> : null}
    </div>
  );
}
