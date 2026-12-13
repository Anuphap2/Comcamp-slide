import { Cue, useSequence, useFrame } from './Playback.jsx';
import { useEffect, useRef, useState } from 'react';
import firmware from '../sketches/SmartRoom/SmartRoom.ino';
import './styles/room.css';

// Render the same illustration on the slides and the offline NodeMCU page.
const roomArt = firmware.match(/<svg id="room"[\s\S]*?<\/svg>/)[0];
export function RoomArt({ colour = '#ffba63' }) {
  return (
    <img
      className="room-art"
      alt="ห้องจำลองมีโต๊ะคอม เตียง หน้าต่างและไฟ RGB"
      src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(roomArt.replace('#ffb456', colour))}
    />
  );
}

const modes = ['Auto', 'Focus', 'Gaming', 'Sleep', 'Morning', 'Custom'];
export function RoomDemo() {
  const [mode, select] = useState(0);
  const [light, measure] = useState(240);
  const [limit, setLimit] = useState(400);
  const [dark, setDark] = useState(true);
  const [custom, paint] = useState('#3ce5d0');
  const [tick, time] = useState(0);
  const [start, restart] = useState(0);
  const [history, record] = useState([720, 730, 710, 664, 480, 330, 240]);
  const [source, mark] = useState('เปิดห้อง');
  const ref = useRef();
  useEffect(() => {
    if (mode < 2 || mode > 4) return;
    const el = ref.current.closest('section');
    let timer;
    const stop = () => clearInterval(timer);
    function play() {
      stop();
      timer = setInterval(() => {
        const t = Date.now() - start;
        time(t);
        if (mode !== 2 && t >= 10000) stop();
      }, 140);
    }
    el.addEventListener('slideenter', play);
    el.addEventListener('slideleave', stop);
    if (!el.hidden) play();
    return () => {
      stop();
      el.removeEventListener('slideenter', play);
      el.removeEventListener('slideleave', stop);
    };
  }, [mode, start]);
  function choose(i, from = 'จอ') {
    select(i);
    mark(from);
    time(0);
    restart(Date.now());
  }
  function sample(v, l = limit) {
    if (v < l - 30) setDark(true);
    if (v > l + 30) setDark(false);
    measure(v);
    setLimit(l);
    record((h) => [...h.slice(-23), v]);
  }
  const level = 255 - Math.floor((light * 220) / 1023);
  const pulse = 255 - Math.abs(255 - (Math.floor(tick / 10) % 510));
  const fade = Math.min(255, Math.floor((tick * 255) / 10000));
  const rgb = [
    dark ? [255, 145, 50] : [0, 0, 0],
    [level, level * 0.8, level / 2],
    [pulse, 30, 255 - pulse],
    [255 - fade, (255 - fade) / 3, 0],
    [fade, (fade * 2) / 3, fade / 4],
    custom.match(/\w\w/g).map((v) => parseInt(v, 16)),
  ][mode].map(Math.floor);
  return (
    <div className="room-demo" ref={ref}>
      <div className="room-stage">
        <div className="room-caption">
          <strong>ROOM 01</strong>
          <span>ข้อมูลจำลอง · {source}</span>
        </div>
        <RoomArt colour={'rgb(' + rgb.join(',') + ')'} />
        <div className="room-caption">
          <b>
            {modes[mode]} · {rgb.some(Boolean) ? 'เปิดไฟ' : 'ไฟดับ'}
          </b>
          <span>RGB {rgb.join(' / ')}</span>
        </div>
      </div>
      <div className="room-tuning">
        <div className="room-metrics">
          <span>
            แสง A0<b>{light}</b>
          </span>
          <span>
            อุณหภูมิ<b>28 °C</b>
          </span>
          <span>
            ความชื้น<b>61 %</b>
          </span>
        </div>
        <div className="room-buttons">
          {modes.map((name, i) => (
            <button key={name} aria-pressed={i === mode} onClick={() => choose(i)}>
              {name}
            </button>
          ))}
        </div>
        <label>
          แสงหน้าต่าง{' '}
          <input type="range" min="0" max="1023" value={light} onChange={(e) => sample(+e.target.value)} />
        </label>
        <label>
          เกณฑ์ Auto · {limit}
          <input
            type="range"
            min="31"
            max="992"
            value={limit}
            onChange={(e) => sample(light, +e.target.value)}
          />
        </label>
        <div className="room-caption">
          <button onClick={() => choose((mode + 1) % 6, 'ปุ่ม D7')}>จำลองกด D7</button>
          <label>
            เลือกสี{' '}
            <input
              type="color"
              value={custom}
              onChange={(e) => {
                paint(e.target.value);
                choose(5);
              }}
            />
          </label>
        </div>
        <svg viewBox="0 0 360 36" width="100%" role="img" aria-label="กราฟแสงตอนเลื่อนแถบ">
          <polyline
            fill="none"
            stroke="#00878f"
            strokeWidth="2.5"
            points={history
              .map((v, i) => [(i * 358) / (history.length - 1) + 1, 34 - (32 * v) / 1023])
              .join(' ')}
          />
        </svg>
        <p>
          Auto เปิดเมื่อแสงต่ำกว่า {limit - 30} · ดับเมื่อสูงกว่า {limit + 30}
        </p>
      </div>
    </div>
  );
}

