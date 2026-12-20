import { Board3DFigure } from './board3d/SlideBoard3D.jsx';

// NodeMCU photo on a tonal tile with margin callouts, same look as the Uno photo on #meet-board.
// Dots are in photo pixels (980 x 653); `at` is the pill centre in the 1320 x 950 drawing.
// tone: zone = look here, ok = safe, bad = never power from it.
const PHOTO_X = 190;
const PHOTO_Y = 150;

function EspPhoto({ calls, label }) {
  return (
    <svg viewBox="0 0 1320 950" role="img" aria-label={label}>
      <defs>
        <clipPath id="esp-board-clip">
          <rect x={PHOTO_X} y={PHOTO_Y} width="980" height="653" rx="22" />
        </clipPath>
      </defs>
      <rect className="uno-photo-frame" x="170" y="130" width="1020" height="693" rx="36" />
      <image href="./images/esp.webp" x={PHOTO_X} y={PHOTO_Y} width="980" height="653" clipPath="url(#esp-board-clip)" />
      {calls.map(({ text, dot, at, w, tone = 'zone' }) => {
        const x = PHOTO_X + dot[0];
        const y = PHOTO_Y + dot[1];
        const path = `M${x} ${y}L${at[0]} ${at[1]}`;
        return (
          <g key={text} className={`esp-call esp-call-${tone}`}>
            <path className="uno-call-halo" d={path} />
            <path className="uno-call-leader" d={path} />
            <circle className="uno-call-dot" cx={x} cy={y} r="9" />
            <rect className="uno-call-pill" x={at[0] - w / 2} y={at[1] - 48} width={w} height="96" rx="48" />
            <text className="uno-call-text" x={at[0]} y={at[1] + 20}>
              {text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const WIFI_CALLS = [
  { text: 'USB', dot: [641, 429], at: [1010, 840], w: 176 },
  { text: 'D6', dot: [580, 212], at: [1060, 215], w: 130 },
  { text: 'D7', dot: [602, 231], at: [1060, 340], w: 130 },
  { text: 'A0', dot: [201, 201], at: [255, 360], w: 130 },
];
const WIFI_PINS = [
  { key: 'USB', label: 'USB', color: 'var(--md-tertiary)' },
  { key: 'D6', label: 'D6', color: 'var(--md-tertiary)' },
  { key: 'D7', label: 'D7', color: 'var(--md-tertiary)' },
  { key: 'A0', label: 'A0', color: 'var(--md-tertiary)' },
];
// Slide 42 (#meet-wifi): the four pins the cues ask to find.
export function EspWifiFigure() {
  return (
    <Board3DFigure board="esp" pins={WIFI_PINS} ratio="1320 / 950">
      <EspPhoto calls={WIFI_CALLS} label="NodeMCU ESP8266 แสดงช่อง USB และขา D6, D7, A0" />
    </Board3DFigure>
  );
}

const POWER_CALLS = [
  { text: '3V3', dot: [713, 331], at: [1060, 300], w: 170, tone: 'ok' },
  { text: 'VIN', dot: [486, 488], at: [520, 740], w: 150, tone: 'bad' },
  { text: 'VU', dot: [242, 242], at: [255, 440], w: 130, tone: 'bad' },
];
const POWER_PINS = [
  { key: '3V3', label: '3V3', color: 'var(--md-primary)' },
  { key: 'VIN', label: 'VIN', color: 'var(--md-error)' },
  { key: 'VU', label: 'VU', color: 'var(--md-error)' },
];
// Slide 43 (#room-power): 3V3 is the only supply pin; VIN and VU are marked as no-go.
export function EspPowerFigure() {
  return (
    <Board3DFigure id="room-power" board="esp" pins={POWER_PINS} ratio="1320 / 950">
      <EspPhoto calls={POWER_CALLS} label="NodeMCU ESP8266 แสดงขา 3V3 ที่ใช้ได้ และขา VIN กับ VU ที่ห้ามใช้" />
    </Board3DFigure>
  );
}
