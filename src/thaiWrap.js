import { cloneElement, isValidElement } from 'react';

const WJ = '\u2060';
const NBSP = '\u00a0';

const compounds = {
  'มือถือ': ['มือ', 'ถือ'],
  'ตอนนี้': ['ตอน', 'นี้'],
  'เดินทาง': ['เดิน', 'ทาง'],
  'ส่วนตัว': ['ส่วน', 'ตัว'],
  'กลางรอบ': ['กลาง', 'รอบ'],
  'คิดเอง': ['คิด', 'เอง'],
  'ตัวเอง': ['ตัว', 'เอง'],
  'ขึ้นมา': ['ขึ้น', 'มา'],
  'ลงไป': ['ลง', 'ไป'],
  'เอาไป': ['เอา', 'ไป'],
  'เข้าใจ': ['เข้า', 'ใจ'],
  'ทำงาน': ['ทำ', 'งาน'],
  'ไม่ได้': ['ไม่', 'ได้'],
  'ไม่ต้อง': ['ไม่', 'ต้อง'],
  'ต่อสาย': ['ต่อ', 'สาย'],
  'ต่อปุ่ม': ['ต่อ', 'ปุ่ม'],
  'ต่อขา': ['ต่อ', 'ขา'],
  'ต่อไฟ': ['ต่อ', 'ไฟ'],
  'ต่อยอด': ['ต่อย', 'อด'],
  'หน้าจอ': ['หน้า', 'จอ'],
  'หน้าเว็บ': ['หน้า', 'เว็บ'],
  'หน้าถัดไป': ['หน้า', 'ถัด', 'ไป'],
  'หน้าแรก': ['หน้า', 'แรก'],
  'ตัวต้านทาน': ['ตัว', 'ต้านทาน'],
  'ตัวรับ': ['ตัว', 'รับ'],
  'ตัวส่ง': ['ตัว', 'ส่ง'],
  'ตัวจับเวลา': ['ตัว', 'จับ', 'เวลา'],
  'ตัวรับแสง': ['ตัว', 'รับ', 'แสง'],
  'ตัวส่งเสียง': ['ตัว', 'ส่ง', 'เสียง'],
  'ปุ่มกด': ['ปุ่ม', 'กด'],
  'กดปุ่ม': ['กด', 'ปุ่ม'],
  'ปรบมือ': ['ปรบ', 'มือ'],
  'ขาสัญญาณ': ['ขา', 'สัญญาณ'],
  'กดค้าง': ['กด', 'ค้าง'],
  'ปิดไฟ': ['ปิด', 'ไฟ'],
  'ผิดปกติ': ['ผิด', 'ปกติ'],
  'ถูกผิด': ['ถูก', 'ผิด'],
  'ปรับเอง': ['ปรับ', 'เอง'],
  'กันภัยเอง': ['กันภัย', 'เอง'],
  'เคยลืม': ['เคย', 'ลืม'],
  'ข้อไหน': ['ข้อ', 'ไหน'],
  'ไม่มีข้อไหนผิด': ['ไม่', 'มี', 'ข้อ', 'ไหน', 'ผิด'],
  'ปิดจอ': ['ปิด', 'จอ'],
  'เปิดไฟ': ['เปิด', 'ไฟ'],
  'เปิดเว็บ': ['เปิด', 'เว็บ'],
  'ไฟติด': ['ไฟ', 'ติด'],
  'ไฟดับ': ['ไฟ', 'ดับ'],
  'ไฟแดง': ['ไฟ', 'แดง'],
  'ไฟเขียว': ['ไฟ', 'เขียว'],
  'ไฟส้ม': ['ไฟ', 'ส้ม'],
  'ไฟน้ำเงิน': ['ไฟ', 'น้ำเงิน'],
  'สีแดง': ['สี', 'แดง'],
  'พรุ่งนี้': ['พรุ่ง', 'นี้'],
  'เมื่อวาน': ['เมื่อ', 'วาน'],
  'วันนี้': ['วัน', 'นี้'],
  'วันแรก': ['วัน', 'แรก'],
  'วันที่': ['วัน', 'ที่'],
  'กลางวัน': ['กลาง', 'วัน'],
  'ครึ่งทาง': ['ครึ่ง', 'ทาง'],
  'อัปโหลด': ['อัป', 'โหลด'],
  'อัปเกรด': ['อัป', 'เกรด'],
  'เด็ดขาด': ['เด็ด', 'ขาด'],
  'ความยาว': ['ความ', 'ยาว'],
  'แปลว่า': ['แปล', 'ว่า'],
  'ยังไง': ['ยัง', 'ไง'],
  'ร่องกลาง': ['ร่อง', 'กลาง'],
  'ต่างกัน': ['ต่าง', 'กัน'],
  'ต่างจาก': ['ต่าง', 'จาก'],
  'พร้อมกัน': ['พร้อม', 'กัน'],
  'ทุกครั้ง': ['ทุก', 'ครั้ง'],
  'หนึ่งครั้ง': ['หนึ่ง', 'ครั้ง'],
  'ครั้งแรก': ['ครั้ง', 'แรก'],
  'ขาซ้ายบน': ['ขา', 'ซ้าย', 'บน'],
  'ขาขวาล่าง': ['ขา', 'ขวา', 'ล่าง'],
  'แถวร่วม': ['แถว', 'ร่วม'],
  'แถวบน': ['แถว', 'บน'],
  'แถวล่าง': ['แถว', 'ล่าง'],
  'ด้านบน': ['ด้าน', 'บน'],
  'ด้านล่าง': ['ด้าน', 'ล่าง'],
  'ข้างใน': ['ข้าง', 'ใน'],
  'ตรงกลาง': ['ตรง', 'กลาง'],
  'ตรงไหน': ['ตรง', 'ไหน'],
  'เสียบสาย': ['เสียบ', 'สาย'],
  'ถอดสาย': ['ถอด', 'สาย'],
  'ใช้สาย': ['ใช้', 'สาย'],
  'จ่ายไฟ': ['จ่าย', 'ไฟ'],
  'รับสัญญาณ': ['รับ', 'สัญญาณ'],
  'ส่งสัญญาณ': ['ส่ง', 'สัญญาณ'],
  'ตั้งเวลา': ['ตั้ง', 'เวลา'],
  'ตั้งชื่อ': ['ตั้ง', 'ชื่อ'],
  'ตั้งกฎ': ['ตั้ง', 'กฎ'],
  'สั่งงาน': ['สั่ง', 'งาน'],
  'เปลี่ยนโหมด': ['เปลี่ยน', 'โหมด'],
  'มือใหม่': ['มือ', 'ใหม่'],
  'ด้วยกัน': ['ด้วย', 'กัน'],
  'มาก่อน': ['มา', 'ก่อน'],
  'แตะหา': ['แตะ', 'หา'],
  'ได้ยินเสียง': ['ได้ยิน', 'เสียง'],
  'ชี้จุดที่ขาด': ['ชี้', 'จุด', 'ที่', 'ขาด'],
};

