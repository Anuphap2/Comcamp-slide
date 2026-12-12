// LAB 2 · Smart Mood Lamp (LDR + RGB PWM · Arduino Uno R3)
// A0 = จุดร่วม LDR + R 10k | D9=R, D10=G, D11=B (PWM 0-255)
const int LIGHT_PIN = A0;
const int PIN_R = 9;
const int PIN_G = 10;
const int PIN_B = 11;

// ถ้าโมดูล RGB ของกลุ่มเป็นแบบ Common Anode ให้เปลี่ยนเป็น true
const bool IS_COMMON_ANODE = false;

const int DARK_LIMIT = 350;   // มืด -> แสงส้มอุ่นช่วยอ่านหนังสือ
const int DIM_LIMIT  = 650;   // สลัว -> แสงฟ้าอ่อนสบายตา

void setColor(int r, int g, int b) {
  if (IS_COMMON_ANODE) {
    r = 255 - r; g = 255 - g; b = 255 - b;
  }
  analogWrite(PIN_R, r);
  analogWrite(PIN_G, g);
  analogWrite(PIN_B, b);
}

void setup() {
  pinMode(PIN_R, OUTPUT);
  pinMode(PIN_G, OUTPUT);
  pinMode(PIN_B, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  const int raw = analogRead(LIGHT_PIN);

  if (raw < DARK_LIMIT) {
    setColor(255, 110, 15);   // มืด: แสงส้มอุ่น (Warm Reading Light)
  } else if (raw < DIM_LIMIT) {
    setColor(0, 140, 220);    // สลัว: แสงฟ้าอ่อน (Cool Ambient)
  } else {
    setColor(0, 0, 0);        // สว่างพอแล้ว: ปิดไฟประหยัดพลังงาน
  }

  // พิมพ์เลขอย่างเดียวเพื่อให้เปิด Serial Plotter ได้สวยทันที
  Serial.println(raw);
  delay(100);
}
