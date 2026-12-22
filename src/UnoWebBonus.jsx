import { useEffect, useRef, useState } from 'react';
import { RoomArt } from './SmartRoom.jsx';

export function UnoWebBonus() {
  const [status, setStatus] = useState('ยังไม่เชื่อมต่อ');
  const [connected, setConnected] = useState(false);
  const [sim, setSim] = useState(false);
  const [data, setData] = useState({
    light: 620,
    temp: '28.0',
    rh: '61',
    set: 15,
    left: 0,
    missed: 0,
    raw: 'รอข้อมูลจาก Uno R3 (9600)...',
  });
  const portRef = useRef(null);
  const writerRef = useRef(null);
  const readerRef = useRef(null);

  const supported = typeof navigator !== 'undefined' && 'serial' in navigator;

  function parseLine(line) {
    const clean = line.trim();
    if (!clean) return;
    const next = {};
    for (const part of clean.split(',')) {
      const [k, v] = part.split(':').map((s) => s.trim());
      if (!v) continue;
      if (k === 'light') next.light = Number(v);
      if (k === 'temp') next.temp = v === 'nan' ? '—' : v;
      if (k === 'rh') next.rh = v === 'nan' ? '—' : v;
      if (k === 'set') next.set = Number(v);
      if (k === 'left') next.left = Number(v);
      if (k === 'missed') next.missed = Number(v);
    }
    setData((prev) => ({ ...prev, ...next, raw: clean }));
  }

  async function disconnect() {
    try {
      await readerRef.current?.cancel();
      readerRef.current?.releaseLock();
    } catch {}
    try {
      writerRef.current?.releaseLock();
    } catch {}
    try {
      await portRef.current?.close();
    } catch {}
    readerRef.current = null;
    writerRef.current = null;
    portRef.current = null;
    setConnected(false);
    setStatus('ตัดการเชื่อมต่อแล้ว · กลับไปเปิด Serial Monitor ได้');
  }

  async function connect() {
    if (!supported) {
      setStatus('เบราว์เซอร์นี้ไม่รองรับ Web Serial · เปิดใน Chrome/Edge (localhost หรือ https) หรือกดโหมดจำลอง');
      return;
    }
    try {
      setSim(false);
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 9600 });
      portRef.current = port;
      writerRef.current = port.writable.getWriter();
      setConnected(true);
      setStatus('เชื่อมต่อ Uno R3 สำเร็จ (9600) · รับ–ส่งข้อมูล 2 ทาง');

      const decoder = new TextDecoder();
      const reader = port.readable.getReader();
      readerRef.current = reader;
      let buf = '';
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split(/\r?\n/);
        buf = lines.pop() ?? '';
        for (const l of lines) parseLine(l);
      }
    } catch (err) {
      setStatus('เชื่อมต่อไม่สำเร็จ: ' + (err?.message || 'ตรวจว่าปิด Serial Monitor ใน Arduino IDE แล้ว'));
      setConnected(false);
    }
  }

  async function sendCmd(ch) {
    if (connected && writerRef.current) {
      await writerRef.current.write(new TextEncoder().encode(ch));
      setStatus('ส่งคำสั่ง "' + ch + '" ไปยัง Uno R3 แล้ว');
      return;
    }
    if (sim) {
      if (ch === 'T') {
        setData((d) => ({
          ...d,
          left: d.left > 0 ? 0 : d.set,
          missed: d.left > 0 ? d.missed : 0,
          raw: d.left > 0 ? 'BREAK missed:' + d.missed : 'FOCUS (จำลองจากปุ่มเว็บ)',
        }));
      } else if (ch === 'B') {
        setData((d) => ({
          ...d,
          missed: d.left > 0 ? d.missed + 1 : d.missed,
          raw: d.left > 0 ? 'QUIET missed:' + (d.missed + 1) : 'RING (จำลอง)',
        }));
      }
    }
  }

  useEffect(() => {
    if (!sim) return;
    const id = setInterval(() => {
      setData((d) => {
        const left = d.left > 0 ? d.left - 1 : 0;
        const light = Math.max(180, Math.min(820, d.light + Math.round((Math.random() - 0.5) * 30)));
        return {
          ...d,
          light,
          left,
          raw: `light:${light},temp:${d.temp},rh:${d.rh},set:${d.set},left:${left},missed:${d.missed}`,
        };
      });
    }, 1000);
    return () => clearInterval(id);
  }, [sim]);

  useEffect(() => () => { disconnect(); }, []);

  const warn = data.light < 400 || Number(data.temp) > 30;
  const colour = data.left > 0 ? (warn ? '#ef4444' : '#38bdf8') : '#34d399';
  const modeLabel = data.left > 0 ? (warn ? 'FOCUS · เตือนแสง/ร้อน' : 'FOCUS · กำลังจับเวลา') : 'READY · พร้อมเริ่ม';

  return (
    <div className="room-demo">
      <div className="room-stage">
        <div className="room-caption">
          <strong>UNO R3 · WEB SERIAL</strong>
          <span>{connected ? 'เชื่อมบอร์ดจริง 9600' : sim ? 'โหมดจำลองบนจอ' : 'รอเชื่อมต่อ USB'}</span>
        </div>
        <RoomArt colour={colour} />
        <div className="room-caption">
          <b>{modeLabel}</b>
          <span>
            เหลือ {data.left}s · พลาด {data.missed}
          </span>
        </div>
      </div>
      <div className="room-tuning">
        <div className="room-metrics">
          <span>
            แสง A0<b>{data.light}</b>
          </span>
          <span>
            อุณหภูมิ<b>{data.temp} °C</b>
          </span>
          <span>
            ความชื้น<b>{data.rh} %</b>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '.5em', flexWrap: 'wrap' }}>
          {!connected ? (
            <button type="button" className="btn" onClick={connect}>
              เชื่อมต่อ Uno R3 (USB)
            </button>
          ) : (
            <button type="button" className="btn btn-amber" onClick={disconnect}>
              ตัดการเชื่อมต่อ
            </button>
          )}
          {!connected && (
            <button
              type="button"
              className="btn btn-ghost"
              aria-pressed={sim}
              onClick={() => {
                setSim((v) => !v);
                setStatus(!sim ? 'กำลังใช้โหมดจำลอง · กดปุ่มสั่งงานด้านล่างได้เลย' : 'หยุดโหมดจำลองแล้ว');
              }}
            >
              {sim ? 'หยุดโหมดจำลอง' : 'ลองโหมดจำลอง'}
            </button>
          )}
        </div>
        <div style={{ display: 'flex', gap: '.5em', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn"
            disabled={!connected && !sim}
            onClick={() => sendCmd('T')}
          >
            เริ่ม / หยุดจับเวลา (ส่ง T)
          </button>
          <button
            type="button"
            className="btn btn-amber"
            disabled={!connected && !sim}
            onClick={() => sendCmd('B')}
          >
            กดกริ่งจากหน้าเว็บ (ส่ง B)
          </button>
        </div>
        <pre
          style={{
            margin: 0,
            padding: '.55em .8em',
            borderRadius: 'var(--md-shape-sm)',
            background: 'var(--md-inverse-surface)',
            color: 'var(--md-inverse-on-surface)',
            font: '500 .8em/1.4 var(--mono)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {data.raw}
        </pre>
        <p style={{ fontSize: '.86em', margin: 0 }}>{status}</p>
      </div>
    </div>
  );
}
