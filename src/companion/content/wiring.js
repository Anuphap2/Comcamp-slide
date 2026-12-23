// Companion wiring content (2D step-by-step).
// A step is one wire: `from` is short part + leg for the chip, `to` is where it plugs in, `color` a CSS colour.
// `pin` is a key in boards.js, or 'RP' / 'RN' for a hole in the breadboard's + / − rail.
// `links` draws a jumper between an Uno/NodeMCU pin and a rail: [['GND', 'RN']].
// `kind`: 'safety' (unplug / stop first), 'check' (already wired or a rule, no new wire), 'ta' (hand to the TA).
// Each Uno hole takes one wire, so everything that shares 5V or GND goes to a rail.
// Red means power and black means GND; red-light signals (LED on A2, RGB R) are pink.
// 3D: item `model` picks a scene (scripts/board3d-scenes.py); step `end` is the part's pin key and the name of
// its wire there, `pin3` the board-side key when it differs from `pin`.
const PINK = '#be185d';

const usbOff = { kind: 'safety', text: 'ถอดสาย USB ก่อนต่อสาย', from: 'USB', to: 'ถอดออก' };
const gndRail = (text = 'GND ของ Uno → ราง −') => ({
  text,
  from: 'Uno GND',
  to: 'ราง −',
  color: 'black',
  pin: 'GND',
  links: [['GND', 'RN']],
  end: 'LINK_GND',
});
const railsCheck = {
  kind: 'check',
  text: 'เช็กรางไฟเดิม: 5V → ราง + และ GND → ราง −',
  from: 'รางไฟเดิม',
  to: '5V และ GND',
  color: 'black',
  pin: 'GND',
  links: [['5V', 'RP'], ['GND', 'RN']],
  end: 'LINK_GND',
};
const oldPart = (name, pin, end, text, color) => ({
  kind: 'check',
  text: `เช็ก${/^[A-Z]/.test(name) ? ' ' : ''}${name}เดิม: ${text}`,
  from: `${name}เดิม`,
  to: pin,
  color,
  pin,
  end,
});
const oldSignals = [
  oldPart('LED เขียว', 'D5', 'LEDG_A', 'ขายาว → R 220Ω → D5 และขาสั้น → ราง −', 'green'),
  oldPart('LED แดง', 'A2', 'LEDR_A', 'ขายาว → R 220Ω → A2 และขาสั้น → ราง −', PINK),
  oldPart('Buzzer ', 'D8', 'BZ_P', 'ขา + → D8 และขา − → ราง −', 'orange'),
];
const newSignals = [
  {
    text: 'LED เขียว: ขา + (ขายาว) → R 220Ω → D5',
    from: 'LED เขียว +',
    to: 'D5',
    color: 'green',
    pin: 'D5',
    end: 'LEDG_A',
    warn: 'ต้องมี R 220Ω คั่น ห้ามต่อ LED ตรงเข้า D5',
  },
  { text: 'LED เขียว: ขา − (ขาสั้น) → ราง −', from: 'LED เขียว −', to: 'ราง −', color: 'black', pin: 'RN', end: 'LEDG_K', pin3: 'RN_LEDG' },
  {
    text: 'LED แดง: ขา + (ขายาว) → R 220Ω → A2',
    from: 'LED แดง +',
    to: 'A2',
    color: PINK,
    pin: 'A2',
    end: 'LEDR_A',
    warn: 'ต้องมี R 220Ω คั่น ห้ามต่อ LED ตรงเข้า A2',
  },
  { text: 'LED แดง: ขา − (ขาสั้น) → ราง −', from: 'LED แดง −', to: 'ราง −', color: 'black', pin: 'RN', end: 'LEDR_K', pin3: 'RN_LEDR' },
];
const newBuzzer = [
  { text: 'Buzzer: ขา + → D8', from: 'Buzzer +', to: 'D8', color: 'orange', pin: 'D8', end: 'BZ_P' },
  { text: 'Buzzer: ขา − → ราง −', from: 'Buzzer −', to: 'ราง −', color: 'black', pin: 'RN', end: 'BZ_N', pin3: 'RN_BZ' },
];
// The switch joins its legs straight across the gap, so only the diagonal pair is safe to use.
const newButton = (name, pin, key, warn) => [
  {
    text: `${name}: วางคร่อมร่องกลาง ขาซ้ายบน → ${pin}`,
    from: `${name} ซ้ายบน`,
    to: pin,
    color: 'blue',
    pin,
    end: `${key}_A`,
  },
  {
    text: `${name}: ขาขวาล่าง (ทแยงกับขาแรก) → ราง −`,
    from: `${name} ขวาล่าง`,
    to: 'ราง −',
    color: 'black',
    pin: 'RN',
    end: `${key}_B`,
    pin3: `RN_${key}`,
    warn,
  },
];

