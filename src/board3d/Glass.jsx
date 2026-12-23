import { useEffect, useId, useRef, useState } from 'react';
import './glass.css';

// Only Chromium draws an SVG filter in backdrop-filter; Safari and Firefox keep the plain frost.
const REFRACTS = /Chrome\//.test(navigator.userAgent);
const BEND = 44; // px the rim can shift the backdrop, both ways together
const maps = new Map();

// Lens map for a w x h capsule. Red and green point inward (neutral grey = no shift) and
// grow towards the rim like a rounded glass edge; blue marks how much of the pixel is rim.
function lensMap(w, h) {
  const key = `${w}x${h}`;
  if (maps.has(key)) return maps.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = w * 2;
  canvas.height = h * 2;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(canvas.width, canvas.height);
  const r = h / 2;
  const bezel = r * 0.72;
  for (let j = 0, k = 0; j < canvas.height; j++) {
    for (let i = 0; i < canvas.width; i++, k += 4) {
      const x = (i + 0.5) / 2;
      const y = (j + 0.5) / 2;
      const dx = x - Math.min(Math.max(x, r), w - r);
      const dy = y - r;
      const dist = Math.hypot(dx, dy);
      const t = Math.min(Math.max(1 - (r - dist) / bezel, 0), 1);
      const bend = t ** 2.4 / (dist || 1);
      image.data[k] = 127.5 - 127.5 * dx * bend;
      image.data[k + 1] = 127.5 - 127.5 * dy * bend;
      image.data[k + 2] = 255 * t * t * (3 - 2 * t);
      image.data[k + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  maps.set(key, canvas.toDataURL());
  return maps.get(key);
}

// One piece of glass: frosted in the middle, bending what is behind it at the rim.
export function Glass({ as: Tag = 'button', className = '', children, ...props }) {
  const id = `lens-${useId().replace(/\W/g, '')}`;
  const ref = useRef(null);
  const [size, setSize] = useState(null);
  useEffect(() => {
    if (!REFRACTS) return;
    const observer = new ResizeObserver(() => {
      const { offsetWidth: w, offsetHeight: h } = ref.current;
      if (w && h) setSize((old) => (old?.w === w && old.h === h ? old : { w, h }));
    });
    observer.observe(ref.current, { box: 'border-box' });
    return () => observer.disconnect();
  }, []);
  const area = size && { x: 0, y: 0, width: size.w, height: size.h };
  return (
    <>
      {size && (
        <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true" focusable="false">
          <filter id={id} filterUnits="userSpaceOnUse" {...area} colorInterpolationFilters="sRGB">
            <feImage href={lensMap(size.w, size.h)} {...area} preserveAspectRatio="none" result="map" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="frost" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="clear" />
            <feDisplacementMap in="clear" in2="map" scale={BEND} xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="0.5" result="bent" />
            <feColorMatrix in="map" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="rim" />
            <feComposite in="bent" in2="rim" operator="in" result="edge" />
            <feMerge>
              <feMergeNode in="frost" />
              <feMergeNode in="edge" />
            </feMerge>
          </filter>
        </svg>
      )}
      <Tag
        ref={ref}
        type={Tag === 'button' ? 'button' : undefined}
        className={`b3d-glass ${className}`.trim()}
        style={size ? { '--lens': `url(#${id})` } : undefined}
        {...props}
      >
        {children}
      </Tag>
    </>
  );
}
