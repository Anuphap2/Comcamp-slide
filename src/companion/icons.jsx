// Material Symbols Rounded (weight 500), imported per icon so only these ship.
import chevronLeft from '@material-symbols/svg-500/rounded/chevron_left.svg';
import chevronRight from '@material-symbols/svg-500/rounded/chevron_right.svg';
import arrowForward from '@material-symbols/svg-500/rounded/arrow_forward.svg';
import myLocation from '@material-symbols/svg-500/rounded/my_location.svg';
import sync from '@material-symbols/svg-500/rounded/sync.svg';
import history from '@material-symbols/svg-500/rounded/history.svg';
import warning from '@material-symbols/svg-500/rounded/warning-fill.svg';
import check from '@material-symbols/svg-500/rounded/check.svg';
import doneAll from '@material-symbols/svg-500/rounded/done_all.svg';
import usbOff from '@material-symbols/svg-500/rounded/usb_off.svg';
import desktop from '@material-symbols/svg-500/rounded/desktop_windows.svg';
import qrScanner from '@material-symbols/svg-500/rounded/qr_code_scanner.svg';
import cloudOff from '@material-symbols/svg-500/rounded/cloud_off.svg';

const ICONS = {
  chevronLeft,
  chevronRight,
  arrowForward,
  myLocation,
  sync,
  history,
  warning,
  check,
  doneAll,
  usbOff,
  desktop,
  qrScanner,
  cloudOff,
};

// Strip the fixed 48px size so CSS controls it; markup is a trusted build-time file.
const markup = Object.fromEntries(
  Object.entries(ICONS).map(([name, svg]) => [
    name,
    svg.replace(/\s(width|height)="[^"]*"/g, '').replace('<svg', '<svg aria-hidden="true" focusable="false"'),
  ]),
);

export function Icon({ name, className = '' }) {
  return <span className={`md-icon ${className}`} dangerouslySetInnerHTML={{ __html: markup[name] }} />;
}