const tokens = [
  'Arduino Uno R3',
  'Arduino Uno',
  'Arduino IDE',
  'NodeMCU ESP8266',
  'NodeMCU 1.0',
  'Uno R3',
  'Smart Home',
  'Smart Room Hub',
  'Smart Focus Station',
  'Serial Monitor',
  'Serial Plotter',
  'Tinkercad Class',
  'Web Serial API',
  'Web Serial',
  'Idea Wall',
  '(ปกติ + แกล้ง)',
  'Uno + ESP8266',
  'knob ≈ 512',
  'SmartRoom v1 → v2',
  'ต่อ 5V',
];

const units = [
  'บิตต่อวินาที',
  'มิลลิวินาที',
  'ชั่วโมง',
  'วินาที',
  'เส้น',
  'ชิ้น',
  'ครั้ง',
  'รอบ',
  'จุด',
  'ระดับ',
  'ตรา',
  'หน้า',
  'คน',
  'ทีม',
  'บาท',
  'ข้อ',
  'บรรทัด',
  'เคส',
  'ทาง',
  'ตัว',
  'ขา',
  'โหมด',
  'สถานะ',
  'วัน',
  'เดือน',
  'ปี',
  'โอห์ม',
  'kΩ',
  'kHz',
  'MHz',
  'Hz',
  'mA',
  'ms',
  'µs',
  '°C',
  '°F',
  'V',
  'Ω',
  '%',
  'วิ',
  'นาที',
];

const longestFirst = (items) => [...items].sort((a, b) => b.length - a.length);
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const compoundPattern = new RegExp(longestFirst(Object.keys(compounds)).map(escape).join('|'), 'g');
const tokenPattern = new RegExp(longestFirst(tokens).map(escape).join('|'), 'g');
const numberUnitPattern = new RegExp(
  `(\\d+(?:[.,]\\d+)?)( +)(${longestFirst(units).map(escape).join('|')})`,
  'g',
);

export function thaiKeep(text) {
  if (typeof text !== 'string' || !text) return text;
  return text
    .replace(tokenPattern, (match) => match.replace(/ /g, NBSP))
    .replace(numberUnitPattern, (_, number, spaces, unit) => number + NBSP.repeat(spaces.length) + unit)
    .replace(compoundPattern, (match) => compounds[match].join(WJ));
}

const skipProps = new Set([
  'className', 'id', 'href', 'src', 'target', 'rel', 'type', 'role', 'style',
  'key', 'ref', 'htmlFor', 'title', 'code', 'aria-label',
]);
const skipTags = new Set(['pre', 'code', 'svg']);

function mapTree(value) {
  if (typeof value === 'string') return thaiKeep(value);
  if (Array.isArray(value)) return value.map(mapTree);
  if (isValidElement(value)) return thaiTree(value);
  return value;
}

export function thaiTree(node) {
  if (typeof node === 'string') return thaiKeep(node);
  if (Array.isArray(node)) return node.map(thaiTree);
  if (!isValidElement(node) || skipTags.has(node.type)) return node;
  let changed = false;
  const props = {};
  for (const [key, value] of Object.entries(node.props)) {
    if (skipProps.has(key) || key.startsWith('data-') || key.startsWith('aria-') || key.startsWith('on')) {
      props[key] = value;
      continue;
    }
    const next = mapTree(value);
    if (next !== value) changed = true;
    props[key] = next;
  }
  if (!changed) return node;
  // Pass children as arguments: a rebuilt array prop makes React ask for keys on static children.
  const { children, ...rest } = props;
  return Array.isArray(children) ? cloneElement(node, rest, ...children) : cloneElement(node, props);
}
