import { Board3D } from './Board3D.jsx';
import { BoardStepper } from './BoardStepper.jsx';
import { pinLabel3d } from './pins3d.js';

const WIRING_ORBIT = [10, 40];

// The part end of a supply jumper is a rail hole, not a part leg.
const isRail = (key) => /^(LINK|BB)_/.test(key);

export function WiringPreview({ steps, index, done, finished, onBack, onNext, ...viewer }) {
  const step = steps[index];
  const pin = step.pin3 ?? step.pin;
  const color = step.color || '#00878f';
  const pins = [];
  if (pin) pins.push({ key: pin, label: pinLabel3d(pin), color });
  if (step.end) {
    pins.push({
      key: step.end,
      label: isRail(step.end) ? pinLabel3d(step.end) : step.from,
      color,
      // A leg one hole behind its rail hole: lift its label clear of the rail's.
      stem: step.pin3 ? '4.4em' : undefined,
    });
  }

  // Deck steps are sequential. Companion can skip unchecked steps via its checklist.
  const wires = {};
  for (let i = 0; i <= index; i++) {
    if (done && i < index && !done[i]) continue;
    if (steps[i].end) wires[steps[i].end] = true;
  }

  return (
    <>
      <BoardStepper onBack={index ? onBack : null} onNext={onNext} final={index === steps.length - 1} finished={finished}>
        {`${step.from} ${step.kind ? '·' : '→'} ${step.to}`}
      </BoardStepper>
      <Board3D {...viewer} overview={viewer.board === 'uno-bell' ? WIRING_ORBIT : undefined} pins={pins} focus={pins.map((p) => p.key)} wires={wires} />
    </>
  );
}