export const wiring = {
  // LAB 1 runs on Tinkercad. The .ino default LCD_ADDR is 0x27; Tinkercad's PCF8574 is usually 0x20.
  'bell-wires': {
    id: 'bell-wires',
    type: 'wiring',
    board: 'uno',
    model: 'uno-bell',
    title: 'ต่อจอ LCD 1602 I2C + ปุ่ม + Buzzer + LED (Tinkercad)',
    intro: 'เช็กสายเดิมของจอและ D2 แล้วต่อเพิ่มตามพี่ 3 รอบ คือ D3, Piezo และไฟสถานะ',
    steps: [
      { kind: 'safety', text: 'หยุด Simulation ก่อนต่อสาย', from: 'Simulation', to: 'หยุดก่อน' },
      { ...gndRail(), pin3: 'GND2' },
      { text: 'จอ LCD: GND → ราง −', from: 'LCD GND', to: 'ราง −', color: 'black', pin: 'RN', end: 'LCD_GND', pin3: 'RN_LCD' },
      {
        text: 'จอ LCD: VCC → 5V',
        from: 'LCD VCC',
        to: '5V',
        color: 'red',
        pin: '5V',
        end: 'LCD_VCC',
        warn: 'อย่าให้สาย 5V ไปอยู่แถวเดียวกับ GND จะลัดวงจร',
      },
      { text: 'จอ LCD: SDA → A4', from: 'LCD SDA', to: 'A4', color: 'teal', pin: 'A4', end: 'LCD_SDA' },
      { text: 'จอ LCD: SCL → A5', from: 'LCD SCL', to: 'A5', color: 'teal', pin: 'A5', end: 'LCD_SCL' },
      ...newButton('ปุ่มกริ่ง', 'D2', 'BTN1', 'ใช้ขาคู่ทแยง ถ้าต่อขาที่อยู่ตรงข้ามกัน วงจรจะต่อถึงกันตลอด'),
      ...newButton('ปุ่ม DND', 'D3', 'BTN2'),
      ...newBuzzer,
      ...newSignals,
    ],
    outro:
      'คลิกจอใน Tinkercad แล้วตั้ง Type = PCF8574 และ Address = 0x20 ให้ตรงกับ LCD_ADDR ในโค้ด',
  },

  // SmartDoorRFID.ino sets USE_LCD 0, so no LCD wires. The D2 button stays as slide 18 left it (j14 in a GND hole).
  // RC522 VCC comes before the 5V rail exists, so it cannot land there by mistake.
  'rfid-wires': {
    id: 'rfid-wires',
    type: 'wiring',
    board: 'uno',
    model: 'uno-rfid',
    title: 'ต่อ RC522 (3.3V!) และ Servo 9G บน Uno จริง',
    intro: 'เริ่มต่อ Uno จริงจากแผงเปล่า ใช้ SPI กับ RC522 ไม่ต้องต่อจอ LCD',
    steps: [
      usbOff,
      { text: 'วางปุ่มคร่อมร่องกลาง ต่อ a12 → D2 และ j14 → GND', from: 'ปุ่ม', to: 'D2 และ GND', pin: 'D2', end: 'BTN1_A', color: 'blue' },
      {
        text: 'RC522: VCC → 3.3V',
        from: 'RC522 VCC',
        to: '3.3V',
        color: 'red',
        pin: '3V3',
        end: 'RC_33',
        warn: 'ห้ามต่อ 5V เด็ดขาด โมดูลพังได้',
      },
      { text: 'RC522: RST → D9', from: 'RC522 RST', to: 'D9', color: 'purple', pin: 'D9', end: 'RC_RST' },
      { text: 'RC522: SDA (SS) → D10', from: 'RC522 SDA', to: 'D10', color: 'purple', pin: 'D10', end: 'RC_SDA' },
      { text: 'RC522: MOSI → D11', from: 'RC522 MOSI', to: 'D11', color: 'purple', pin: 'D11', end: 'RC_MOSI' },
      { text: 'RC522: MISO → D12', from: 'RC522 MISO', to: 'D12', color: 'purple', pin: 'D12', end: 'RC_MISO' },
      { text: 'RC522: SCK → D13', from: 'RC522 SCK', to: 'D13', color: 'purple', pin: 'D13', end: 'RC_SCK' },
      gndRail('GND ของ Uno (ช่องที่ว่าง) → ราง −'),
      { text: 'RC522: GND → ราง −', from: 'RC522 GND', to: 'ราง −', color: 'black', pin: 'RN', end: 'RC_GND', pin3: 'RN_RC' },
      {
        text: '5V ของ Uno → ราง +',
        from: 'Uno 5V',
        to: 'ราง +',
        color: 'red',
        pin: '5V',
        links: [['5V', 'RP']],
        end: 'LINK_5V',
        warn: 'ราง + เป็น 5V แล้ว ห้ามย้าย VCC ของ RC522 มาเสียบ',
      },
      { text: 'Servo: สายแดง → ราง + (5V)', from: 'Servo แดง', to: 'ราง +', color: 'red', pin: 'RP', end: 'SV_VCC', pin3: 'RP_SV' },
      { text: 'Servo: สายน้ำตาล → ราง −', from: 'Servo น้ำตาล', to: 'ราง −', color: 'black', pin: 'RN', end: 'SV_GND', pin3: 'RN_SV' },
      {
        text: 'Servo: สายส้ม → D6',
        from: 'Servo ส้ม',
        to: 'D6',
        color: 'orange',
        pin: 'D6',
        end: 'SV_SIG',
        warn: 'ห้ามใช้มือบิดแกน Servo',
      },
      ...newSignals,
      ...newBuzzer,
      {
        kind: 'ta',
        text: 'ให้พี่ TA เช็ก VCC = 3.3V ก่อนเสียบ USB',
        from: 'RC522 VCC',
        to: '3.3V เท่านั้น',
        color: 'red',
        pin: '3V3',
        end: 'RC_33',
      },
    ],
    outro: 'ดูสถานะประตูจาก Serial, LED และ Buzzer แทนจอ LCD',
  },

  // SmartCurtain.ino sets USE_LCD 0 and reads D2 and D3. D3 was only ever wired in Tinkercad, so it is new here.
  'curtain-wires': {
    id: 'curtain-wires',
    type: 'wiring',
    board: 'uno',
    model: 'uno-curtain',
    title: 'เพิ่ม DHT11 (D4) และ LDR + 10 kΩ (A0)',
    intro: 'ใช้แผงเดิมจาก LAB 2 แล้วเพิ่ม DHT11, LDR และปุ่ม D3',
    steps: [
      usbOff,
      railsCheck,
      { text: 'DHT11: ขา + → ราง +', from: 'DHT11 +', to: 'ราง +', color: 'red', pin: 'RP', end: 'DHT_V', pin3: 'RP_DHT' },
      { text: 'DHT11: ขา − → ราง −', from: 'DHT11 −', to: 'ราง −', color: 'black', pin: 'RN', end: 'DHT_G', pin3: 'RN_DHT' },
      {
        text: 'DHT11: DATA → D4',
        from: 'DHT11 DATA',
        to: 'D4',
        color: 'blue',
        pin: 'D4',
        end: 'DHT_S',
        warn: 'D4 อยู่ฝั่ง DIGITAL อย่าสลับกับ A4',
      },
      { text: 'LDR: ขาแรก → ราง +', from: 'LDR ขา 1', to: 'ราง +', color: 'red', pin: 'RP', end: 'LDR_A', pin3: 'RP_LDR' },
      {
        text: 'แถวร่วม: LDR อีกขา + R 10 kΩ ขาแรก → A0',
        from: 'แถวร่วม',
        to: 'A0',
        color: 'teal',
        pin: 'A0',
        end: 'LDR_J',
        warn: 'R 10 kΩ แถบสีน้ำตาล-ดำ-ส้ม อย่าหยิบ 220Ω',
      },
      { text: 'R 10 kΩ: อีกขา → ราง −', from: 'R 10 kΩ', to: 'ราง −', color: 'black', pin: 'RN', end: 'R10_B', pin3: 'RN_R10' },
      ...newButton('ปุ่ม D3', 'D3', 'BTN2').map((step, i) => (i ? step : { ...step, text: 'ปุ่ม D3 (ใหม่): วางคร่อมร่องกลาง ขาซ้ายบน → D3' })),
      oldPart('ปุ่ม D2 ', 'D2', 'BTN1_A', 'a12 → D2 และ j14 → GND', 'blue'),
      oldPart('Servo ', 'D6', 'SV_SIG', 'ส้ม → D6, แดง → ราง +, น้ำตาล → ราง −', 'orange'),
      ...oldSignals,
    ],
    outro: 'ถ้าสายรก ถอดโมดูล RC522 ออกได้ · ให้พี่ TA ตรวจก่อนเสียบ USB',
  },

  'security-wires': {
    id: 'security-wires',
    type: 'wiring',
    board: 'uno',
    model: 'uno-security',
    title: 'เลือกเซนเซอร์กันภัย 1 ตัว → A1',
    intro: 'หยิบโมดูล 1 ตัว: Flame, Sound หรือ Water Level',
    steps: [
      usbOff,
      { ...railsCheck, pin3: 'GND2' },
      { text: 'เซนเซอร์: VCC (+) → ราง +', from: 'เซนเซอร์ VCC', to: 'ราง +', color: 'red', pin: 'RP', end: 'SENS_V', pin3: 'RP_SENS' },
      { text: 'เซนเซอร์: GND (−) → ราง −', from: 'เซนเซอร์ GND', to: 'ราง −', color: 'black', pin: 'RN', end: 'SENS_G', pin3: 'RN_SENS' },
      {
        text: 'เซนเซอร์: ขา AO หรือ S → A1',
        from: 'เซนเซอร์ AO/S',
        to: 'A1',
        color: 'teal',
        pin: 'A1',
        end: 'SENS_S',
        warn: 'อย่าสลับกับ A0 และอย่าใช้ขา DO',
      },
      oldPart('ปุ่ม D3 ', 'D3', 'BTN2_A', 'ขาซ้ายบน → D3 และขาขวาล่าง → ราง −', 'blue'),
      ...oldSignals,
    ],
    outro: 'ตั้ง SENSOR_MODE ให้ตรงโมดูล: 1 = Flame, 2 = Sound, 3 = Water · ให้พี่ TA ตรวจก่อนเสียบ USB',
  },

  // Rules to check before room-wiring; nothing is wired here.
  'room-power': {
    id: 'room-power',
    type: 'wiring',
    board: 'esp',
    model: 'esp-room',
    title: 'กฎเหล็ก 3 ข้อ ก่อนเสียบสาย NodeMCU',
    intro: 'เช็ก 3 ข้อนี้ก่อน ยังไม่ต้องต่อสาย',
    steps: [
      {
        kind: 'safety',
        text: 'เก็บ Uno กับสายเดิมออกให้หมด แล้วถอด USB ของ NodeMCU ไว้ก่อน',
        from: 'USB',
        to: 'ถอดไว้ก่อน',
        warn: 'ห้ามต่อสายข้ามไปหา Uno',
      },
      {
        kind: 'check',
        text: 'หาขา 3V3 ให้เจอ ใช้ไฟจากขานี้เท่านั้น',
        from: 'ไฟเลี้ยง',
        to: '3V3',
        color: 'red',
        pin: '3V3',
        avoid: ['VIN', 'VU'],
        warn: 'ห้ามใช้ VIN, VU หรือ 5V',
      },
      {
        kind: 'check',
        text: 'เช็กว่า DHT11 กับโมดูล RGB เป็นชุด 3.3V ที่พี่ตรวจแล้ว',
        from: 'DHT11 กับ RGB',
        to: 'ชุด 3.3V',
        color: 'red',
        pin: '3V3',
        warn: 'อ่านป้ายขาบนโมดูล อย่าเดาจากสีสาย',
      },
    ],
    outro: 'ครบ 3 ข้อแล้วค่อยเริ่มต่อสาย',
  },

  'room-wiring': {
    id: 'room-wiring',
    type: 'wiring',
    board: 'esp',
    model: 'esp-room',
    title: 'ต่อแสง อากาศ และไฟด้วยชื่อขาบน NodeMCU (3V3 เท่านั้น)',
    intro: 'ไล่ทีละเส้น ปุ่ม D7 ไว้หน้าถัดไป',
    steps: [
      usbOff,
      {
        text: '3V3 ของ NodeMCU → ราง +',
        from: 'NodeMCU 3V3',
        to: 'ราง +',
        color: 'red',
        pin: '3V3',
        links: [['3V3', 'RP']],
        end: 'BB_RP',
        warn: 'ห้ามใช้ VIN, VU หรือ 5V',
      },
      {
        text: 'GND ของ NodeMCU → ราง −',
        from: 'NodeMCU GND',
        to: 'ราง −',
        color: 'black',
        pin: 'GND',
        links: [['GND', 'RN']],
        end: 'BB_RN',
      },
      {
        text: 'LDR เสียบ a12–a16 แล้วโยง c12 → ราง +',
        from: 'LDR c12',
        to: 'ราง +',
        color: 'red',
        pin: 'RP',
        end: 'LDR_C12',
        pin3: 'RP_LDR',
      },
      {
        text: 'R 10 kΩ เสียบ b16–b20 แล้วโยง c20 → ราง −',
        from: 'R 10 kΩ c20',
        to: 'ราง −',
        color: 'black',
        pin: 'RN',
        end: 'R_C20',
        pin3: 'RN_R',
        warn: 'R 10 kΩ แถบสีน้ำตาล-ดำ-ส้ม อย่าหยิบ 220Ω',
      },
      {
        text: 'แถวร่วม 16: โยง c16 → A0',
        from: 'แถวร่วม c16',
        to: 'A0',
        color: 'teal',
        pin: 'A0',
        end: 'J_C16',
        warn: 'LDR, R และสาย A0 ต้องอยู่แถว 16 เดียวกัน',
      },
      {
        text: 'DHT11: VCC → ราง +',
        from: 'DHT11 VCC',
        to: 'ราง +',
        color: 'red',
        pin: 'RP',
        end: 'DHT_V',
        pin3: 'RP_DHT',
        warn: 'อ่านป้ายขาบนโมดูล อย่าเดาจากสีสาย',
      },
      { text: 'DHT11: GND → ราง −', from: 'DHT11 GND', to: 'ราง −', color: 'black', pin: 'RN', end: 'DHT_G', pin3: 'RN_DHT' },
      { text: 'DHT11: DATA → D6', from: 'DHT11 DATA', to: 'D6', color: 'blue', pin: 'D6', end: 'DHT_S' },
      { text: 'โมดูล RGB: R → D1', from: 'RGB R', to: 'D1', color: PINK, pin: 'D1', end: 'RGB_R' },
      { text: 'โมดูล RGB: G → D2', from: 'RGB G', to: 'D2', color: 'green', pin: 'D2', end: 'RGB_G' },
      { text: 'โมดูล RGB: B → D5', from: 'RGB B', to: 'D5', color: 'blue', pin: 'D5', end: 'RGB_B' },
      { text: 'โมดูล RGB: ขา − → ราง −', from: 'RGB −', to: 'ราง −', color: 'black', pin: 'RN', end: 'RGB_K', pin3: 'RN_RGB' },
    ],
    outro: 'ต่อปุ่ม D7 หน้าถัดไปก่อน แล้วค่อยให้พี่ TA ตรวจก่อนเสียบ USB',
  },
};
