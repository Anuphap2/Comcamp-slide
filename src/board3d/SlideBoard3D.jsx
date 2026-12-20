import { useEffect, useRef, useState } from 'react';
import { Board3D } from './Board3D.jsx';
import { Board3DSheet, usePhone } from './Board3DSheet.jsx';
import { wiring } from '../companion/content/wiring.js';
import './slide-board3d.css';

const BOARD_NAMES = { uno: 'Arduino Uno R3', esp: 'NodeMCU ESP8266', 'uno-lcd': 'Arduino Uno R3 + LCD 1602 I2C' };

// One hotspot per distinct pin, coloured like the first wire that uses it in the 2D player.
// Steps with an `end` (a part pin modelled in the scene) label that end too.
function pinsFor(id) {
  const seen = new Map();
  for (const step of wiring[id]?.steps ?? []) {
    const color = step.color || '#00878f';
    if (step.pin && !seen.has(step.pin)) seen.set(step.pin, { key: step.pin, label: step.pin, color });
    if (step.end) seen.set(step.end, { key: step.end, label: step.from, color });
  }
  return [...seen.values()];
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
  const pins = pinsProp ?? pinsFor(id);
  const phone = usePhone();
  if (phone) {
    return (
      <>
        {fallback}
        <Board3DSheet title={`${BOARD_NAMES[board]} แบบ 3 มิติ`} dark={dark} onClose={onClose}>
          <Board3D
            board={board}
            pins={pins}
            focus={focus}
            markFocus={markFocus}
            dark={dark}
            touchAction="none"
            label={`${BOARD_NAMES[board]} แบบ 3 มิติ`}
          />
        </Board3DSheet>
      </>
    );
  }
  return (
    <div className="slide-b3d">
      <Board3D
        board={board}
        pins={pins}
        focus={focus}
        markFocus={markFocus}
        dark={dark}
        label={`${BOARD_NAMES[board]} แบบ 3 มิติ`}
      />
    </div>
  );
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
