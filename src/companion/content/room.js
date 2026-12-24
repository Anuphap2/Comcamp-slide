export default {
  'analog-light': {
    type: 'concept',
    prompt: 'ลากแถบแสงจากมือบังไปถึงใต้โคม แล้วดูค่า A0',
    steps: ['กดปุ่มเทียบค่า A0 ที่ 240, 500 และ 810', 'สังเกตว่าแรงดันที่จุด A0 เปลี่ยนไปทางไหน'],
    code: 'analogRead(A0)',
    tip: 'บน Uno ค่าอ่านอยู่ในช่วง 0–1023 จุด A0 อยู่ระหว่าง LDR กับตัวต้านทาน 10 kΩ',
  },
  'dht-signal': {
    type: 'concept',
    prompt: 'โต๊ะเราร้อนกี่ °C? ทายก่อนเซนเซอร์บอก',
    steps: ['หยิบ DHT11 กล่องฟ้าจากชุด ทายอุณหภูมิกับความชื้นตอนนี้ จดไว้เทียบตอน LAB 3'],
  },
  hysteresis: {
    type: 'concept',
    prompt: 'ใช้เกณฑ์เดียว แล้วค่าแกว่งแถว 300 แบบนี้ ไฟจะเป็นยังไง?',
    steps: [
      'ทายก่อน: ค่าชุดนี้ทำให้ไฟเปิด–ปิดสลับกันกี่ครั้ง',
      'คิดวิธีให้ไฟนิ่ง แล้วจดคำตอบไว้',
      'พอจอเปลี่ยนกติกา ทายว่า 340 ทั้งสองครั้ง ไฟเหมือนกันไหม',
    ],
  },
  'curtain-lab': {
    type: 'lab',
    prompt: 'ลองบังแล้วปล่อย LDR ดูว่าม่านเปิด–ปิดตามเกณฑ์ไหม',
    steps: [
      'อัปโหลด SmartCurtain.ino บนคอม เปิด Serial Monitor 9600 ดูค่า L, T, H และ CURTAIN',
      'บัง LDR แล้วปล่อย ดูม่านหมุน จากนั้นกด D3 สลับ AUTO กับ MANUAL',
      'จูน LIGHT_CLOSE กับ LIGHT_OPEN อัปโหลดใหม่ แล้วลองในโหมด AUTO อีกรอบ',
    ],
    code: 'const int LIGHT_CLOSE = 360;\nconst int LIGHT_OPEN = 460;\n\nif (lightVal < LIGHT_CLOSE)\n  setCurtain(true);\nelse if (lightVal > LIGHT_OPEN)\n  setCurtain(false);',
    marks: ['360', '460'],
    tip: 'ลองเทียบ 350 → 400 กับ 470 → 400 ตอนจบม่านอยู่ท่าเดียวกันไหม?',
  },
  'security-lab': {
    type: 'lab',
    prompt: 'ใช้ค่าที่วัดได้ตั้งเกณฑ์เตือนให้ตรงกับเซนเซอร์ของตัวเอง',
    steps: [
      'เปิด SmartSecurity.ino บนคอม ตั้ง SENSOR_MODE: 1\u00a0=\u00a0Flame, 2\u00a0=\u00a0Sound, 3\u00a0=\u00a0Water แล้วอัปโหลด',
      'เปิด Serial Plotter ที่ 9600 ดูกราฟเทียบค่าปกติกับค่าตอนเกิดเหตุ ปรับ SENSOR_LIMIT แล้วอัปโหลดใหม่',
      'ตั้ง REQUIRED_HITS เป็น 1 กับ 5 (อัปโหลดใหม่ทุกครั้ง) เตือนง่ายต่างกันไหม',
      'ลองให้สถานะเตือนค้าง แล้วกด D3 ปิดเสียงและรีเซ็ต',
    ],
    warning: 'ถอด USB ก่อนเปลี่ยนเซนเซอร์ ต่อทีละ 1 โมดูลเข้าขา A1',
  },
  'day-one': {
    type: 'concept',
    prompt: 'บอร์ดเก็บได้ทีละ 1 sketch ตอนนี้บนบอร์ดคือแล็บล่าสุด',
    steps: [
      'ปิด Serial Monitor เสียบ USB ไว้ แล้วลองแล็บล่าสุดว่ายังทำงานเองไหม',
      'ลองสรุปเองว่าอีก 3 แล็บทำอะไรได้',
      'เซฟไฟล์ทั้ง 4 แล็บบนคอมไว้ใช้พรุ่งนี้',
    ],
  },
  'uno-web': {
    type: 'concept',
    prompt: 'ดูวิทยากรสั่ง Uno จากหน้าเว็บ แล้วทายว่า ถ้ากดกริ่งตอนกำลังจับเวลา จะเกิดอะไรขึ้น?',
    pairs: [['ส่ง T', 'เริ่ม / หยุดจับเวลา'], ['ส่ง B', 'กดกริ่ง']],
    choices: ['กริ่งดังทันที', 'กริ่งเงียบ แต่เลข “พลาด” เพิ่ม', 'หยุดจับเวลา'],
  },
  'meet-wifi': {
    type: 'concept',
    prompt: 'เก็บ Uno กับสายเดิมออกจากแผงให้หมดก่อน แล้วหา USB, D6, D7 และ A0 บน NodeMCU',
    pairs: [['D6', 'DHT11'], ['D7', 'ปุ่มเปลี่ยนโหมด'], ['A0', 'LDR']],
    warning: 'ใช้ USB ของ NodeMCU เส้นเดียว จ่ายไฟจาก 3V3 เท่านั้น ห้ามใช้ 5V, VIN หรือ VU',
  },
  'rgb-pwm': {
    type: 'concept',
    prompt: 'ลองเลื่อนทีละสี ดูไฟกับคลื่น PWM ไปพร้อมกัน',
    tip: '0 คือดับ · 255 คือเปิดตลอดรอบ ยิ่งเพิ่มค่า PWM ช่วงที่ไฟติดก็ยิ่งกว้างขึ้น',
  },
  'map-math': {
    type: 'concept',
    prompt: 'ถ้า A0 อ่านได้ครึ่งทาง (light ≈ 512) ค่า level จะได้ประมาณเท่าไร?',
    pairs: [['ค่าดิบจาก A0', '0–1023'], ['PWM ที่ขา D1', '0–255']],
    code: 'int light = analogRead(A0);\nint level = map(light, 0, 1023, 0, 255);\nanalogWrite(D1, level);',
    choices: ['ประมาณ 64', 'ประมาณ 127', 'ประมาณ 255', 'ประมาณ 512'],
  },
  'room-button': {
    type: 'concept',
    prompt: 'เช็กตำแหน่งปุ่ม D7 ก่อนเสียบ USB',
    steps: ['วางปุ่มคร่อมร่องกลางที่ e24, f24, e26, f26', 'ไล่สายจาก D7 ไป a24 และจากราง − ไป j26'],
    warning: 'ถอด USB ก่อนต่อสาย อย่าใช้แถวร่วมกับ LDR ให้ TA ตรวจก่อนเสียบ USB กลับ',
  },
  'room-api': {
    type: 'concept',
    prompt: 'GET ถามสถานะ POST ส่งคำสั่ง ลองอ่านคู่ชื่อกับค่าใน JSON คู่ไหนมาจากเซนเซอร์?',
    code: 'GET /api/status\n\n{ "mode": 1, "light": 625,\n  "temp": 28, "ruleOn": false }\n\nPOST /api/control\nmode=0',
    choices: ['mode กับ ruleOn', 'light กับ temp', 'temp กับ ruleOn'],
    tip: 'ตัวอย่างนี้ใช้ SmartHome_Starter ลองกด D7 แล้วดูว่า mode เปลี่ยนไหม',
  },
  'room-connect': {
    type: 'lab',
    prompt: 'อัปโหลดโค้ดขึ้น NodeMCU แล้วลองอ่านและสั่งงานผ่าน API',
    steps: [
      'บนคอม เปิด SmartHome_Starter.ino แก้ ROOM_NAME และตั้ง USE_LAB_WIFI=1',
      'เลือกบอร์ด NodeMCU 1.0 แล้วอัปโหลด',
      'เปิด Serial Monitor ที่ 115200 กด RST แล้วอ่าน IP หรือรหัส Wi-Fi',
      'ต่อ Wi-Fi และเปิดที่อยู่ตามตารางข้างบน ต่อท้ายด้วย /api/status เพื่อดู JSON',
      'ลอง /api/control?mode=1 แล้วดูค่า mode ใน JSON ที่ตอบกลับ',
      'หา TODO ใน handleStatus() และ evaluateRule() แล้วอ่านว่าโค้ดตรงนั้นทำอะไร',
    ],
    pairs: [
      ['Connected!', 'ต่อ Wi-Fi SmartHome_25 (รหัสดูที่ LAB_PASS ในโค้ด) แล้วเปิด IP ที่ขึ้น'],
      ['AP SSID', 'ต่อ Wi-Fi ห้องเรา แล้วเปิด http://192.168.4.1'],
    ],
  },
};
