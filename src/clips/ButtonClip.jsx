import { ButtonSwitch, Lamp, Picture } from '../CircuitArt.jsx';
import { ClipPlayer } from '../ClipPlayer.jsx';
import { mover, push } from './motion.jsx';

function ButtonFrame({ t, still }) {
  const move = mover(t, still);
  const shut = move(3.7, 0.3, push);
  const pressed = shut === 1;
  const d2 = pressed ? 'LOW' : 'HIGH';
  const fixed = t >= 8;
  const expected = fixed ? 'LOW' : 'HIGH';
  const lit = d2 === expected;
  return (
    <Picture
      className="pic"
      box="-6 -6 552 468"
      label={`${pressed ? 'กดปุ่ม' : 'ปล่อยปุ่ม'} D2 อ่านได้ ${d2} โค้ดตรวจหา ${expected} ${lit ? 'ไฟติด' : 'ไฟดับ'}`}
    >
      <rect className="parts-tile" x={-6} y={-6} width={552} height={162} rx={28} />
      <ButtonSwitch shut={shut} />
      <text x="270" y="133" fontSize="31">
        {pressed ? 'กดปุ่ม' : 'ปล่อยปุ่ม'}
      </text>

      <rect className="clip-code" x={-6} y={164} width={552} height={112} rx={28} />
      <g className="clip-code-text" fontSize="29" fontWeight="500" textAnchor="start">
        <text x="20" y="209">pinMode(2, INPUT_PULLUP);</text>
        <text x="20" y="254" xmlSpace="preserve">{`if (digitalRead(2) == ${expected})`}</text>
      </g>

      <rect className="parts-tile" x={-6} y={284} width={552} height={178} rx={28} />
      <text x="105" y="337" fontSize="29">
        D2 อ่านได้
      </text>
      <rect className="clip-d2" x="22" y="361" width="166" height="72" rx="20" />
      <text className="clip-d2-text" x="105" y="411" fontSize="40" fontWeight="700">
        {d2}
      </text>
      <text x="293" y="337" fontSize="29">
        โค้ดตรวจหา
      </text>
      <rect className={fixed ? 'clip-new' : 'clip-code'} x="210" y="361" width="166" height="72" rx="20" />
      <text className={fixed ? 'clip-new-text' : 'clip-code-text'} x="293" y="411" fontSize="40" fontWeight="700">
        {expected}
      </text>
      <g transform="translate(464 346) scale(0.72)">
        <Lamp lit={lit} />
      </g>
      <text x="464" y="441" fontSize="29">
        {lit ? 'ไฟติด' : 'ไฟดับ'}
      </text>
    </Picture>
  );
}

export const ButtonClip = () => (
  <ClipPlayer label="กดปุ่มแล้วไฟดับ ผิดตรงไหน">{(frame) => <ButtonFrame {...frame} />}</ClipPlayer>
);
