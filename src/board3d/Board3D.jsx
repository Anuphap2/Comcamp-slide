import { useEffect, useRef, useState } from 'react';
import './board3d.css';
import { loadModelViewer } from './loadModelViewer.js';
import { pins3d } from './pins3d.js';
import resetSvg from '@material-symbols/svg-500/rounded/restart_alt.svg';

const DEFAULT_ORBIT = [28, 52]; // theta°, phi° (radius auto)
// Focus camera distance as a fraction of model-viewer's own auto radius (not the fitted
// overview): close enough that the pin reads, far enough that its header and
// neighbouring labels stay in frame.
const FOCUS_RADIUS = 0.62;
// Overview fit: free space kept around the board, and around the hotspot pills (fractions of the stage).
const BOARD_MARGIN = 0.07;
const PILL_MARGIN = 0.03;
const FALLBACK = 'เปิดโมเดล 3 มิติไม่ได้ในเครื่องนี้ ใช้ภาพ 2 มิติแทน';
// Strip the fixed 48px size so CSS sizes it (trusted build-time markup).
const resetIcon = resetSvg
  .replace(/\s(width|height)="[^"]*"/g, '')
  .replace('<svg', '<svg aria-hidden="true" focusable="false"');
// Displacement map for the glass reset button: red = x offset, green = y offset,
// 50% at the centre, so the backdrop is magnified like a lens, strongest at the rim.
const LENS_MAP =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><defs>' +
      '<linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>' +
      '<linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient>' +
      '<radialGradient id="c"><stop offset=".45" stop-color="#808000"/><stop offset="1" stop-color="#808000" stop-opacity="0"/></radialGradient>' +
      '</defs><rect width="100" height="100" fill="url(#x)"/>' +
      '<rect width="100" height="100" fill="url(#y)" style="mix-blend-mode:screen"/>' +
      '<rect width="100" height="100" fill="url(#c)"/></svg>',
  );

// Single place that maps a pins3d position to model-viewer model space.
// pins3d is already glTF Y-up in the GLB's own units (verified against the
// loaded models); only lift the anchor off the surface so model-viewer's
// occlusion ray does not hit the header it sits on.
const LIFT = 0.2;
function toViewer(board, p) {
  return [p[0], p[1] + LIFT, p[2]];
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smallest camera distance at which the whole board and every hotspot pill fit the
// stage, for the overview orbit. The camera looks at the bounding-box centre under a
// perspective projection, so each point constrains the radius R independently:
//   |X| / (R - Z) <= tan(fov/2) * aspect * (1 - margin)   (same for Y with fov only)
// where X/Y/Z are the point's offsets along the camera's right/up/back axes. Pills
// hang above their pin by a few em (em tracks .b3d-card's max(11px, 1.9cqw)), so their
// extent is converted to a fraction of the stage and folded into the margin.
function fitRadius(el, board, keys, theta, phi) {
  const d = el.getDimensions();
  const c = el.getBoundingBoxCenter();
  const W = el.clientWidth;
  const H = el.clientHeight;
  if (!W || !H) return null;
  const ty = Math.tan((el.getFieldOfView() * Math.PI) / 360);
  const tx = ty * (W / H);
  const th = (theta * Math.PI) / 180;
  const ph = (phi * Math.PI) / 180;
  const back = [Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th)];
  const right = [back[2], 0, -back[0]]; // up x back, normalised below
  const rl = Math.hypot(right[0], right[2]) || 1;
  right[0] /= rl;
  right[2] /= rl;
  const up = [
    back[1] * right[2] - back[2] * right[1],
    back[2] * right[0] - back[0] * right[2],
    back[0] * right[1] - back[1] * right[0],
  ];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  let R = 0;
  const need = (p, mx, my, extraUp = 0) => {
    const v = [p[0] - c.x, p[1] - c.y, p[2] - c.z];
    const X = Math.abs(dot(v, right));
    const Y = dot(v, up);
    const Z = dot(v, back);
    R = Math.max(R, Z + X / (tx * (1 - mx)));
    // upward extent only matters above the point; downward uses the plain margin
    R = Math.max(R, Z + Math.abs(Y) / (ty * (1 - (Y > 0 ? my + extraUp : my))));
  };
  for (const sx of [-0.5, 0.5])
    for (const sy of [-0.5, 0.5])
      for (const sz of [-0.5, 0.5])
        need([c.x + sx * d.x, c.y + sy * d.y, c.z + sz * d.z], BOARD_MARGIN, BOARD_MARGIN);
  const em = Math.max(11, W * 0.019);
  const halfPill = (3 * em) / (W / 2);
  const above = (4.7 * em) / (H / 2);
  const table = pins3d[board] ?? {};
  for (const k of keys) {
    if (table[k]) need(toViewer(board, table[k]), PILL_MARGIN + halfPill, PILL_MARGIN, above);
  }
  return R;
}

