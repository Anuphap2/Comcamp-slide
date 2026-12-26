import { useId, useRef, useState } from 'react';
import { boards } from './boards.js';
import { Icon } from './icons.jsx';
import { WiringPreview } from '../board3d/WiringPreview.jsx';
import { Board3DSheet } from '../board3d/Board3DSheet.jsx';
import { BOARD_NAMES } from '../board3d/pins3d.js';
import { thaiKeep } from '../thaiWrap.js';
import './wiring.css';

const ZOOM = 1.55;
const STAGE_RATIO = 5 / 3; // .wp-stage aspect-ratio
const FALLBACK_COLOR = '#00878f';
const POWER = 'red';
const GROUND = 'black';

// Keep "A → B" and "ราง +" on one line.
const keep = (text) =>
  thaiKeep(text)
    .replace(/ → /g, '\u00a0→\u00a0')
    .replace(/(ราง|ขา|R) ([+−]|220Ω)/g, '$1\u00a0$2')
    .replace(/ขา(แรก|ยาว|สั้น)/g, 'ขา\u2060$1');

// Ticks are stored as the texts of the finished steps: a reworded or moved step can never inherit another one's tick.
function readDone(key, steps) {
  let saved = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(parsed)) saved = parsed;
  } catch {}
  return steps.map((step) => saved.includes(step.text));
}

function writeDone(key, steps, value) {
  try {
    localStorage.setItem(key, JSON.stringify(steps.filter((_, i) => value[i]).map((step) => step.text)));
  } catch {}
}

const firstUndone = (done) => Math.max(0, done.indexOf(false));

// Every wire that uses a rail gets its own hole, in step order.
function placeSteps(steps, board) {
  const used = { RP: 0, RN: 0 };
  const hole = (rail) => {
    const { x, y, step } = board.rail[rail];
    return { x: x + step * used[rail]++, y };
  };
  return steps.map((step) => {
    const links = (step.links ?? []).map(([pin, rail]) => ({ pin: board.pins[pin], hole: hole(rail), rail }));
    const at = board.rail[step.pin] ? hole(step.pin) : board.pins[step.pin] ?? (step.from === 'USB' ? board.usb : null);
    return { at, links, onRail: links.length > 0 || !!board.rail[step.pin] };
  });
}

// The part of the board shown in the stage, in board units. Only rail steps look past the photo's edge.
function frame({ at, links, onRail }, board, overview) {
  const zoom = overview ? 1.2 : ZOOM;
  const w = board.width / zoom;
  const h = w / STAGE_RATIO;
  const cx = links.length ? (links[0].pin.x + links[0].hole.x) / 2 : at ? at.x : board.width / 2;
  const cy = at && !overview ? at.y : board.height / 2;
  const x = Math.max(0, Math.min(board.width - w, cx - w / 2));
  const y = onRail
    ? board.rail.from < 0 ? board.rail.from : board.rail.to - h
    : Math.max(0, Math.min(board.height - h, cy - h / 2));
  return { x, y, w, h };
}

