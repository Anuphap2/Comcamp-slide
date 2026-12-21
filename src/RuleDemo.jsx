import { useEffect, useRef, useState } from 'react';
import './styles/rule-demo.css';

const rules = [
  { name: 'แสง', metric: 'Light', center: 350, band: 25, step: 1, unit: '', action: 'เปิดไฟอุ่น', color: '#ffbf65' },
  { name: 'อุณหภูมิ', metric: 'Temp', center: 30, band: 0.8, step: 0.1, unit: '°C', action: 'เตือนสีแดง', color: '#ff8c87' },
];

export function RuleDemo() {
  const [rule, select] = useState(rules[0]);
  return <div className="rule-demo">
    <div className="rd-panel">
      <div className="rd-switch" data-metric={rule.metric} role="group" aria-label="จำลองกฎ">
        {rules.map(item => <button type="button" key={item.metric} aria-pressed={item === rule}
          onClick={() => select(item)}>{item.name}</button>)}
      </div>
      <RulePreview key={rule.metric} rule={rule} />
    </div>
  </div>;
}

function RulePreview({ rule }) {
  const { name, metric, center, band, step, unit, action, color } = rule;
  const low = center - band, high = center + band;
  const below = metric === 'Light';
  const offset = (below ? -2 : 2) * band;
  const [value, setValue] = useState(center + offset);
  const [active, setActive] = useState(true);
  const [playing, setPlaying] = useState(false);
  const slider = useRef(null);
  const frame = useRef(null);
  const holding = value >= low && value <= high;

  // Match evalUserRule() in SmartRoom.ino, including equality at both edges.
  function update(next) {
    setValue(next);
    if (next < low) setActive(below);
    if (next > high) setActive(!below);
  }

  function stop() {
    cancelAnimationFrame(frame.current);
    setPlaying(false);
  }

  useEffect(() => {
    const slide = slider.current.closest('.slide');
    slide?.addEventListener('slideleave', stop);
    return () => {
      slide?.removeEventListener('slideleave', stop);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function play() {
    if (playing) return stop();
    // Visit the center from both directions so the same reading shows two outcomes.
    const stops = [center + offset, center, center - offset, center];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let leg = 0;
    let start = performance.now() + 600;
    update(stops[0]);
    setPlaying(true);
    function tick(now) {
      if (now >= start) {
        const t = reduced ? 1 : Math.min(1, (now - start) / 1050);
        const eased = 1 - (1 - t) ** 3;
        const next = stops[leg] + (stops[leg + 1] - stops[leg]) * eased;
        update(Number((Math.round(next / step) * step).toFixed(1)));
        if (t === 1) {
          leg++;
          if (leg === stops.length - 1) return stop();
          start = now + (reduced ? 1650 : 950);
        }
      }
      frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }

  return <>
    <div className="rd-rule"><b>IF</b> {metric} {below ? '<' : '>'} {center}{unit}
      <b>THEN</b> {action}
    </div>
    <div className="rd-sensor" data-holding={holding}>
      <button className="rd-play" type="button" onClick={play}>
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
          <path d={playing ? 'M4 4h12v12H4Z' : 'M5 2 18 10 5 18Z'} />
        </svg>
        {playing ? 'หยุดตัวอย่าง' : 'เล่นตัวอย่าง'}
      </button>
      <strong>{value}{unit}</strong>
      <input ref={slider} type="range" min={center - 5 * band} max={center + 5 * band} step={step}
        aria-label={'ค่า' + name + 'จำลอง'} aria-valuetext={value + unit}
        value={value} onPointerDown={stop} onChange={event => { stop(); update(event.target.valueAsNumber); }} />
    </div>
    <div className="rd-limits">
      <span>{below ? 'เริ่ม' : 'หยุด'} &lt; {low}{unit}</span>
      <span>{below ? 'หยุด' : 'เริ่ม'} &gt; {high}{unit}</span>
    </div>
    <div className="rd-result" role="status" data-lit={active} style={{ '--lamp': active ? color : '#abb9c7' }}>
      <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
        <path d="M12 22C12 18 8 18 8 12a8 8 0 1 1 16 0c0 6-4 6-4 10Z" fill={active ? 'currentColor' : 'none'} />
        <path d="M13 26h6m-4 3h2" />
        {active && <path d="M2 12h2m24 0h2M4 4l1.5 1.5M28 4l-1.5 1.5" />}
      </svg>
      <div><strong>{active ? action : 'กฎยังไม่ทำงาน'}</strong>
        <div>{holding ? 'อยู่ในช่วงกันกะพริบ · คงสถานะเดิม' : 'ช่วงกันกะพริบ ' + low + '–' + high + unit}</div>
      </div>
    </div>
  </>;
}
