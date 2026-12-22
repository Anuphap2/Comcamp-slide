import { Cue, useSequence } from './Playback.jsx';
import { thaiTree } from './thaiWrap.js';
import { Cues } from './Workshop.jsx';
import { useState } from 'react';

export function TryQueue() {
  const [issued, issue] = useState(0);
  const [now, call] = useState(0);
  const [paused, pause] = useState(false);
  const [message, say] = useState('ให้เพื่อนสองคนผลัดกันรับคิว');
  return thaiTree(
    <div className="grid-2">
      <div
        className="card"
        style={{ background: '#10263e', color: 'white', textAlign: 'center', padding: '2cqw' }}
      >
        <p>ร้านน้ำหน้าโรงอาหาร · จอจำลอง</p>
        <div style={{ display: 'flex', justifyContent: 'space-evenly', margin: '1em 0' }}>
          {[
            [now || '—', 'กำลังเรียก'],
            [issued - now, 'คนรอ'],
          ].map(([n, label]) => (
            <div key={label}>
              <strong style={{ display: 'block', font: '700 5cqw var(--mono)', color: '#79ebd5' }}>
                {n}
              </strong>
              {label}
            </div>
          ))}
        </div>
        <p aria-live="polite">{message}</p>
      </div>
      <div style={{ display: 'grid', gap: '.7em' }}>
        <h2>ลองเล่นเป็นลูกค้ากับคนขาย</h2>
        <button
          className="btn"
          onClick={() => {
            if (paused) return say('พักรับคิวใหม่ เรียกคิวเดิมได้');
            if (issued - now >= 4) return say('คิวเต็ม ลองเรียกลูกค้าก่อน');
            issue(issued + 1);
            say('ลูกค้าคนใหม่ได้บัตรเลข ' + (issued + 1));
          }}
        >
          ลูกค้าใหม่ · รับบัตรคิว
        </button>
        <button
          className="btn btn-amber"
          onClick={() => {
            if (issued === now) return say('ไม่มีคนรอ เลขไม่ขยับ');
            call(now + 1);
            say('คิว ' + (now + 1) + ' มารับน้ำได้เลย');
          }}
        >
          D6 · เรียกคนถัดไป
        </button>
        <button
          className="btn"
          aria-pressed={paused}
          onClick={() => {
            say(paused ? 'เปิดรับคิวแล้ว' : 'พักรับคิวใหม่ เรียกคิวเดิมได้');
            pause(!paused);
          }}
        >
          D5 · {paused ? 'เปิดรับคิวอีกครั้ง' : 'พักรับคิวใหม่'}
        </button>
        <button
          className="btn btn-ghost"
          onClick={() => {
            pause(false);
            issue(0);
            call(0);
            say('พร้อมเปิดร้าน');
          }}
        >
          เริ่มรอบใหม่
        </button>
        <p>ลองเรียกตอนคนรอเป็นศูนย์ ถ้าเลขยังขยับ ลูกค้าคนถัดไปจะเจออะไร?</p>
      </div>
    </div>
  );
}

