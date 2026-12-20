import { useId, useRef, useState } from 'react';
import { boards } from './boards.js';
import { Icon } from './icons.jsx';
import { Board3D } from '../board3d/Board3D.jsx';
import { Board3DSheet, usePhone } from '../board3d/Board3DSheet.jsx';
import './wiring.css';

const ZOOM = 1.55;
const BOARD_NAMES = { uno: 'Arduino Uno R3', esp: 'NodeMCU ESP8266', 'uno-lcd': 'Arduino Uno R3 + LCD 1602 I2C' };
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

const VIEW_KEY = 'companion.view3d';

function readView3d() {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(VIEW_KEY) === '1';
  } catch {
    return false;
  }
}

function writeView3d(on) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(VIEW_KEY, on ? '1' : '0');
  } catch {}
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
  const phone = usePhone();
  const [view3d, setView3d] = useState(() => !phone && readView3d());
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const maskId = `wp-mask-${uid}`;

  const stage = useRef(null);

  const board = boards[item?.board] || boards.uno;
  const W = board.width;
  const H = board.height;
  const boardName = BOARD_NAMES[item?.board] || BOARD_NAMES.uno;
  const index = Math.max(0, Math.min(stepIndex, count - 1));
  const step = steps[index] || null;

  if (!step) {
    return (
      <section className="wiring-player">
        {item?.intro ? <p className="wp-intro">{item.intro}</p> : null}
        {item?.outro ? <footer className="wp-outro">{item.outro}</footer> : null}
      </section>
    );
  }

  const isSafety = step.from === 'USB';
  const pin = board.pins[step.pin] || (isSafety && board.usb) || {};
  const pinPoint = {
    x: typeof pin.x === 'number' ? pin.x : W / 2,
    y: typeof pin.y === 'number' ? pin.y : H / 2,
  };
  const color = step.color || FALLBACK_COLOR;
  const chip = chipSpot(pinPoint.x, pinPoint.y, W, H);
  const currentPath = isSafety ? null : wirePath(chip, pinPoint);
  const pxPct = (pinPoint.x / W) * 100;
  const pyPct = (pinPoint.y / H) * 100;
  // Centre the pin, but never pan past the photo's edge (scaled board must cover the stage).
  const maxPan = ((ZOOM - 1) / 2) * 100;
  const tx = Math.max(-maxPan, Math.min(maxPan, ZOOM * (50 - pxPct)));
  const ty = Math.max(-maxPan, Math.min(maxPan, ZOOM * (50 - pyPct)));
  const doneCount = steps.reduce((n, _, i) => n + (done[i] ? 1 : 0), 0);
  const chooseView = (on) => {
    setView3d(on);
    // Phones open 3D as a full-screen box: never reopen it by itself on the next slide.
    if (!phone) writeView3d(on);
  };
  // 3D scene: `item.model` adds the modelled part (uno-lcd); steps with an `end` wire to its pins.
  const model3 = item?.model ?? (item?.board === 'esp' ? 'esp' : 'uno');
  const name3 = `${BOARD_NAMES[model3]} แบบ 3 มิติ`;
  // One hotspot per pin key (GND repeats); the focused pin takes the current step's colour.
  const pins3 = [];
  const wires3 = {};
  steps.forEach((s, i) => {
    if (s.pin && !pins3.some((p) => p.key === s.pin)) {
      pins3.push({ key: s.pin, label: s.pin, color: s.color || FALLBACK_COLOR });
    }
    if (s.end) {
      pins3.push({ key: s.end, label: s.from, color: s.color || FALLBACK_COLOR });
      wires3[s.end] = i === index || done[i] === true;
    }
  });
  if (steps.some((s) => s.from === 'USB')) pins3.push({ key: 'USB', label: 'USB', color: 'red' });
  // A scene with modelled wires shows the whole set-up on the safety step, so the added parts are in view at once.
  const hasParts = steps.some((s) => s.end);
  const focus3 = step.end ? [step.pin, step.end] : step.pin || (isSafety && !hasParts ? 'USB' : null);
  for (const key of [focus3 ?? []].flat()) {
    const cur = pins3.find((p) => p.key === key);
    if (cur) cur.color = color;
  }

  const setDoneAt = (i, value) => {
    setDone((prev) => {
      const next = Array.from({ length: count }, (_, k) => prev[k] === true);
      next[i] = typeof value === 'boolean' ? value : !next[i];
      writeDone(storageKey, next);
      return next;
    });
  };
  const toggle = (i) => setDoneAt(i);
  const isLast = index === count - 1;
  const finished = isLast && doneCount === count;
  const completeStep = () => {
    setDoneAt(index, true);
    const next = isLast ? done.findIndex((checked, i) => !checked && i !== index) : index + 1;
    if (next >= 0) setStepIndex(next);
  };
  const navButtons = (
    <div className="wp-nav">
      <button
        type="button"
        className="wp-btn wp-btn--tonal"
        onClick={() => setStepIndex(Math.max(0, index - 1))}
        disabled={index === 0}
        aria-label="ขั้นก่อนหน้า"
      >
        <Icon name="chevronLeft" />
      </button>
      <button type="button" className="wp-btn wp-btn--filled" onClick={completeStep} disabled={finished}>
        <Icon name={finished ? 'doneAll' : 'check'} />
        <span>{finished ? 'ครบทุกขั้นแล้ว' : isLast ? 'เช็กขั้นสุดท้าย' : 'เสร็จแล้ว · ขั้นต่อไป'}</span>
      </button>
    </div>
  );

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
      {item.intro ? <p className="wp-intro">{item.intro}</p> : null}

      <div className="wp-stage-wrap" ref={stage}>
        <div className="wp-stepbar">
          <strong>{view3d ? BOARD_NAMES[model3] : boardName}</strong>
          <div className="wp-seg" role="group" aria-label="มุมมองบอร์ด">
            <button type="button" aria-pressed={!view3d} className="wp-seg-btn" onClick={() => chooseView(false)}>
              2D
            </button>
            <button type="button" aria-pressed={view3d} className="wp-seg-btn" onClick={() => chooseView(true)}>
              3D
            </button>
          </div>
        </div>
        {view3d && !phone ? (
          <>
            <div className="wp-stage wp-stage--3d">
              <Board3D key={model3} board={model3} pins={pins3} focus={focus3} wires={wires3} label={name3} />
            </div>
            <div
              className={`wp-chip wp-chip--inline${isSafety ? ' wp-chip--safety' : ''}`}
              style={{ borderColor: isSafety ? undefined : color }}
            >
              {isSafety ? <Icon name="usbOff" className="wp-chip-icon" /> : null}
              <span className="wp-chip-from">{step.from}</span>
              <span className="wp-chip-to">{isSafety ? step.to : `→ ${step.to}`}</span>
            </div>
          </>
        ) : (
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
              {isSafety ? <Icon name="usbOff" className="wp-chip-icon" /> : null}
              <span className="wp-chip-from">{step.from}</span>
              <span className="wp-chip-to">{isSafety ? step.to : `→ ${step.to}`}</span>
            </div>
          </div>
        </div>
        )}
        <div className="wp-legend" aria-hidden="true">
          {LEGEND.map(([label, swatch]) => (
            <span className="wp-legend-item" key={label}>
              <i className="wp-swatch" style={{ background: swatch }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <section className="wp-current" aria-label="ขั้นปัจจุบัน">
        <div className="wp-stepbar">
          <span className="wp-counter">
            ขั้น <strong>{index + 1}</strong> จาก {count}
          </span>
          <strong>{isSafety ? 'USB' : step.pin}</strong>
        </div>
        <div className="wp-progress" aria-hidden="true">
          <span style={{ width: `${((index + 1) / count) * 100}%` }} />
        </div>
        <p key={`text-${index}`} className="wp-step-text" aria-live="polite">
          {step.text}
        </p>
        {step.warn ? (
          <div className="wp-warn" role="alert">
            <Icon name="warning" />
            <span>{step.warn}</span>
          </div>
        ) : null}
        {navButtons}
      </section>
      {view3d && phone ? (
        <Board3DSheet
          title={name3}
          className="wp-sheet"
          onClose={() => chooseView(false)}
          footer={
            <>
              <div
                className={`wp-chip wp-chip--inline${isSafety ? ' wp-chip--safety' : ''}`}
                style={{ borderColor: isSafety ? undefined : color }}
              >
                {isSafety ? <Icon name="usbOff" className="wp-chip-icon" /> : null}
                <span className="wp-chip-from">{step.from}</span>
                <span className="wp-chip-to">{isSafety ? step.to : `→ ${step.to}`}</span>
              </div>
              <p key={index} className="wp-sheet-step">
                <strong>ขั้น {index + 1}/{count}</strong> {step.text}
                {step.warn && <span className="wp-warn">{step.warn}</span>}
              </p>
              {navButtons}
            </>
          }
        >
          <Board3D key={model3} board={model3} pins={pins3} focus={focus3} wires={wires3} touchAction="none" label={name3} />
        </Board3DSheet>
      ) : null}

      <section className="wp-checklist" aria-label="เช็กลิสต์ทีละขั้น">
        <div className="wp-checklist-head">
          <h2 className="wp-checklist-title">เช็กลิสต์</h2>
          <span className="wp-check-count">
            ต่อแล้ว {doneCount} จาก {count}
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
                  <span className="wp-checkbox">
                    <Icon name="check" />
                  </span>
                </button>
                <button
                  type="button"
                  className="wp-step-link"
                  onClick={() => {
                    setStepIndex(i);
                    stage.current.scrollIntoView({ block: 'start' });
                    stage.current.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
                  }}
                  aria-current={current ? 'step' : undefined}
                >
                  <span className="wp-step-label">{s.text}</span>
                  <span className="wp-step-num">{i + 1}</span>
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