const espNets = [
  ['3V3', 'ราง +', 'DHT VCC และ LDR ขาแรก', '#c43d35'],
  ['GND', 'ราง −', 'DHT GND · RGB − · ปุ่ม · R 10k', '#415575'],
  ['A0', 'จุดวัดแสง', 'ขาอีกด้านของ LDR กับ R 10k', '#15798a'],
  ['D6', 'ข้อมูลอากาศ', 'DATA ของ DHT11', '#5066b5'],
  ['D1 / D2 / D5', 'ช่องสี', 'R / G / B ตามลำดับ', '#ab5721'],
  ['D7', 'ปุ่มกด', 'ขาคู่ทแยงไป GND', '#7a52bc'],
];
const espHints = [
  'จ่าย 3V3 เข้าราง + ต่อ c12 กับราง + และต่อ VCC ของ DHT11 เข้ารางเดียวกัน',
  'GND ไปราง − ต่อ c20 และขาลบของอุปกรณ์ไปที่ราง − ช่วงเดียวกัน',
  'LDR เสียบ a12 กับ a16 · R 10 kΩ เสียบ b16 กับ b20 · A0 ไป c16',
  'อ่านป้าย DATA หรือ S บนโมดูล แล้วต่อไป D6 ห้ามเดาลำดับขาจากภาพ',
  'ต่อ D1 ไป R, D2 ไป G, D5 ไป B แต่ละสีต้องมีตัวต้านทานจำกัดกระแส',
  'ปุ่มคร่อมร่องที่ e24 f24 e26 f26 · D7 ไป a24 · j26 ไปราง −',
];
const stickNets = [
  ['5V', 'ราง +', 'จอย +5V ลงราง +', 'ใช้จอยรุ่น 5V ต่อไฟจาก Uno เข้ารางบวกช่วงเดียวกับสายจอย'],
  ['GND', 'ราง −', 'จอย GND และ RGB −', 'จอยกับไฟใช้รางลบร่วมกัน ตรวจขาลบบนโมดูลทั้งสอง'],
  ['A0', 'จอย VRx', 'อ่านแนวนอน', 'ไล่สายจาก VRx ไป A0 ทางฝั่ง ANALOG IN'],
  ['A1', 'จอย VRy', 'อ่านแนวตั้ง', 'VRy ไป A1 เมื่อถอดจอยจะใช้ A1 กับไมค์'],
  ['D9 / D10 / D11', 'RGB', 'R / G / B ตามลำดับ', 'ตรวจตัวต้านทานจำกัดกระแสแยกสามสีกับพี่ก่อนเสียบ USB'],
  ['D2', 'จอย SW', 'อ่านปุ่มกดใต้ก้าน', 'ใช้ขา 2 ฝั่ง DIGITAL สายนี้ยังใช้ใน LAB 4'],
];
const micNets = [
  ['5V', 'ราง +', 'ไมค์ VCC และขาริมปุ่มหมุน', 'ตรวจไมค์รุ่น 5V และอ่านป้าย VCC บนโมดูล'],
  ['GND', 'ราง −', 'ไมค์ GND ขาริมอีกด้าน RGB −', 'ให้ทุกจุดใช้รางลบช่วงเดียวกัน'],
  ['A1', 'ไมค์ AO', 'เลือก AO บนไมค์', 'ถอดจอยออกก่อน ใช้ขา AO ที่ส่งค่าต่อเนื่อง'],
  ['A2', 'ปุ่มหมุน', 'ขากลางของปุ่มหมุน', 'เสียบสามขาคนละแถว เช่น a12 a13 a14 ต่อ b13 ไป A2'],
  ['D9 / D10 / D11', 'RGB', 'คงไฟสามสีชุดเดิม', 'ตรวจว่าสายไฟยังอยู่ครบหลังถอดจอยและ DHT11'],
];
export function Connections({ kit }) {
  const board = kit ? 'Uno R3' : 'NodeMCU';
  const rows = kit === 'mic' ? micNets : stickNets;
  const nets = kit ? rows.map(([p, n, d], i) => [p, n, d, espNets[i][3]]) : espNets;
  const hints = kit ? rows.map((row) => row[3]) : espHints;
  const [chosen, set] = useSequence(nets.length, 6000, null);
  return (
    <div className="grid-2">
      <div>
        <svg viewBox="0 0 500 330" width="100%" role="img" aria-label={'ผังการต่อ ' + board}>
          <rect x="0" y="0" width="500" height="330" rx="16" fill="#10243e" />
          <text x="22" y="30" fill="#9ef3df" fontSize="16">
            {board} · ดูชื่อขาบนบอร์ด
          </text>
          {nets.map(([pin, name], i) => (
            <g
              key={pin}
              transform={'translate(0 ' + (64 + i * 43) + ')'}
              opacity={chosen === null || chosen === i ? 1 : 0.3}
            >
              <text x="22" y="5" fill="white" fontSize="16" fontWeight="bold">
                {pin}
              </text>
              <path
                stroke={['#ff786f', '#bdcfe5', '#63e1f3', '#9fbaff', '#ffb557', '#cbb2ff'][i]}
                strokeWidth="4"
                d="M154 0h150"
              />
              <circle cx="154" r="6" fill="white" />
              <circle cx="304" r="6" fill="white" />
              <text x="330" y="5" fontSize="17" fill="white">
                {name}
              </text>
            </g>
          ))}
        </svg>
        <div aria-live="polite" style={{ fontSize: '.88em', minHeight: '3em' }}>
          {chosen === null
            ? kit
              ? 'แตะชื่อขาทีละแถว แล้วให้เพื่อนไล่สายจากบอร์ดไปอุปกรณ์'
              : 'เลือกชื่อขาเพื่อดูจุดต่อสาย · รูตัวอย่างใช้แถว 12–26'
            : hints[chosen]}
        </div>
      </div>
      <div style={{ display: 'grid', gap: '.35em' }}>
        {nets.map(([pin, name, desc, color], i) => (
          <Cue
            key={pin}
            className="room-net"
            aria-pressed={chosen === i}
            onClick={() => set(i === chosen ? null : i)}
          >
            <b style={{ color }}>{pin}</b> {desc}
          </Cue>
        ))}
      </div>
    </div>
  );
}

