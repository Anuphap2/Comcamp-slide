// Companion wiring content (2D step-by-step).
// `pin` values are keys in boards.js. `from` is short component + pin for the chip,
// `to` is the board pin label, `color` is an English CSS color name.
// Optional 3D: item `model` picks a scene with the part modelled (src/board3d/pins3d.js);
// step `end` is that part's pin key there, and the name of the wire the 3D view shows for it.

export const wiring = {
  // bell-wires: SmartDisplayBoard, SmartDisplay.ino and the speaker script agree on all pins.
  // Address note: the .ino default LCD_ADDR is 0x27, but the slide/script say Tinkercad's
  // PCF8574 is usually 0x20 (real boards 0x27/0x3F) — address only, not wiring; see outro.
  // LAB 1 is on Tinkercad, but the board caption still says to unplug USB, so the safety step stays.
  'bell-wires': {
    id: 'bell-wires',
    type: 'wiring',
    board: 'uno',
    model: 'uno-lcd',
    title: 'ต่อจอ LCD 1602 I2C + ปุ่ม + Buzzer + LED (Tinkercad)',
    intro:
      'วางจอ LCD I2C ใน Tinkercad แล้วต่อปุ่มกริ่ง ปุ่ม DND ตัวส่งเสียง และไฟสถานะทีละเส้น',
    steps: [
      { text: 'ถอดสาย USB ก่อนต่อสาย', from: 'USB', to: 'ถอดออก', color: 'red' },
      {
        text: 'LCD 1602 I2C: VCC → 5V',
        from: 'LCD · VCC',
        to: '5V',
        color: 'red',
        pin: '5V',
        end: 'LCD_VCC',
        warn: 'ระวังอย่าให้สาย 5V ชน GND เด็ดขาด (ลัดวงจร)',
      },
      { text: 'LCD 1602 I2C: GND → GND', from: 'LCD · GND', to: 'GND', color: 'black', pin: 'GND', end: 'LCD_GND' },
      { text: 'LCD 1602 I2C: SDA → A4 (I2C)', from: 'LCD · SDA', to: 'A4', color: 'teal', pin: 'A4', end: 'LCD_SDA' },
      { text: 'LCD 1602 I2C: SCL → A5 (I2C)', from: 'LCD · SCL', to: 'A5', color: 'teal', pin: 'A5', end: 'LCD_SCL' },
      {
        text: 'ปุ่มกริ่ง: ขาหนึ่งคร่อมร่องกลาง → D2',
        from: 'ปุ่มกริ่ง · ขา 1',
        to: 'D2',
        color: 'blue',
        pin: 'D2',
      },
      { text: 'ปุ่มกริ่ง: อีกขาหนึ่ง → GND', from: 'ปุ่มกริ่ง · ขา 2', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'ปุ่ม DND: ขาหนึ่งคร่อมร่องกลาง → D3',
        from: 'ปุ่ม DND · ขา 1',
        to: 'D3',
        color: 'blue',
        pin: 'D3',
      },
      { text: 'ปุ่ม DND: อีกขาหนึ่ง → GND', from: 'ปุ่ม DND · ขา 2', to: 'GND', color: 'black', pin: 'GND' },
      { text: 'Buzzer: ขาบวก (+) → D8', from: 'Buzzer · +', to: 'D8', color: 'orange', pin: 'D8' },
      { text: 'Buzzer: ขาลบ (−) → GND', from: 'Buzzer · −', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'LED เขียว: ขาบวกผ่าน R 220Ω → D5',
        from: 'LED เขียว · ขาบวก',
        to: 'D5',
        color: 'green',
        pin: 'D5',
        warn: 'LED ต้องมี R 220Ω ในเส้นนี้เสมอ ห้ามต่อ LED ตรง ๆ กับขา D5',
      },
      { text: 'LED เขียว: ขาลบ → GND', from: 'LED เขียว · ขาลบ', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'LED แดง: ขาบวกผ่าน R 220Ω → A2',
        from: 'LED แดง · ขาบวก',
        to: 'A2',
        color: 'red',
        pin: 'A2',
      },
      { text: 'LED แดง: ขาลบ → GND', from: 'LED แดง · ขาลบ', to: 'GND', color: 'black', pin: 'GND' },
    ],
    outro:
      'ใน Tinkercad คลิกจอแล้วตั้ง Type = PCF8574 และ LCD_ADDR = 0x20 (บอร์ดจริง 0x27 หรือ 0x3F) · ถ้าจอไม่ขึ้นข้อความ ให้ปรับ Pot หลังจอหรือสลับ Address · ถ้าต่อบอร์ดจริงให้ถอด USB ก่อนทุกครั้ง',
  },

  // rfid-wires conflict: RfidDoorBoard's aria-label and "5V → Servo & LCD" still mention LCD,
  // but SmartDoorRFID.ino sets USE_LCD 0 and the slide/speaker say ไม่ต้องต่อจอ LCD — .ino wins,
  // so no LCD wires are listed. Also the diagram says "คงปุ่ม/LED/Buzzer เดิม", yet LAB 1 ran on
  // Tinkercad; SmartDoorRFID.ino uses BTN_EXIT=D2, LED_OK=D5, LED_WARN=A2, BUZZER=D8, so those
  // wires are included here.
  'rfid-wires': {
    id: 'rfid-wires',
    type: 'wiring',
    board: 'uno',
    title: 'ต่อ RC522 (3.3V!) และ Servo 9G บน Uno จริง',
    intro:
      'ใช้ Uno จริง ต่อ RC522 กับไฟ 3.3V เท่านั้น ไม่ต้องต่อจอ LCD (USE_LCD = 0) ดูสถานะผ่าน Serial ไฟ LED และเสียงกริ่ง',
    steps: [
      { text: 'ถอดสาย USB ก่อนต่อสาย', from: 'USB', to: 'ถอดออก', color: 'red' },
      {
        text: 'RC522: VCC → 3.3V (ห้ามต่อ 5V!)',
        from: 'RC522 · VCC',
        to: '3.3V',
        color: 'red',
        pin: '3V3',
        warn: 'RC522 ใช้ไฟ 3.3V เท่านั้น! ห้ามต่อ 5V เด็ดขาด',
      },
      { text: 'RC522: GND → GND', from: 'RC522 · GND', to: 'GND', color: 'black', pin: 'GND' },
      { text: 'RC522: RST → D9', from: 'RC522 · RST', to: 'D9', color: 'purple', pin: 'D9' },
      { text: 'RC522: SDA/SS → D10', from: 'RC522 · SDA/SS', to: 'D10', color: 'purple', pin: 'D10' },
      { text: 'RC522: MOSI → D11', from: 'RC522 · MOSI', to: 'D11', color: 'purple', pin: 'D11' },
      { text: 'RC522: MISO → D12', from: 'RC522 · MISO', to: 'D12', color: 'purple', pin: 'D12' },
      { text: 'RC522: SCK → D13', from: 'RC522 · SCK', to: 'D13', color: 'purple', pin: 'D13' },
      {
        text: 'Servo: สายส้ม (Signal) → D6',
        from: 'Servo · สายส้ม',
        to: 'D6',
        color: 'orange',
        pin: 'D6',
        warn: 'ห้ามบิดแกน Servo ขณะทำงาน',
      },
      {
        text: 'Servo: สายแดง → 5V',
        from: 'Servo · สายแดง',
        to: '5V',
        color: 'red',
        pin: '5V',
        warn: 'Servo ใช้ไฟ 5V จาก Uno เท่านั้น (สายแดง)',
      },
      { text: 'Servo: สายน้ำตาล/ดำ → GND', from: 'Servo · สายน้ำตาล/ดำ', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'LED เขียว: ขาบวกผ่าน R 220Ω → D5',
        from: 'LED เขียว · ขาบวก',
        to: 'D5',
        color: 'green',
        pin: 'D5',
        warn: 'LED ต้องผ่าน R 220Ω เสมอ',
      },
      { text: 'LED เขียว: ขาลบ → GND', from: 'LED เขียว · ขาลบ', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'LED แดง: ขาบวกผ่าน R 220Ω → A2',
        from: 'LED แดง · ขาบวก',
        to: 'A2',
        color: 'red',
        pin: 'A2',
      },
      { text: 'LED แดง: ขาลบ → GND', from: 'LED แดง · ขาลบ', to: 'GND', color: 'black', pin: 'GND' },
      { text: 'Buzzer: ขาบวก (+) → D8', from: 'Buzzer · +', to: 'D8', color: 'orange', pin: 'D8' },
      { text: 'Buzzer: ขาลบ (−) → GND', from: 'Buzzer · −', to: 'GND', color: 'black', pin: 'GND' },
      { text: 'ปุ่มออกในบ้าน: ขาหนึ่ง → D2', from: 'ปุ่มออก · ขา 1', to: 'D2', color: 'blue', pin: 'D2' },
      { text: 'ปุ่มออกในบ้าน: อีกขาหนึ่ง → GND', from: 'ปุ่มออก · ขา 2', to: 'GND', color: 'black', pin: 'GND' },
    ],
    outro:
      'ต้องมีไลบรารี MFRC522 (by GithubCommunity) + Servo (built-in) · ให้พี่ TA ตรวจช่อง VCC ของ RC522 ว่าเข้า 3.3V ก่อนเสียบ USB',
  },

  // curtain-wires conflict: slide notes say reuse LCD A4/A5 from LAB 1–2, but SmartCurtain.ino
  // sets USE_LCD 0 and SmartCurtainBoard step 3 says no LCD — .ino wins, LCD omitted.
  // Slide notes also say buttons D2/D3 come from LAB 1–2, but LAB 1 was Tinkercad and
  // SmartDoorRFID.ino only defines D2; SmartCurtain.ino uses BTN_PAGE=D2, BTN_MODE=D3,
  // so both buttons are listed here.
  'curtain-wires': {
    id: 'curtain-wires',
    type: 'wiring',
    board: 'uno',
    title: 'เพิ่ม DHT11 (D4) และ LDR + 10 kΩ (A0)',
    intro:
      'เพิ่มเซนเซอร์ 2 ตัวบนแผงเดิมจาก LAB 2: DHT11 ที่ขา D4 และ LDR + R 10 kΩ ที่ขา A0 · Servo D6 ไม่ต้องถอด ใช้สายเดิมได้เลย',
    steps: [
      { text: 'ถอดสาย USB ก่อนต่อสาย', from: 'USB', to: 'ถอดออก', color: 'red' },
      { text: 'DHT11: ขา + (VCC) → 5V', from: 'DHT11 · +', to: '5V', color: 'red', pin: '5V' },
      { text: 'DHT11: ขา − (GND) → GND', from: 'DHT11 · −', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'DHT11: DATA → D4 (ห้ามเข้า A4!)',
        from: 'DHT11 · DATA',
        to: 'D4',
        color: 'blue',
        pin: 'D4',
        warn: 'DATA ของ DHT11 เข้า D4 เท่านั้น ห้ามเสียบ A4!',
      },
      { text: 'LDR: ขาแรก → 5V', from: 'LDR · ขา 1', to: '5V', color: 'red', pin: '5V' },
      {
        text: 'จุดร่วม: LDR ขาที่สอง + R 10 kΩ ขาแรก อยู่แถวเดียวกัน → A0',
        from: 'จุดร่วม LDR+R',
        to: 'A0',
        color: 'teal',
        pin: 'A0',
        warn: 'ใช้ R 10 kΩ (น้ำตาล-ดำ-ส้ม) เท่านั้น อย่าสลับกับ R 220 Ω',
      },
      { text: 'R 10 kΩ: ขาที่สอง → GND', from: 'R 10 kΩ · ขา 2', to: 'GND', color: 'black', pin: 'GND' },
      { text: 'เช็ก Servo เดิม: สายส้ม (Signal) ยังอยู่ที่ D6', from: 'Servo · สายส้ม', to: 'D6', color: 'orange', pin: 'D6' },
      { text: 'ปุ่ม D2 (สลับหน้า): ขาหนึ่ง → D2', from: 'ปุ่ม D2 · ขา 1', to: 'D2', color: 'blue', pin: 'D2' },
      { text: 'ปุ่ม D2: อีกขาหนึ่ง → GND', from: 'ปุ่ม D2 · ขา 2', to: 'GND', color: 'black', pin: 'GND' },
      { text: 'ปุ่ม D3 (AUTO ↔ MANUAL): ขาหนึ่ง → D3', from: 'ปุ่ม D3 · ขา 1', to: 'D3', color: 'blue', pin: 'D3' },
      { text: 'ปุ่ม D3: อีกขาหนึ่ง → GND', from: 'ปุ่ม D3 · ขา 2', to: 'GND', color: 'black', pin: 'GND' },
    ],
    outro:
      'โค้ดตั้ง USE_LCD = 0 ไว้แล้ว ดูค่า L / T / H / CURTAIN สด ๆ ใน Serial Monitor/Plotter · ถ้าสายรก ถอดเฉพาะโมดูล RC522 ออกได้ · LED D5/A2 กับ Buzzer D8 ใช้ของเดิมจาก LAB 2',
  },

  'security-wires': {
    id: 'security-wires',
    type: 'wiring',
    board: 'uno',
    title: 'เลือกเซนเซอร์กันภัย 1 ตัว → A1',
    intro:
      'เลือกโมดูล 1 ตัวจาก 3 แบบ: Flame (ไฟไหม้) / Sound (เสียง-ปรบมือ) / Water Level (น้ำรั่ว) · ต่อสัญญาณ AO หรือ S เข้า Uno ขา A1 เส้นเดียว',
    steps: [
      { text: 'ถอดสาย USB ก่อนต่อสาย', from: 'USB', to: 'ถอดออก', color: 'red' },
      { text: 'เซนเซอร์: VCC → 5V', from: 'เซนเซอร์ · VCC', to: '5V', color: 'red', pin: '5V' },
      { text: 'เซนเซอร์: GND → GND', from: 'เซนเซอร์ · GND', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'เซนเซอร์: ขาสัญญาณ AO (หรือ S) → A1',
        from: 'เซนเซอร์ · AO/S',
        to: 'A1',
        color: 'teal',
        pin: 'A1',
        warn: 'ต่อสัญญาณเข้า A1 เท่านั้น อย่าสลับไปขา A0 · ตั้ง SENSOR_MODE ให้ตรงเซนเซอร์ (1=Flame · 2=Sound · 3=Water)',
      },
      { text: 'ปุ่มรับทราบ: ขาหนึ่ง → D3', from: 'ปุ่ม ACK · ขา 1', to: 'D3', color: 'blue', pin: 'D3' },
      { text: 'ปุ่มรับทราบ: อีกขาหนึ่ง → GND', from: 'ปุ่ม ACK · ขา 2', to: 'GND', color: 'black', pin: 'GND' },
      { text: 'Buzzer: ขาบวก (+) → D8', from: 'Buzzer · +', to: 'D8', color: 'orange', pin: 'D8' },
      { text: 'Buzzer: ขาลบ (−) → GND', from: 'Buzzer · −', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'LED เขียว (สถานะปกติ): ขาบวกผ่าน R 220Ω → D5',
        from: 'LED เขียว · ขาบวก',
        to: 'D5',
        color: 'green',
        pin: 'D5',
        warn: 'LED ต้องผ่าน R 220Ω เสมอ',
      },
      { text: 'LED เขียว: ขาลบ → GND', from: 'LED เขียว · ขาลบ', to: 'GND', color: 'black', pin: 'GND' },
      {
        text: 'LED แดง (แจ้งเตือน): ขาบวกผ่าน R 220Ω → A2',
        from: 'LED แดง · ขาบวก',
        to: 'A2',
        color: 'red',
        pin: 'A2',
      },
      { text: 'LED แดง: ขาลบ → GND', from: 'LED แดง · ขาลบ', to: 'GND', color: 'black', pin: 'GND' },
    ],
    outro:
      'ตั้ง SENSOR_MODE ใน SmartSecurity.ino: 1 = Flame · 2 = Sound · 3 = Water · REQUIRED_HITS = 3 กันเตือนผิด และ Alarm Latch ค้างจนกด D3 รับทราบ · Flame: ค่าปกติสูง เจอเปลวไฟค่าจะลดลง · วัด SENSOR_LIMIT ใน Serial Plotter',
  },

  // room-power: rule 3 isn't a wire; it uses the same safety chip style (from: 'USB') so no wire is drawn.
  'room-power': {
    id: 'room-power',
    type: 'wiring',
    board: 'esp',
    title: 'กฎเหล็ก 3 ข้อ ก่อนเสียบสาย NodeMCU',
    intro:
      'เก็บ Uno ก่อน ใช้ไฟ 3.3V จาก NodeMCU เท่านั้น',
    steps: [
      { text: 'ถอดสาย USB ก่อนต่อสาย', from: 'USB', to: 'ถอดออก', color: 'red' },
      {
        text: 'ใช้ไฟ 3V3 จาก NodeMCU เข้าราง + เท่านั้น ห้ามใช้ VIN, VU หรือ 5V',
        from: 'ราง + · ไฟเลี้ยง',
        to: '3V3',
        color: 'red',
        pin: '3V3',
        warn: 'ห้ามใช้ VIN / VU / 5V เด็ดขาด! บอร์ดและขา A0 รับได้ 3.3V',
      },
      {
        text: 'DHT11 และโมดูล RGB ต้องเป็นชุด 3.3V ที่พี่ตรวจแล้ว',
        from: 'DHT11 & RGB · VCC',
        to: '3V3',
        color: 'red',
        pin: '3V3',
        warn: 'ห้ามเดาขา DHT11 จากสีสาย ให้อ่านป้าย + / DATA / − บนโมดูล',
      },
      {
        text: 'เก็บ Uno และสายเดิมออกให้หมด ใช้สาย USB ของ NodeMCU เส้นเดียว ห้ามต่อสายข้ามบอร์ด',
        from: 'USB',
        to: 'NodeMCU เส้นเดียว',
        color: 'red',
        warn: 'อย่าเอาแผงที่ยังต่อกับ Uno อยู่มาใช้ ต่อเสร็จให้พี่ TA ตรวจก่อนเสียบไฟ',
      },
    ],
    outro: 'ถอดสาย USB ทุกครั้งก่อนต่อสาย · ต่อเสร็จยกมือให้พี่ TA ตรวจก่อนเสียบไฟ',
  },

  'room-wiring': {
    id: 'room-wiring',
    type: 'wiring',
    board: 'esp',
    title: 'ต่อแสง อากาศ และไฟด้วยชื่อขาบน NodeMCU (3V3 เท่านั้น)',
    intro:
      'เก็บ Uno ออกหมด ใช้ไฟ 3V3 จาก NodeMCU เท่านั้น: รางไฟ 3V3/GND → LDR + 10 kΩ (A0) → DHT11 (D6) → RGB (D1/D2/D5) · ปุ่ม D7 ต่อในหน้าถัดไป',
    steps: [
      { text: 'ถอดสาย USB ก่อนต่อสาย', from: 'USB', to: 'ถอดออก', color: 'red' },
      {
        text: 'จ่ายไฟ 3V3 จาก NodeMCU เข้าราง + (ไฟเลี้ยงทั้งแผง)',
        from: 'ราง + · ไฟเลี้ยง',
        to: '3V3',
        color: 'red',
        pin: '3V3',
        warn: 'ใช้ไฟ 3V3 เท่านั้น! ห้ามใช้ VIN / VU / 5V เด็ดขาด',
      },
      {
        text: 'ต่อ GND จาก NodeMCU เข้าราง − (สายกลับทั้งแผง)',
        from: 'ราง − · GND',
        to: 'GND',
        color: 'black',
        pin: 'GND',
      },
      {
        text: 'LDR (a12–a16): ต่อขา c12 เข้าราง + (ราง + คือไฟ 3V3)',
        from: 'LDR · ขา c12',
        to: '3V3',
        color: 'red',
        pin: '3V3',
      },
      {
        text: 'R 10 kΩ (b16–b20): ต่อขา c20 เข้าราง − (ราง − คือ GND)',
        from: 'R 10 kΩ · ขา c20',
        to: 'GND',
        color: 'black',
        pin: 'GND',
        warn: 'ใช้ R 10 kΩ (น้ำตาล-ดำ-ส้ม) เท่านั้น อย่าสลับกับ R 220 Ω',
      },
      {
        text: 'จุดร่วมแถว 16 (c16) ของ LDR กับ R 10 kΩ → A0',
        from: 'จุดร่วม · c16',
        to: 'A0',
        color: 'teal',
        pin: 'A0',
        warn: 'จุดร่วมต้องอยู่แถว 16 (a16 · b16 · c16) เท่านั้น',
      },
      {
        text: 'DHT11: VCC เข้าราง + (ราง + คือไฟ 3V3)',
        from: 'DHT11 · VCC',
        to: '3V3',
        color: 'red',
        pin: '3V3',
        warn: 'ใช้ DHT11 ชุด 3.3V ที่พี่ตรวจแล้ว ห้ามเดาขา DHT11 จากสีสาย',
      },
      {
        text: 'DHT11: GND เข้าราง − (ราง − คือ GND)',
        from: 'DHT11 · GND',
        to: 'GND',
        color: 'black',
        pin: 'GND',
      },
      { text: 'DHT11: ขา DATA → D6', from: 'DHT11 · DATA', to: 'D6', color: 'blue', pin: 'D6' },
      { text: 'โมดูล RGB: ขา R → D1', from: 'RGB · R', to: 'D1', color: 'red', pin: 'D1' },
      { text: 'โมดูล RGB: ขา G → D2', from: 'RGB · G', to: 'D2', color: 'green', pin: 'D2' },
      { text: 'โมดูล RGB: ขา B → D5', from: 'RGB · B', to: 'D5', color: 'blue', pin: 'D5' },
      {
        text: 'โมดูล RGB: ขาลบ (−) เข้าราง − (ราง − คือ GND)',
        from: 'RGB · −',
        to: 'GND',
        color: 'black',
        pin: 'GND',
      },
    ],
    outro:
      'ปุ่ม D7 จะต่อในหน้าถัดไป · วาง NodeMCU นอกเบรดบอร์ดแล้วใช้สายผู้–เมียเสียบจะง่ายขึ้น · ให้พี่ TA ตรวจสาย 3V3 และ GND ก่อนเสียบ USB',
  },
};
