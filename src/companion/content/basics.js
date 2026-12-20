export default {
  welcome: {
    type: 'concept',
    prompt: 'เลือกของบนโต๊ะ 1 ชิ้น แล้วคิดว่าอยากให้มันทำอะไรเอง',
    pairs: [['ComCamp #25', '5–7 ก.พ. 2570 · 3 วัน 2 คืน']],
  },
  'night-before': {
    type: 'quiz',
    prompt: 'ถ้าได้ทำไว้ใช้ที่บ้าน เลือกมา 1 อย่าง',
    choices: [
      'ไฟหรือม่านที่ปรับเองตามแสงรอบตัว',
      'ประตูที่ล็อกกลับเองหลังเดินผ่าน',
      'ตัวเตือนเมื่อมีเรื่องผิดปกติ (ไฟ · น้ำ · เสียง)',
    ],
  },
  'two-builds': {
    type: 'concept',
    prompt: 'ดูแผนค่าย แล้วเลือกช่วงที่อยากลองที่สุด',
    pairs: [
      ['วันที่ 1', 'ต่อ Uno จริงทีละชิ้น: จอ มอเตอร์ เซนเซอร์'],
      ['วันที่ 2 เช้า', 'เชื่อมมือถือผ่าน Wi-Fi: API กฎอัตโนมัติ OTA'],
      ['วันที่ 2 บ่าย–3', 'ภารกิจลับ: รวมทีมสร้างงานแล้วขึ้นเวที'],
    ],
  },
  'meet-board': {
    type: 'concept',
    prompt: 'แตะหาตำแหน่ง D2, GND และ A0 บนรูปบอร์ด',
    steps: ['จับขอบ Uno R3 แล้วหันช่อง USB ไปทางซ้าย'],
    pairs: [
      ['Digital', 'D2–D13'],
      ['Analog', 'A0–A5'],
    ],
    warning: 'อย่าเสียบสายที่ขา 0 กับ 1',
  },
  'kit-basics': {
    type: 'concept',
    prompt: 'หยิบของสำหรับกริ่งจากกล่องให้ครบ 4 ชิ้น',
    steps: ['สายจัมเปอร์', 'ปุ่มกดสี่ขา', 'ตัวส่งเสียง (Buzzer)', 'เบรดบอร์ด'],
    warning: 'ยังไม่ต้องเสียบไฟ',
  },
  'kit-sensors': {
    type: 'concept',
    prompt: 'หาอุปกรณ์ 3 ชิ้นนี้แล้ววางแยกไว้ข้างกล่อง',
    pairs: [
      ['LDR', 'ตัวรับแสง'],
      ['ตัวหมุน', '10 kΩ'],
      ['DHT11', 'วัดอุณหภูมิและความชื้น'],
    ],
  },
  'uno-power': {
    type: 'concept',
    prompt: 'แตะหา 5V กับ GND ทั้งสองรูในแถว POWER',
    pairs: [
      ['5V', 'ขาจ่ายไฟจาก USB'],
      ['GND', 'กราวด์ (0 V)'],
    ],
    warning: 'ถอด USB ก่อนย้ายสายทุกครั้ง ห้ามต่อ 5V เข้า GND ตรง ๆ',
  },
  'led-parts': {
    type: 'concept',
    prompt: 'หยิบ LED มาเทียบความยาวขาทั้งสองข้าง',
    pairs: [
      ['ขายาว', 'ขาบวก (+)'],
      ['ขาสั้น', 'ขาลบ (−)'],
      ['330 Ω', 'ตัวต้านทานในรูป'],
    ],
  },
  'circuit-path': {
    type: 'concept',
    prompt: 'ไล่สายจาก 5V แล้วหาว่าทางกลับไป GND ขาดตรงไหน',
    tip: 'เริ่มจาก 5V ผ่านตัวต้านทาน 330 Ω ไปที่ LED',
  },
  'circuit-closed': {
    type: 'concept',
    prompt: 'ไล่ลูกศรในรูปตอนกดสวิตช์ให้ครบวง',
    steps: ['5V → ตัวต้านทาน 330 Ω → LED → สวิตช์ → GND'],
    warning: 'ห้ามต่อสายจาก 5V ไป GND ตรง ๆ',
  },
  breadboard: {
    type: 'concept',
    prompt: 'แตะ a12 แล้วดูว่าแถบเหลืองคลุมถึงรูไหน',
    steps: ['ลองเทียบกับ e12, f12 และ a13'],
    tip: 'แถบเหลืองคือกลุ่มรูที่เชื่อมถึงกัน',
  },
  'power-rails': {
    type: 'concept',
    prompt: 'แตะราง + กับราง − ทีละราง แล้วดูว่าแถบเหลืองไปถึงไหน',
    pairs: [
      ['Uno 5V', 'ราง +'],
      ['GND', 'ราง −'],
    ],
    warning: 'ห้ามต่อราง + เข้ากับราง −',
  },
  'sense-button': {
    type: 'concept',
    prompt: 'ลองชูนิ้วตอนปล่อยปุ่ม แล้วกำมือตอนกดปุ่ม',
    pairs: [
      ['สายสัญญาณ', 'D2 → ปุ่ม → GND'],
      ['ปล่อยปุ่ม', 'HIGH (1)'],
      ['กดปุ่ม', 'LOW (0)'],
    ],
  },
  'first-path': {
    type: 'concept',
    prompt: 'ลองเปลี่ยนสองค่าที่ไฮไลต์ไว้',
    steps: ['แก้ MY_NAME เป็นชื่อเล่นตัวเอง', 'เปลี่ยน WAIT_MS เป็น 500'],
    code: `const char* MY_NAME = "COMCAMP";
const int WAIT_MS = 1000;

void setup() {
  Serial.begin(9600);
  Serial.println(MY_NAME);
}
void loop() {
  Serial.println("READY");
  delay(WAIT_MS);
}`,
    marks: ['"COMCAMP"', '1000'],
  },
  'code-basics': {
    type: 'concept',
    prompt: 'ไล่โค้ดทีละบรรทัด แล้วชี้ว่าบรรทัดไหนเพิ่มค่า missed',
    code: `int missed = 0;      // ตัวเลข
bool quiet = false;  // จริง/เท็จ

if (btn == LOW) {    // เทียบค่า
  missed = missed + 1;
} else {
  Serial.println("OK");
}`,
  },
  'tinkercad-demo': {
    type: 'concept',
    prompt: 'ก่อนเริ่มจำลอง ลองทายว่าถ้าถอด GND หรือกลับขา LED ไฟจะเป็นยังไง',
    steps: ['ดูตอนพี่กด Start Simulation'],
    tip: 'ดู Tinkercad Circuits บนจอใหญ่ ไม่ต้องล็อกอินเอง',
  },
  'bell-hook': {
    type: 'quiz',
    prompt: 'กดกริ่งค้างไว้ 3 วินาที จะให้โปรแกรมนับแบบไหน?',
    pairs: [
      ['ก่อนกด', 'HIGH'],
      ['กดค้าง 3 วินาที', 'LOW หลายรอบ'],
      ['หลังปล่อย', 'HIGH'],
    ],
    choices: ['นับทุกครั้งที่อ่านได้ LOW', 'นับเฉพาะตอนเปลี่ยนจากปล่อยเป็นกด'],
  },
};