const tests = [
  'ชี้สาย 3V3, GND และจุดร่วม A0 ได้ เปิดเว็บตรงชื่อห้องตัวเอง',
  'อ่าน °C และ %RH ได้จริง บังแสงแล้วเห็นกราฟเปลี่ยน',
  'Auto เปิดและดับที่คนละเกณฑ์ อธิบายช่วงคั่นได้',
  'เลือก Custom แล้วเปลี่ยนสีและปิดไฟได้ กด D7 เปลี่ยนโหมดบนเว็บ',
  'ลองครบ 6 โหมด ดูเหตุการณ์ แล้วปิด Wi-Fi มือถือ ทดสอบ Auto อีกครั้ง',
  'จับเวลา Focus จบแล้วกลับ Auto เก็บคลิปและโค้ด ทุกคนอธิบายส่วนที่ทำได้',
];
export function RoomCheck() {
  const [done, set] = useState([]);
  const frame = useFrame(6000);
  return (
    <div className="grid-2-wide">
      <div style={{ display: 'grid', gap: '.42em' }}>
        {tests.map((v, i) => (
          <Cue
            className="room-net"
            key={i}
            aria-pressed={frame === null ? done.includes(i) : frame % tests.length === i}
            onClick={() => set(done.includes(i) ? done.filter((x) => x !== i) : [...done, i])}
          >
            <b>{done.includes(i) ? '✓' : i + 1}</b> {v}
          </Cue>
        ))}
      </div>
      <div className="card card-accent">
        <h2 aria-live="polite">{frame === null ? 'ตรวจแล้ว ' + done.length + ' / 6 ข้อ' : 'สาธิตให้ครบ 6 ข้อ'}</h2>
        <p>ให้เพื่อนที่ไม่ได้ต่อสายเป็นคนทดลอง แล้วให้พี่ดูการทำงานจริงก่อนเปลี่ยนโปรแกรม</p>
        <br />
        {frame === null && (
          <button className="btn" onClick={() => set([])}>
            เริ่มตรวจคนถัดไป
          </button>
        )}
      </div>
    </div>
  );
}

export function StickDemo() {
  const [x, X] = useState(512),
    [y, Y] = useState(512),
    [hold, lock] = useState(null);
  const color = [x >> 2, y >> 2, 255 - (x >> 2)];
  const rgb = hold || color;
  return (
    <div className="grid-2">
      <div className="card card-accent">
        <h2>จอยจำลอง · {hold ? 'ล็อกแล้ว' : 'เลือกสี'}</h2>
        {[
          ['X', x, X],
          ['Y', y, Y],
        ].map(([name, v, set]) => (
          <label style={{ display: 'block' }} key={name}>
            {name} · {v}{' '}
            <input
              style={{ width: '70%', accentColor: '#007966' }}
              type="range"
              min="0"
              max="1023"
              value={v}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
        ))}
        <button
          className="room-net"
          style={{ padding: '.32em 1em' }}
          onClick={() => lock(hold ? null : color)}
        >
          {hold ? 'ปลดล็อก' : 'กดจอยเพื่อล็อกสี'}
        </button>
      </div>
      <div className="card">
        <h2>RGB · {rgb.join(' / ')}</h2>
        <div style={{ background: 'rgb(' + rgb.join(',') + ')', height: '4em', borderRadius: '.6em' }} />
      </div>
    </div>
  );
}
