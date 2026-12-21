import { useState } from 'react';
import './styles/rule-demo.css';

const rules = [
  { name: 'แสง', metric: 'Light', center: 350, band: 25, step: 1, unit: '', action: 'เปิดไฟอุ่น', color: '#ffbf65' },
  { name: 'อุณหภูมิ', metric: 'Temp', center: 30, band: 0.8, step: 0.1, unit: '°C', action: 'เตือนสีแดง', color: '#ff8c87' },
];

export function RuleDemo() {
  const [rule, select] = useState(rules[0]);
  return <div className="rule-demo">
    <div className="rd-panel">
      <div className="rd-switch" role="group" aria-label="จำลองกฎ">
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
  const [value, setValue] = useState(center + (below ? -2 : 2) * band);
  const [active, setActive] = useState(true);
  const holding = value >= low && value <= high;

  // Match evalUserRule() in SmartRoom.ino, including equality at both edges.
  function update(event) {
    const next = event.target.valueAsNumber;
    setValue(next);
    if (next < low) setActive(below);
    if (next > high) setActive(!below);
  }

  return <>
    <div className="rd-rule"><b>IF</b> {metric} {below ? '<' : '>'} {center}{unit}
      <b>THEN</b> {action}
    </div>
    <label className="rd-sensor">
      <span>ค่า{name}จำลอง</span>
      <strong>{value}{unit}</strong>
      <input type="range" min={center - 5 * band} max={center + 5 * band} step={step}
        aria-label={'ค่า' + name + 'จำลอง'} aria-valuetext={value + unit}
        value={value} onChange={update} />
    </label>
    <div className="rd-limits">
      <span>{below ? 'เริ่ม' : 'หยุด'} &lt; {low}{unit}</span>
      <span>{below ? 'หยุด' : 'เริ่ม'} &gt; {high}{unit}</span>
    </div>
    <div className="rd-result" role="status" style={{ '--lamp': active ? color : '#abb9c7' }}>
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
