import { useEffect, useRef, useState } from 'react';
import { Board3D } from './Board3D.jsx';
import { Board3DSheet, usePhone } from './Board3DSheet.jsx';
import { BOARD_NAMES, pinLabel3d } from './pins3d.js';
import { wiring } from '../companion/content/wiring.js';
import './slide-board3d.css';

// Place the longer axis of each circuit across the wide slide panel.
const SIDE_VIEW = [90, 30];
const FRONT_VIEW = [0, 30];

// Keep the projected circuit clear. Only the connection being discussed needs labels.
function WiringView({ id, ...viewer }) {
  const [index, setIndex] = useState(0);
  const steps = wiring[id].steps.filter((s) => s.pin);
  const overview = id === 'room-wiring' || id === 'curtain-wires' ? FRONT_VIEW : SIDE_VIEW;
  const step = steps[index - 1]; // Index zero is the complete circuit.
  const count = steps.length + 1;
  const move = (delta) => (event) => {
    setIndex((current) => (current + delta + count) % count);
    if (event.detail > 0) event.currentTarget.blur();
  };
  const pins = [];
  const wires = {};
  for (const s of steps) {
    if (step && s !== step) continue;
    if (s.end) wires[s.end] = true;
    if (s.link) wires[s.link] = true;
  }
  if (step) {
    const key = step.pin3 ?? step.pin;
    pins.push({ key, label: pinLabel3d(key), color: step.color });
    if (step.end) pins.push({ key: step.end, label: step.from, color: step.color });
  }
  return (
    <div className="b3d-wiring-view">
      <div className="b3d-stepper" role="group" aria-label="เลือกจุดต่อสาย">
        <button type="button" aria-label="ขั้นก่อนหน้า" onClick={move(-1)} />
        <span role="status" aria-atomic="true">
          {step ? `${step.from} → ${pinLabel3d(step.pin3 ?? step.pin)}` : 'ภาพรวมวงจร'}
        </span>
        <button type="button" aria-label="ขั้นถัดไป" onClick={move(1)} />
      </div>
      <Board3D {...viewer} overview={overview} pins={pins} wires={wires} focus={pins.map((p) => p.key)} />
    </div>
  );
}

// 2D is the default on every slide entry; 3D is dropped (WebGL freed) when the slide is left.
export function useBoard3D() {
  const ref = useRef(null);
  const [mode, setMode] = useState('2d');
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const slide = ref.current?.closest('.slide');
    if (!slide) return undefined;
    const reset = () => setMode('2d');
    setDark(slide.classList.contains('slide-lab'));
    slide.addEventListener('slideenter', reset);
    slide.addEventListener('slideleave', reset);
    return () => {
      slide.removeEventListener('slideenter', reset);
      slide.removeEventListener('slideleave', reset);
    };
  }, []);
  return { ref, mode, setMode, dark };
}

export function BoardSwitch({ mode, onChange }) {
  const pick = (next) => (event) => {
    onChange(next);
    // A mouse click must not leave a focused button behind: Space/arrows go back to the deck.
    if (event.detail > 0) event.currentTarget.blur();
  };
  return (
    <div className="b3d-switch" role="group" aria-label="มุมมองบอร์ด">
      {[['2d', '2D'], ['3d', '3D']].map(([value, text]) => (
        <button
          key={value}
          type="button"
          className="b3d-seg"
          aria-pressed={mode === value}
          onClick={pick(value)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

// Phones: the 2D `fallback` stays in the slide and the model opens in a full-screen box.
// `board`/`pins` override the wiring lookup for slides that are not wiring steps.
export function SlideBoard3D({
  id,
  dark,
  focus = null,
  markFocus,
  onClose,
  fallback = null,
  board: boardProp,
  pins: pinsProp,
}) {
  const board = boardProp ?? wiring[id]?.model ?? wiring[id]?.board ?? 'uno';
  const phone = usePhone();
  const title = `${BOARD_NAMES[board]} แบบ 3 มิติ`;
  const viewer = { board, dark, label: title, touchAction: phone ? 'none' : undefined };
  const model = pinsProp ? (
    <Board3D {...viewer} pins={pinsProp} focus={focus} markFocus={markFocus} />
  ) : (
    <WiringView {...viewer} id={id} />
  );
  if (phone) {
    return (
      <>
        {fallback}
        <Board3DSheet title={title} dark={dark} onClose={onClose}>
          {model}
        </Board3DSheet>
      </>
    );
  }
  return <div className="slide-b3d">{model}</div>;
}

// Standalone figure: 2D content is `children`; 3D takes the same cell.
// `ratio` (w / h of the 2D drawing) locks the cell so 2D <-> 3D does not move the layout.
// `aim`: a pin key the camera frames without highlighting it.
export function Board3DFigure({ id, board, pins, aim = null, ratio, children }) {
  const { ref, mode, setMode, dark } = useBoard3D();
  return (
    <div
      className={`b3d-figure${ratio ? ' b3d-figure-ratio' : ''}`}
      style={ratio ? { '--b3d-ratio': ratio } : undefined}
      ref={ref}
    >
      <BoardSwitch mode={mode} onChange={setMode} />
      {mode === '3d' ? (
        <SlideBoard3D
          id={id}
          board={board}
          pins={pins}
          focus={aim}
          markFocus={!aim}
          dark={dark}
          onClose={() => setMode('2d')}
          fallback={<div className="b3d-2d">{children}</div>}
        />
      ) : (
        <div className="b3d-2d">{children}</div>
      )}
    </div>
  );
}
