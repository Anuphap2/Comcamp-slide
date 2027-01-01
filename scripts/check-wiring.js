// Checks that the wiring guide and the phone wiring steps use the same pins as the lab sketches.
// Run: npm run check:wiring
import { readFileSync } from 'node:fs';
import { wiring } from '../src/companion/content/wiring.js';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const guide = read('../WIRING_GUIDE.md');
const checker = read('../sketches/WiringCheck/WiringCheck.ino');

// `pins` maps a name in the sketch to the part it drives.
const labs = [
  { id: 1, sketch: 'SmartDisplay', steps: ['bell-wires'], i2c: true,
    pins: ['BTN_BELL', 'BTN_DND', 'LED_OK', 'LED_WARN', 'BUZZER'] },
  { id: 2, sketch: 'SmartDoorRFID', steps: ['rfid-wires'], spi: true,
    pins: ['RST_PIN', 'SS_PIN', 'SERVO_PIN', 'BTN_EXIT', 'LED_OK', 'LED_WARN', 'BUZZER'] },
  { id: 3, sketch: 'SmartCurtain', steps: ['curtain-wires'],
    pins: ['DHT_PIN', 'LDR_PIN', 'SERVO_PIN', 'BTN_PAGE', 'BTN_MODE', 'LED_OK', 'LED_WARN', 'BUZZER'] },
  { id: 4, sketch: 'SmartSecurity', steps: ['security-wires'],
    pins: ['SENSOR_PIN', 'BTN_ACK', 'LED_OK', 'LED_WARN', 'BUZZER'] },
  // The phone teaches the D7 button on its own page, so it is not in the steps of room-wiring.
  { id: 5, sketch: 'SmartHome_Starter', esp: true, steps: ['room-wiring'], onPhoneElsewhere: ['D7'] },
  { id: 5, sketch: 'SmartRoom', esp: true, steps: ['room-wiring'], onPhoneElsewhere: ['D7'] },
];

const label = pin => (/^\d+$/.test(pin) ? 'D' + pin : pin);

function sketchPins(lab) {
  const code = read(`../sketches/${lab.sketch}/${lab.sketch}.ino`);
  const pins = new Set();
  for (const name of lab.pins ?? []) {
    const match = code.match(new RegExp(`const int ${name}\\s*=\\s*(\\w+);`));
    if (!match) throw new Error(`${lab.sketch}.ino: cannot find ${name}`);
    pins.add(label(match[1]));
  }
  if (lab.esp) {
    for (const [, pin] of code.match(/const int R = .*;/)[0].matchAll(/= (D\d)/g)) pins.add(pin);
    pins.add(code.match(/DHT climate\((D\d)/)[1]);
    if (/analogRead\(A0\)/.test(code)) pins.add('A0');
  }
  if (lab.i2c) pins.add('A4').add('A5');
  if (lab.spi) pins.add('D11').add('D12').add('D13');
  return pins;
}

const signal = text => text.match(/\b(?:D\d{1,2}|A[0-5])\b/g) ?? [];

function guidePins(id) {
  const section = guide.split(/^## /m).find(part => part.startsWith(`LAB ${id} `));
  if (!section) throw new Error(`WIRING_GUIDE.md: no section for LAB ${id}`);
  // Only the wire checklist counts. Its board side is in bold, so hole names such as A17 are not read as pins.
  const wires = section.split('\n').filter(line => line.startsWith('- [ ] สาย'));
  return new Set(wires.flatMap(line => (line.match(/\*\*[^*]+\*\*/g) ?? []).flatMap(signal)));
}

let errors = 0;
const compare = (where, expected, actual) => {
  const missing = [...expected].filter(pin => !actual.has(pin));
  const extra = [...actual].filter(pin => !expected.has(pin));
  const ok = !missing.length && !extra.length;
  if (!ok) errors++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${where}${missing.length ? '  missing ' + missing : ''}${extra.length ? '  extra ' + extra : ''}`);
};

for (const lab of labs) {
  const expected = sketchPins(lab);
  compare(`LAB ${lab.id} ${lab.sketch}.ino = WIRING_GUIDE.md`, expected, guidePins(lab.id));
  const phone = new Set([...lab.steps.flatMap(id => wiring[id].steps.flatMap(step => signal(step.pin ?? ''))), ...(lab.onPhoneElsewhere ?? [])]);
  compare(`LAB ${lab.id} ${lab.sketch}.ino = phone steps`, expected, phone);
  if (!checker.includes(`LAB == ${lab.id}`)) {
    errors++;
    console.log(`FAIL  WiringCheck.ino has no LAB ${lab.id}`);
  }
}
if (errors) process.exit(1);
