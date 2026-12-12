import { createContext, useContext, useEffect, useState } from 'react';

export const Playback = createContext(null);

// Start at the first frame on every visit, including a direct link into the deck.
export function followSlide(slide, interval, render) {
  let timer;
  const stop = () => clearInterval(timer);
  function start() {
    stop();
    const origin = performance.now();
    render(0);
    timer = setInterval(() => render(Math.round((performance.now() - origin) / interval)), interval);
  }
  slide.addEventListener('slideenter', start);
  slide.addEventListener('slideleave', stop);
  if (!slide.hidden) start();
  return () => {
    stop();
    slide.removeEventListener('slideenter', start);
    slide.removeEventListener('slideleave', stop);
  };
}

export function useFrame(interval) {
  const id = useContext(Playback);
  const [frame, set] = useState(0);
  useEffect(() => {
    if (id) return followSlide(document.getElementById(id), interval, set);
  }, [id, interval]);
  return id ? frame : null;
}

export function useSequence(count, interval = 5000, initial = 0) {
  const frame = useFrame(interval);
  const [manual, set] = useState(initial);
  return [frame === null ? manual : frame % count, set];
}

export function Cue({ onClick, 'aria-pressed': active, ...props }) {
  return useContext(Playback) ? (
    <div {...props} data-current={active} />
  ) : (
    <button {...props} aria-pressed={active} onClick={onClick} />
  );
}