// `focus`: one pin key, or [pinA, pinB] to frame both ends of a wire.
// `wires`: { key: shown } for "Wire <key>" materials; missing keys hide, null leaves all wires as authored.
export function Board3D({
  board,
  overview = DEFAULT_ORBIT,
  pins = [],
  focus = null,
  wires = null,
  markFocus = true, // false: `focus` only aims the camera, every pill keeps the same weight
  dark = false,
  label,
  touchAction = 'pan-y',
}) {
  const ref = useRef(null);
  const radius = useRef(null);
  const [state, setState] = useState('loading'); // loading | ready | failed
  const [width, setWidth] = useState(0); // stage width: the overview fit depends on the aspect
  const [moved, setMoved] = useState(false); // user orbited/zoomed away from the framed view
  const [resets, setResets] = useState(0); // bump to re-apply the framed view
  const table = pins3d[board] ?? {};
  const pinKeys = pins.map((q) => q.key).join(',');
  const focusKeys = [focus ?? []].flat().filter((k) => table[k]);
  const focusKey = focusKeys.join(',');
  const wireKey = wires && Object.keys(wires).map((k) => `${k}:${wires[k] ? 1 : 0}`).join(',');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setWidth(Math.round(el.clientWidth)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    setState('loading');
    if (!hasWebGL()) {
      setState('failed');
      return;
    }
    loadModelViewer().catch(() => !cancelled && setState('failed'));
    return () => {
      cancelled = true;
    };
  }, [board]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onLoad = () => {
      radius.current = el.getCameraOrbit().radius;
      setState('ready');
    };
    const onError = () => setState('failed');
    const onCamera = (e) => {
      if (e.detail?.source === 'user-interaction') setMoved(true);
    };
    el.addEventListener('load', onLoad);
    el.addEventListener('error', onError);
    el.addEventListener('camera-change', onCamera);
    return () => {
      el.removeEventListener('load', onLoad);
      el.removeEventListener('error', onError);
      el.removeEventListener('camera-change', onCamera);
    };
  });

  // Hidden wires: fully transparent (model-viewer exposes no node visibility).
  useEffect(() => {
    const el = ref.current;
    if (!el || state !== 'ready' || !wires) return;
    for (const m of el.model?.materials ?? []) {
      const key = /^Wire (\S+)/.exec(m.name)?.[1];
      if (!key) continue;
      const shown = Object.prototype.hasOwnProperty.call(wires, key) && wires[key];
      const pbr = m.pbrMetallicRoughness;
      const [r, g, b] = pbr.baseColorFactor;
      m.setAlphaMode(shown ? 'OPAQUE' : 'BLEND');
      pbr.setBaseColorFactor([r, g, b, shown ? 1 : 0]);
    }
  }, [state, wireKey]);

  // Camera: orbit toward the focused pin (or the middle of a focused pair), or back to the overview.
  useEffect(() => {
    const el = ref.current;
    if (!el || state !== 'ready') return;
    setMoved(false);
    el.fieldOfView = 'auto'; // undo user zoom
    const ends = focusKeys.map((k) => toViewer(board, table[k]));
    const p = ends.length ? [0, 1, 2].map((i) => ends.reduce((s, q) => s + q[i], 0) / ends.length) : null;
    // A pair needs the whole wire in frame: back off with its length.
    const span = ends.length > 1 ? Math.hypot(...[0, 1, 2].map((i) => ends[0][i] - ends[1][i])) : 0;
    if (p) {
      el.cameraTarget = `${p[0]}m ${p[1]}m ${p[2]}m`;
      // Look from the nearest board edge: header pins from their long side, USB from the end.
      const d = el.getDimensions();
      const c = el.getBoundingBoxCenter();
      const ex = (p[0] - c.x) / (d.x / 2);
      const ez = (p[2] - c.z) / (d.z / 2);
      // Look along the ESP header so the rail plug doesn't hide the socket underneath.
      const railFeed = focusKeys.includes('BB_RP') || focusKeys.includes('BB_RN');
      const side = railFeed ? -55 : ends.length > 1 ? 0
        : Math.abs(ex) > Math.abs(ez) ? (ex >= 0 ? 90 : -90) : ez >= 0 ? 0 : 180;
      el.cameraOrbit = `${side}deg 42deg ${Math.max((radius.current ?? 10) * FOCUS_RADIUS, span * 1.9)}m`;
    } else {
      const [t, ph] = overview;
      const r = fitRadius(el, board, pinKeys ? pinKeys.split(',') : [], t, ph);
      el.cameraTarget = 'auto auto auto';
      el.cameraOrbit = `${t}deg ${ph}deg ${r ? `${r}m` : 'auto'}`;
    }
    if (reducedMotion()) el.jumpCameraToGoal();
  }, [focusKey, state, board, pinKeys, width, resets, overview]);

  if (state === 'failed') {
    return (
      <div className={`b3d b3d-failed${dark ? ' b3d-dark' : ''}`} role="img" aria-label={label}>
        <p>{FALLBACK}</p>
      </div>
    );
  }

  const [t0, p0] = overview;
  // Neighbouring pins are 2.54 mm apart: alternate stem length by position along
  // the header so adjacent labels do not sit on top of each other. Pins sharing a
  // column (the LCD's I2C header runs across x) stack one pill higher each, nearest the
  // front camera lowest, so the stack keeps the pins' on-screen order.
  const stems = new Map();
  let prev = null;
  let level = 1;
  let stack = 0;
  const byColumn = (a, b) => table[a.key][0] - table[b.key][0] || table[b.key][2] - table[a.key][2];
  for (const q of pins.filter((q) => table[q.key]).sort(byColumn)) {
    const p = table[q.key];
    // Same column and one pitch apart; the Uno's two headers also share x values but sit 4.8 units apart.
    if (prev && Math.abs(p[0] - prev[0]) < 0.1 && Math.abs(p[2] - prev[2]) < 0.5) {
      stack += 1;
    } else {
      stack = 0;
      level = level ? 0 : 1;
    }
    prev = p;
    stems.set(q.key, `${0.9 + level * 1.7 + stack * 2.3}em`);
  }
  return (
    <div
      className={`b3d${dark ? ' b3d-dark' : ''}`}
      data-state={state}
      data-focus={(markFocus && focusKey) || undefined}
    >
      <model-viewer
        ref={ref}
        src={`./images/3d/${board}.glb`}
        alt={label}
        camera-controls=""
        touch-action={touchAction}
        interaction-prompt="none"
        shadow-intensity="0.8"
        shadow-softness="1"
        exposure="1.05"
        camera-orbit={`${t0}deg ${p0}deg auto`}
        min-field-of-view="10deg"
        interpolation-decay="120"
        loading="eager"
        reveal="auto"
      >
        {pins.map(({ key, label: text, color, stem }) => {
          const p = table[key];
          if (!p) return null;
          const [x, y, z] = toViewer(board, p);
          return (
            <button
              key={key}
              type="button"
              slot={`hotspot-${key}`}
              data-position={`${x}m ${y}m ${z}m`}
              data-normal="0 1 0"
              data-visibility-attribute="visible"
              className={`b3d-pin${markFocus && focusKeys.includes(key) ? ' b3d-pin-focus' : ''}`}
              style={{ '--pin': color, '--stem': stem ?? stems.get(key) }}
              tabIndex={-1}
            >
              <span className="b3d-card">
                <span className="b3d-label">
                  <i className="b3d-dot" />
                  {text ?? key}
                </span>
                <i className="b3d-stem" />
                <i className="b3d-anchor" />
              </span>
            </button>
          );
        })}
      </model-viewer>
      <button
        type="button"
        className={`b3d-reset${moved ? ' is-shown' : ''}`}
        aria-label="กลับมุมมองเริ่มต้น"
        title="กลับมุมมองเริ่มต้น"
        aria-hidden={!moved}
        tabIndex={moved ? 0 : -1}
        onClick={(e) => {
          setResets((n) => n + 1);
          // Hand keyboard focus back to the page so slide arrows keep working.
          if (e.detail) e.currentTarget.blur();
        }}
        dangerouslySetInnerHTML={{ __html: resetIcon }}
      />
      <svg className="b3d-lens-defs" aria-hidden="true" focusable="false">
        <filter id="b3d-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={LENS_MAP} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="18" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {state === 'loading' && (
        <div className="b3d-loading" role="status">
          <span className="b3d-spin" aria-hidden="true" />
          กำลังโหลดโมเดล 3 มิติ…
        </div>
      )}
    </div>
  );
}
