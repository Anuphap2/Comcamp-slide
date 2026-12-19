import { useEffect, useRef, useState } from 'react';
import { Board3D } from './Board3D.jsx';
import { Board3DSheet, usePhone } from './Board3DSheet.jsx';
import { wiring } from '../companion/content/wiring.js';
import './slide-board3d.css';

const BOARD_NAMES = { uno: 'Arduino Uno R3', esp: 'NodeMCU ESP8266' };

// One hotspot per distinct pin, coloured like the first wire that uses it in the 2D player.
function pinsFor(id) {
  const seen = new Map();
  for (const step of wiring[id]?.steps ?? []) {
    if (step.pin && !seen.has(step.pin)) {
      seen.set(step.pin, { key: step.pin, label: step.pin, color: step.color || '#00878f' });
    }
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
export function SlideBoard3D({ id, dark, focus = null, onClose, fallback = null }) {
  const board = wiring[id]?.board ?? 'uno';
  const phone = usePhone();
  if (phone) {
    return (
      <>
        {fallback}
        <Board3DSheet title={`${BOARD_NAMES[board]} แบบ 3 มิติ`} dark={dark} onClose={onClose}>
          <Board3D
            board={board}
            pins={pinsFor(id)}
            focus={focus}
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
        pins={pinsFor(id)}
        focus={focus}
        dark={dark}
        label={`${BOARD_NAMES[board]} แบบ 3 มิติ`}
      />
    </div>
  );
}

// Standalone figure for slides without a board drawing of their own (room-power):
// 2D content is `children`; 3D takes the same cell.
export function Board3DFigure({ id, children }) {
  const { ref, mode, setMode, dark } = useBoard3D();
  return (
    <div className="b3d-figure" ref={ref}>
      <BoardSwitch mode={mode} onChange={setMode} />
      {mode === '3d' ? (
        <SlideBoard3D
          id={id}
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