// Label spot inside the frame: the half away from the target, shifted toward the middle.
function chipSpot(point, view) {
  if (!point) return { x: view.x + view.w / 2, y: view.y + view.h / 2 };
  const px = (point.x - view.x) / view.w;
  const py = (point.y - view.y) / view.h;
  const x = Math.max(0.27, Math.min(0.73, px + (px <= 0.5 ? 0.25 : -0.25)));
  return { x: view.x + x * view.w, y: view.y + (py < 0.5 ? 0.76 : 0.22) * view.h };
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

function Rails({ board }) {
  const { from, to, RP, RN } = board.rail;
  const holes = Array.from({ length: Math.floor(board.width / 37) }, (_, i) => 18 + i * 37);
  return (
    <g className="wp-rails">
      <rect x="0" y={from + 14} width={board.width} height={to - from - 28} rx="16" />
      {[['+', RP, '#dc2626'], ['−', RN, '#111827']].map(([sign, { y }, color]) => (
        <g key={sign} fill={color} stroke={color}>
          {holes.map((x) => <circle key={x} cx={x} cy={y} r="5" opacity="0.35" stroke="none" />)}
          <path d={`M0 ${y + (sign === '+' ? -25 : 25)}H${board.width}`} strokeWidth="5" />
        </g>
      ))}
    </g>
  );
}

export function WiringPlayer({ item }) {
  const steps = Array.isArray(item?.steps) ? item.steps : [];
  const count = steps.length;
  const slideKey = item?.id || item?.title || 'slide';
  const storageKey = `companion.wiring.${slideKey}.done`;
  const [done, setDone] = useState(() => readDone(storageKey, steps));
  const [{ stepIndex, back }, move] = useState(() => ({ stepIndex: firstUndone(done), back: false }));
  const setStepIndex = (next) => move((now) => ({ stepIndex: next, back: next < now.stepIndex }));
  const [view3d, setView3d] = useState(false); // the 3D box is open (same dialog as "ดู 3D" on the other boards)
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const maskId = `wp-mask-${uid}`;

  const player = useRef(null);
  const card = useRef(null);

  const board = boards[item?.board] || boards.uno;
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

  const isSafety = step.kind === 'safety';
  const places = placeSteps(steps, board);
  const place = places[index];
  const view = frame(place, board, !!step.avoid); // step back to show the pins to avoid too
  const color = step.color || FALLBACK_COLOR;
  const target = place.links[0]?.hole ?? place.at;
  const chip = chipSpot(place.links.length ? { x: place.links[0].pin.x, y: board.rail.from < 0 ? 0 : board.height } : target, view);
  const newWire = !step.kind;
  const currentPaths = place.links.length
    ? place.links.map(({ pin, hole }) => wirePath(pin, hole))
    : newWire && target ? [wirePath(chip, target)] : [];
  const rings = place.links.length ? place.links.flatMap(({ pin, hole, rail }) => [pin, hole].map((p) => ({ ...p, color: rail === 'RP' ? POWER : color })))
    : target ? [{ ...target, color }] : [];
  // Which colours this slide really uses.
  const colors = [...new Set(steps.filter((s) => s.pin).map((s) => s.color))];
  const signals = colors.filter((c) => c !== POWER && c !== GROUND);
  const legend = [
    colors.includes(POWER) && [item.board === 'esp' ? 'ไฟ 3V3' : 'ไฟเลี้ยง', [POWER]],
    colors.includes(GROUND) && ['GND', ['#475569']],
    signals.length > 0 && ['สัญญาณ', signals],
  ].filter(Boolean);
  const doneCount = done.filter(Boolean).length;
  const model3 = item?.model ?? (item?.board === 'esp' ? 'esp' : 'uno');
  const name3 = `${BOARD_NAMES[model3]} แบบ 3 มิติ`;

  const setDoneAt = (i, value) => {
    setDone((prev) => {
      const next = [...prev];
      next[i] = typeof value === 'boolean' ? value : !next[i];
      writeDone(storageKey, steps, next);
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
  const previousStep = () => setStepIndex(index - 1);
  const navButtons = (
    <div className="wp-nav">
      <button
        type="button"
        className="wp-btn wp-btn--tonal"
        onClick={previousStep}
        disabled={index === 0}
        aria-label="ขั้นก่อนหน้า"
      >
        <Icon name="chevronLeft" />
      </button>
      <button type="button" className={`wp-btn wp-btn--filled${finished ? ' wp-btn--finished' : ''}`} onClick={completeStep} disabled={finished}>
        <Icon name={finished ? 'doneAll' : 'check'} />
        <span>{finished ? 'ครบทุกขั้นแล้ว' : isLast ? 'เช็กขั้นสุดท้าย' : 'เสร็จแล้ว · ขั้นต่อไป'}</span>
      </button>
    </div>
  );

  // Finished wires: a jumper stays drawn, any other wire leaves a short lead out of its hole.
  const doneWires = places.map(({ at, links }, i) => {
    if (!done[i] || i === index || !steps[i].pin || (!links.length && !at)) return null;
    const out = at && at.y < board.height / 2 ? -46 : 46;
    const paths = links.length
      ? links.map(({ pin, hole }) => wirePath(pin, hole))
      : [`M ${at.x} ${at.y} v ${out}`];
    return paths.map((d, k) => (
      <path key={`${i}-${k}`} d={d} fill="none" stroke={steps[i].color} strokeWidth="11" strokeLinecap="round" opacity={links.length ? 0.5 : 0.8} />
    ));
  });
  const railSigns = place.onRail ? [['+', board.rail.RP, '#dc2626'], ['−', board.rail.RN, '#111827']] : [];
  const pct = (value, from, size) => `${(((value - from) / size) * 100).toFixed(2)}%`;

  return (
    <div className="wiring-player" data-dir={back ? 'back' : 'on'} ref={player}>
      {index === 0 && item.intro ? <p className="wp-intro">{keep(item.intro)}</p> : null}

      <div className="wp-stage-wrap">
        <div className="wp-stage">
          <div
            className="wp-board"
            style={{
              // One width for every step; stepping back to see more is part of the same move.
              width: `${100 * ZOOM}%`,
              aspectRatio: `${board.width} / ${board.height}`,
              transform: `scale(${board.width / ZOOM / view.w}) translate(${pct(-view.x, 0, board.width)}, ${pct(-view.y, 0, board.height)})`,
            }}
          >
            <img
              className="wp-board-img"
              src={board.image}
              width={board.width}
              height={board.height}
              alt={`ภาพบอร์ด ${boardName}`}
              draggable={false}
            />
            <svg
              className="wp-overlay"
              viewBox={`0 0 ${board.width} ${board.height}`}
              aria-hidden="true"
              focusable="false"
            >
              <Rails board={board} />
              {doneWires}
              {currentPaths.length ? (
                <g key={`wire-${index}`}>
                  <mask id={maskId} maskUnits="userSpaceOnUse" x="-100" y="-300" width={board.width + 200} height={board.height + 600}>
                    {currentPaths.map((d) => (
                      <path
                        key={d}
                        d={d}
                        className="wp-mask-draw"
                        pathLength="1"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="36"
                        strokeLinecap="round"
                        strokeDasharray="1"
                        strokeDashoffset="1"
                      />
                    ))}
                  </mask>
                  <g mask={`url(#${maskId})`} fill="none" strokeLinecap="round">
                    {currentPaths.map((d, i) => (
                      <g key={d}>
                        <path d={d} stroke="#fff" strokeWidth="18" />
                        <path d={d} stroke={place.links[i]?.rail === 'RP' ? POWER : color} strokeWidth="11" />
                      </g>
                    ))}
                  </g>
                </g>
              ) : null}
              {rings.map((p, i) => (
                <g key={`pin-${index}-${i}`} fill="none">
                  <circle cx={p.x} cy={p.y} r="25" stroke="#fff" strokeWidth="14" />
                  <circle cx={p.x} cy={p.y} r="25" stroke={p.color} strokeWidth="8" />
                  <circle cx={p.x} cy={p.y} r="25" className="wp-ping" stroke={p.color} strokeWidth="8" />
                </g>
              ))}
              {(step.avoid ?? []).map((key) => {
                const { x, y } = board.pins[key];
                return (
                  <g key={key} fill="none" strokeLinecap="round">
                    <path d={`M${x - 22} ${y - 22}l44 44m0 -44l-44 44`} stroke="#fff" strokeWidth="20" />
                    <path d={`M${x - 22} ${y - 22}l44 44m0 -44l-44 44`} stroke="#dc2626" strokeWidth="11" />
                  </g>
                );
              })}
            </svg>
          </div>
          {railSigns.map(([sign, { y }, fill]) => (
            <span className="wp-rail-sign" key={sign} style={{ top: pct(y, view.y, view.h), background: fill }}>{sign}</span>
          ))}
          <div
            className={`wp-chip${isSafety ? ' wp-chip--safety' : ''}`}
            style={{
              left: pct(chip.x, view.x, view.w),
              top: pct(chip.y, view.y, view.h),
              borderColor: isSafety ? undefined : color === GROUND ? '#94a3b8' : color,
            }}
          >
            {step.from === 'USB' ? <Icon name="usbOff" className="wp-chip-icon" /> : null}
            <span className="wp-chip-from">{keep(step.from)}</span>
            <span className="wp-chip-to">{keep(newWire ? `→ ${step.to}` : step.to)}</span>
          </div>
        </div>
        <div className="wp-legend">
          {legend.map(([label, swatches]) => (
            <span className="wp-legend-item" key={label}>
              <span className="wp-swatch">{swatches.map((c) => <i key={c} style={{ background: c }} />)}</span>
              {label}
            </span>
          ))}
          <button type="button" className="wp-btn wp-btn--tonal wp-3d" aria-haspopup="dialog" onClick={() => setView3d(true)}>
            ดู 3D
          </button>
        </div>
      </div>

      <section className="wp-current" aria-label="ขั้นปัจจุบัน" tabIndex={-1} ref={card}>
        <span className="wp-counter">
          ขั้น <strong>{index + 1}</strong> จาก {count}
        </span>
        <div className="wp-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(index + 1) / count})` }} />
        </div>
        <p key={`text-${index}`} className="wp-step-text" aria-live="polite">
          {keep(step.text)}
        </p>
        {step.warn ? (
          <div className="wp-warn" role="alert">
            <Icon name="warning" />
            <span>{keep(step.warn)}</span>
          </div>
        ) : null}
        {navButtons}
      </section>
      {view3d ? (
        <Board3DSheet
          title={name3}
          className="wp-sheet"
          onClose={() => setView3d(false)}
          footer={
            <p key={index} className="wp-sheet-step" tabIndex={0}>
              <strong>{finished ? 'ครบทุกขั้นแล้ว' : `ขั้น ${index + 1}/${count}`}</strong> {keep(step.text)}
              {step.warn && <span className="wp-warn">{keep(step.warn)}</span>}
            </p>
          }
        >
          <WiringPreview
            key={model3}
            board={model3}
            steps={steps}
            index={index}
            done={done}
            finished={finished}
            onBack={previousStep}
            onNext={completeStep}
            touchAction="none"
            label={name3}
          />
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
                    player.current.scrollIntoView({ block: 'start' });
                    card.current.focus({ preventScroll: true });
                  }}
                  aria-current={current ? 'step' : undefined}
                >
                  <span className="wp-step-label">{keep(s.text)}</span>
                  <span className="wp-step-num">{i + 1}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      {item.outro ? <footer className="wp-outro">{keep(item.outro)}</footer> : null}
    </div>
  );
}
