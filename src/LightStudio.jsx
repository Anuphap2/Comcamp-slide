import { useState, useRef } from 'react';

const notes = ['โด', 'เร', 'มี', 'ฟา', 'ซอล', 'ลา', 'ที', 'โดสูง'];
const pitches = [262, 294, 330, 349, 392, 440, 494, 523];

export function LightStudio() {
  const [light, setLight] = useState(500);
  const [sound, setSound] = useState(false);
  const audio = useRef();
  const note = Math.floor(light / 128);

  function play(i) {
    const ctx = (audio.current ??= new AudioContext());
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = pitches[i];
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.33);
  }

  return (
    <div className="studio-grid">
      <div className="synth">
        <div className="synth-readout">
          <span>
            แสง A0 <strong>{light}</strong>
          </span>
          <span>{pitches[note]} Hz</span>
        </div>
        <div className="keys">
          {notes.map((name, i) => (
            <button
              key={i}
              aria-pressed={note === i}
              style={{ '--key-color': 'hsl(' + (i * 38 + 12) + ' 85% 72%)' }}
              onClick={() => {
                setLight(i * 128 + 64);
                if (sound) play(i);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <input
          aria-label="จำลองแสงที่ตกบนเซนเซอร์"
          type="range"
          value={light}
          max="1023"
          onChange={(e) => {
            const value = Number(e.target.value);
            const nextNote = Math.floor(value / 128);
            setLight(value);
            if (sound && nextNote !== note) play(nextNote);
          }}
        />
        <div className="synth-readout">
          <span>มืด</span>
          <button
            className="sound-toggle"
            aria-pressed={sound}
            onClick={() => {
              if (!sound) play(note);
              setSound(!sound);
            }}
          >
            {sound ? 'ปิดเสียง' : 'เปิดเสียง'}
          </button>
          <span>สว่าง</span>
        </div>
      </div>
      <div className="studio-task">
        <h2>เล่นให้เพื่อนทาย 3 ตัวโน้ต</h2>
        <p>
          เปิดเสียงแล้วลากแถบแสง ลองเล่น <strong>โด → มี → ซอล</strong> จากนั้นสลับให้เพื่อนเล่นตามโดยหันหลังให้จอ
        </p>
        <p>เราแบ่งค่าแสง 0–1023 เป็น 8 ช่วง ช่วงละ 128 ค่า ลองทายดูว่า 127 กับ 128 ให้เสียงเดียวกันไหม</p>
        <div className="callout">ถ้าเพื่อนมองไม่เห็นสีไฟ เราจะใช้เสียงต่างกันกี่เสียงเพื่อบอกระดับแสงแทน?</div>
      </div>
    </div>
  );
}
