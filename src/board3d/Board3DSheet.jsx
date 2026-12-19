import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import closeSvg from '@material-symbols/svg-500/rounded/close.svg';
import './board3d-sheet.css';

const closeIcon = closeSvg
  .replace(/\s(width|height)="[^"]*"/g, '')
  .replace('<svg', '<svg aria-hidden="true" focusable="false"');

// Phones get the 3D board in a near-full-screen box so vertical drags tilt the
// model instead of scrolling the page.
const PHONE = '(max-width: 680px)';

export function usePhone() {
  const [phone, setPhone] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(PHONE).matches);
  useEffect(() => {
    const mq = matchMedia(PHONE);
    const on = () => setPhone(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return phone;
}

export function Board3DSheet({ title, onClose, dark = false, className = '', children, footer = null }) {
  const closeBtn = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow, html.style.overscrollBehavior];
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    // Touch scrolling inside the box is blocked by CSS touch-action (board3d-sheet.css),
    // not by cancelling touchmove: iOS Safari drops the tap's click when touchmove is cancelled.
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close.current();
      }
    };
    window.addEventListener('keydown', onKey, true);
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      [html.style.overflow, document.body.style.overflow, html.style.overscrollBehavior] = prev;
      window.removeEventListener('keydown', onKey, true);
    };
  }, []);

  return createPortal(
    <div className={`b3d-sheet${dark ? ' b3d-dark' : ''} ${className}`}>
      <div className="b3d-sheet-scrim" onClick={onClose} />
      <div className="b3d-sheet-box" role="dialog" aria-modal="true" aria-label={title}>
        <div className="b3d-sheet-head">
          <h2 className="b3d-sheet-title">{title}</h2>
          <button
            ref={closeBtn}
            type="button"
            className="b3d-sheet-close"
            aria-label="ปิดมุมมอง 3 มิติ"
            onClick={onClose}
            dangerouslySetInnerHTML={{ __html: closeIcon }}
          />
        </div>
        <div className="b3d-sheet-body">{children}</div>
        {footer ? <div className="b3d-sheet-foot">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
