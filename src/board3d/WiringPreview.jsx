import { Board3D } from './Board3D.jsx';
import { BoardStepper } from './BoardStepper.jsx';
import { pinLabel3d } from './pins3d.js';

export function WiringPreview({ steps, index, done, finished, onBack, onNext, ...viewer }) {
  const step = steps[index];
  const pin = step.pin3 ?? step.pin;
  const color = step.color || '#00878f';
  const pins = [];
  if (pin) pins.push({ key: pin, label: pinLabel3d(pin), color });
  if (step.end) pins.push({ key: step.end, label: step.from, color });

  // Deck steps are sequential. Companion can skip unchecked steps via its checklist.
  const wires = {};
  for (let i = 0; i <= index; i++) {
    if (done && i < index && !done[i]) continue;
    const { end, link } = steps[i];
    if (end) wires[end] = true;
    if (Array.isArray(link)) {
      for (const key of link) wires[key] = true;
    } else if (link) wires[link] = true;
  }

  return (
    <>
      <BoardStepper onBack={index ? onBack : null} onNext={onNext} final={index === steps.length - 1} finished={finished}>
        {step.from === 'USB' ? `USB · ${step.to}` : `${step.from} → ${pinLabel3d(pin)}`}
      </BoardStepper>
      <Board3D {...viewer} pins={pins} focus={pins.map((p) => p.key)} wires={wires} />
    </>
  );
}