export function Wiring({ esp = false, second = false, room = false }) {
  const step = 2;
  const pin = room ? 'D7' : second ? 'D5' : esp ? 'D6' : '2';
  const offset = room ? 12 : second ? 8 : 0;
  const steps = [
    [
      'วางปุ่มคร่อมร่องกลาง',
      room
        ? 'ตัวอย่างวางขาปุ่มที่ e24, f24, e26, f26 เว้นแถว LDR และตัวต้านทานทั้งหมด'
        : second
          ? 'เก็บปุ่มแรกไว้ วางปุ่มสองที่ e20, f20, e22, f22 บนแผงเดิม'
          : 'ตัวอย่างนี้ใช้ขาที่ e12, f12, e14, f14 ถ้าช่วงขาต่างกัน ให้ TA ช่วยดู อย่าฝืนกด',
    ],
    [
      'สายสัญญาณ · ' + pin + ' → a' + (12 + offset),
      'เสียบรู a ที่เลขเดียวกับขาซ้ายบนของปุ่ม อีกปลายไปที่ ' +
        (room ? 'D7 บน NodeMCU' : second ? 'D5 บน NodeMCU' : esp ? 'D6 บน NodeMCU' : 'เลข 2 บน Uno'),
    ],
    [
      (room ? 'สายกลับ · ราง − → j' : 'สายกลับ · GND → j') + (14 + offset),
      room
        ? 'เสียบรู j ที่เลขเดียวกับขาขวาล่าง อีกปลายลงราง −'
        : second
        ? 'ใช้สายอีกสี จาก j22 ไป GND อีกขาบน NodeMCU ห้ามเสียบทับสายปุ่มแรก'
        : 'เสียบรู j ที่เลขเดียวกับขาขวาล่าง อีกปลายไป GND บนบอร์ด อ่านตามป้ายจริง',
    ],
  ];
  return thaiTree(
    <div className="grid-2">
      <figure className="card">
        <svg
          viewBox="0 0 540 330"
          width="100%"
          role="img"
          aria-label={pin + ' → a' + (12 + offset) + (room ? ' และ ราง − → j' : ' และ GND → j') + (14 + offset)}
        >
          <rect x="81" y="12" width="378" height="298" rx="16" fill="#edf2f7" />
          <rect x="258" y="12" width="24" height="298" fill="#c9d6e3" />
          {Array.from('abcdefghij', (col, i) => {
            const x = 111 + i * 32 + (i >= 5 ? 30 : 0);
            return (
              <g key={col}>
                <text x={x} y="40" textAnchor="middle" fontSize="20">
                  {col}
                </text>
                {[11, 12, 13, 14, 15].map((n) => (
                  <circle key={n} cx={x} cy={73 + (n - 11) * 49} r="7" fill="#405672" />
                ))}
              </g>
            );
          })}
          {[11, 12, 13, 14, 15].map((n) => (
              <text key={n} x={room ? 51 : 54} y={(!room && step >= 1 && n === 12 ? 63 : 80) + (n - 11) * 49} fontSize="18">
              {n + offset}
            </text>
          ))}
          {step >= 1 && (
            <g>
              <path d="M111 122H239" stroke="#00878f" strokeOpacity=".35" strokeWidth="21" />
              <path d={room ? 'M111 122H86V97H29V58' : 'M111 122H29V65'} fill="none" stroke="#00878f" strokeWidth="8" />
              <text x="28" y="46" fontSize="24" fontWeight={room ? 700 : undefined} fill="#005f66" textAnchor="middle">
                {pin}
              </text>
            </g>
          )}
          {step >= 2 && (
            <g>
              <path d="M301 220H429" stroke={room ? '#334155' : '#ea580c'} strokeOpacity=".35" strokeWidth="21" />
              <path d="M429 220H496V263" fill="none" stroke={room ? '#334155' : '#9a3412'} strokeWidth="8" />
              <text x="496" y="291" fontSize="21" fontWeight={room ? 700 : undefined} fill={room ? '#334155' : '#9a3412'} textAnchor="middle">
                {room ? 'ราง −' : 'GND'}
              </text>
            </g>
          )}
          <rect x="218" y="123" width="104" height="96" rx="12" fill="#203449" />
          {[239, 301].map((x) => (
            <g key={x}>
              {[122, 220].map((y) => (
                <circle key={y} cx={x} cy={y} r="9" fill="#ffca61" stroke="#203449" strokeWidth="3" />
              ))}
            </g>
          ))}
          <circle cx="270" cy="171" r="33" fill="#fbbf24" stroke="#e49709" strokeWidth="5" />
        </svg>
        <figcaption>{room ? 'มองจากด้านบน · a ซ้าย j ขวา' : 'มองจากด้านบน · หัน a ไว้ซ้าย j ไว้ขวา ดูเลขแถวบนแผงจริง'}</figcaption>
      </figure>
      <div style={{ display: 'grid', gap: '.55em' }}>
        {steps.map(([title, text], i) => (
          <div key={title} className="card static-step">
            <strong>
              {i + 1} · {title}
            </strong>
            <p style={{ fontSize: '.9em' }}>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function QueueLesson({ id, lesson }) {
  const { act, time, title, view, steps, check, codeFile, cues, numbered, warn } = lesson;
  return thaiTree(
    <>
      <div className="slide-head">
        <span className="act-pill lab-pill">{act}</span>
        <span className="time-tag">{time}</span>
      </div>
      <h1 id={'heading-' + id}>{title}</h1>
      <div className="body">
        {view}
        {cues && <Cues cues={cues} check={check} warn={warn} numbered={numbered} />}
        {steps && (
          <div className={steps.length === 2 ? 'grid-2' : 'grid-3'}>
            {steps.map(([head, text], i) => (
              <div key={head} className={'card ' + ['card-accent', 'card-amber', 'card-emerald'][i]}>
                <h2>{head}</h2>
                <p style={{ whiteSpace: 'pre-line' }}>{text}</p>
              </div>
            ))}
          </div>
        )}
        {check && !cues && (
          <div className="callout">
            <div>
              <strong>เช็กก่อนผ่าน · </strong>
              {check}
            </div>
          </div>
        )}
        {codeFile && (
          <button className="code-trigger" data-open-code={codeFile}>
            เปิดโค้ด {codeFile} <kbd>C</kbd>
          </button>
        )}
      </div>
    </>
  );
}

export function BoardGuide({ esp = false, smart = false }) {
  const [selected, select] = useSequence(smart ? 4 : esp ? 5 : 3);
  const points = smart
    ? [
        ['USB', 641, 429, 835, 492],
        ['D6', 580, 212, 725, 91],
        ['D7', 602, 231, 745, 110],
        ['A0', 201, 201, 100, 95],
      ]
    : esp
      ? [
          ['USB', 641, 429, 835, 492],
          ['D6', 580, 212, 725, 91],
          ['D5', 559, 193, 704, 80],
          ['GND', 690, 311, 857, 245],
          ['G', 538, 176, 680, 70],
        ]
      : [
          ['USB', 195, 204, 178, 341],
          ['2', 767, 76, 771, 247],
          ['GND', 444, 77, 410, 240],
        ];
  const [name, x, y, tx, ty] = points[selected];
  return thaiTree(
    <figure style={{ textAlign: 'center' }}>
      <svg
        viewBox={esp ? '0 0 980 653' : '0 0 980 645'}
        style={{ width: '100%', height: '22cqw' }}
        role="img"
        aria-label={'ตำแหน่ง ' + name + ' บน ' + (esp ? 'NodeMCU' : 'Uno')}
      >
        <image href={esp ? './images/esp.webp' : './images/uno.webp'} width="980" height={esp ? 653 : 645} />
        <path d={'M' + x + ' ' + y + ' L' + tx + ' ' + ty} stroke="white" strokeWidth="14" />
        <path d={'M' + x + ' ' + y + ' L' + tx + ' ' + ty} stroke="#db4c0c" strokeWidth="7" />
        <circle cx={x} cy={y} r={selected ? 15 : 29} stroke="white" strokeWidth="7" fill="#db4c0c" />
        <rect
          x={tx - 74}
          y={ty - 39}
          width="148"
          height="78"
          rx="16"
          fill="#9a3412"
          stroke="white"
          strokeWidth="5"
        />
        <text x={tx} y={ty + 17} textAnchor="middle" fontSize="50" fontWeight="bold" fill="white">
          {name}
        </text>
      </svg>
      <figcaption>{esp ? 'NodeMCU 1.0 · ดูป้ายบนรุ่นที่ได้รับด้วย' : 'Uno R3 · หันช่อง USB สีเงินไปทางซ้าย'}</figcaption>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '.45em', marginTop: '.4em' }}>
        {points.map(([label], i) => (
          <Cue
            key={label}
            className={selected === i ? 'btn' : 'btn btn-ghost'}
            aria-pressed={selected === i}
            onClick={() => select(i)}
          >
            {label}
          </Cue>
        ))}
      </div>
    </figure>
  );
}
